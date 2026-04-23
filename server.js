import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleSpreadsheet } from 'google-spreadsheet';
import { GoogleAuth } from 'google-auth-library';
import { google } from 'googleapis';
import multer from 'multer';
import stream from 'stream';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const upload = multer({ storage: multer.memoryStorage() });
async function startServer() {
    const app = express();
    const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
    app.use(express.json({ limit: '10mb' }));
    // Helper to get Google Auth
    const getGoogleAuth = () => {
        const keyFilePath = path.join(__dirname, 'google-credentials.json');
        if (!fs.existsSync(keyFilePath)) {
            throw new Error(`File kredensial Google tidak ditemukan di: ${keyFilePath}`);
        }
        return new GoogleAuth({
            keyFile: keyFilePath,
            scopes: [
                'https://www.googleapis.com/auth/spreadsheets',
                'https://www.googleapis.com/auth/drive'
            ],
        });
    };
    // Helper to get or create a subfolder
    const getOrCreateSubfolder = async (drive, parentId, folderName) => {
        try {
            if (!parentId || parentId === 'Belum diatur')
                return null;
            // Check if exists
            const response = await drive.files.list({
                q: `name = '${folderName}' and '${parentId}' in parents and mimeType = 'application/vnd.google-apps.folder' and trashed = false`,
                fields: 'files(id, name)',
                corpora: 'allDrives',
                includeItemsFromAllDrives: true,
                supportsAllDrives: true
            }).catch((e) => { console.error('list err:', e); return null; });
            if (response && response.data.files && response.data.files.length > 0) {
                return response.data.files[0].id;
            }
            // Create if not found
            const createResponse = await drive.files.create({
                requestBody: {
                    name: folderName,
                    mimeType: 'application/vnd.google-apps.folder',
                    parents: [parentId],
                },
                fields: 'id',
                supportsAllDrives: true
            }).catch((e) => { console.error('create folder err:', e); return null; });
            return createResponse ? createResponse.data.id : parentId;
        }
        catch (err) {
            console.error(`Error in getOrCreateSubfolder [${folderName}]:`, err);
            return parentId;
        }
    };
    // Upload to Drive
    app.post('/api/upload', upload.single('file'), async (req, res) => {
        try {
            if (!req.file)
                return res.status(400).json({ error: 'No file uploaded' });
            const auth = getGoogleAuth();
            const drive = google.drive({ version: 'v3', auth });
            const bufferStream = new stream.PassThrough();
            bufferStream.end(req.file.buffer);
            const rawFolderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
            let parentId = (rawFolderId && rawFolderId !== 'Belum diatur') ? rawFolderId.trim() : null;
            if (parentId && parentId.includes('/folders/')) {
                parentId = parentId.split('/folders/')[1].split('?')[0];
            }
            // 2. Try to find/create subfolder "Foto Anggota"
            let targetFolderId = null;
            if (parentId) {
                targetFolderId = await getOrCreateSubfolder(drive, parentId, 'Foto Anggota');
            }
            // 3. Create the file
            // NOTE: Service Accounts do NOT have their own storage quota. 
            // They MUST upload to a folder owned by a user that has been shared with the service account.
            if (!parentId) {
                throw new Error('GOOGLE_DRIVE_FOLDER_ID belum diatur. Akun layanan tidak bisa menyimpan file tanpa folder tujuan yang dibagikan.');
            }
            const response = await drive.files.create({
                requestBody: {
                    name: `${Date.now()}-${req.file.originalname}`,
                    parents: [targetFolderId || parentId],
                },
                media: {
                    mimeType: req.file.mimetype,
                    body: bufferStream,
                },
                fields: 'id, webViewLink, webContentLink',
                supportsAllDrives: true
            }).catch((err) => {
                const saEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
                if (err.message?.includes('quota') || err.message?.includes('storage quota')) {
                    throw new Error(`Gagal (Quota): Akun Layanan tidak memiliki ruang simpan sendiri. Anda WAJIB membuat folder di Drive Anda lalu BAGIKAN (Share) ke email: ${saEmail} sebagai EDITOR, lalu masukkan ID Folder tersebut ke Settings.`);
                }
                if (err.code === 404 || err.message?.includes('not found')) {
                    throw new Error(`Folder tidak ditemukan atau akses ditolak. Pastikan folder "${parentId}" sudah di-SHARE ke: ${saEmail}`);
                }
                throw err;
            });
            // Make file public if possible (optional)
            await drive.permissions.create({
                fileId: response.data.id,
                requestBody: {
                    role: 'reader',
                    type: 'anyone',
                },
                supportsAllDrives: true
            }).catch(() => { });
            res.json({
                id: response.data.id,
                url: `https://lh3.googleusercontent.com/d/${response.data.id}`
            });
        }
        catch (error) {
            console.error('Final Upload error:', error);
            const saEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
            let msg = error.message;
            if (msg.includes('404') || msg.includes('not found')) {
                msg = `Folder ID tidak valid atau belum di-SHARE ke ${saEmail}. Sistem mencoba mengalihkan, namun tetap gagal. Hubungi Admin.`;
            }
            res.status(500).json({ error: msg });
        }
    });
    // Generic Sheets Handler
    const handleSheet = async (sheetName, method, data) => {
        try {
            const auth = getGoogleAuth();
            const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID, auth);
            await doc.loadInfo();
            // Pencarian sheet secara case-insensitive
            let sheet = Object.values(doc.sheetsByTitle).find((s) => s.title.toLowerCase() === sheetName.toLowerCase());
            // Jika sheet tidak ditemukan
            if (!sheet) {
                if (method === 'GET') {
                    console.warn(`Sheet "${sheetName}" not found. Returning empty array.`);
                    return [];
                }
                else {
                    // Buat sheet baru secara otomatis jika belum ada (untuk POST/PATCH)
                    console.log(`Sheet "${sheetName}" not found. Creating it automatically...`);
                    const headers = data ? Object.keys(data) : ['id'];
                    // Pastikan 'id' selalu ada di header
                    if (!headers.includes('id'))
                        headers.unshift('id');
                    sheet = await doc.addSheet({ title: sheetName, headerValues: headers });
                }
            }
            if (method === 'GET') {
                const rows = await sheet.getRows();
                return rows.map(row => row.toObject());
            }
            if (method === 'POST') {
                // Safety: Truncate values exceeding 45,000 chars to avoid Google Sheets 50,000 char cell limit
                const safeData = { ...data };
                Object.keys(safeData).forEach(key => {
                    if (typeof safeData[key] === 'string' && safeData[key].length > 45000) {
                        safeData[key] = safeData[key].substring(0, 45000) + '...[Teks Terlalu Panjang]';
                    }
                });
                const newRow = await sheet.addRow(safeData);
                return newRow ? newRow.toObject() : safeData;
            }
            if (method === 'PATCH') {
                const rows = await sheet.getRows();
                const row = rows.find(r => r.get('id') === data.id);
                if (row) {
                    Object.keys(data).forEach(key => {
                        if (key !== 'id') {
                            let val = data[key];
                            // Safety: Truncate values exceeding 45,000 chars to avoid Google Sheets 50,000 char cell limit
                            if (typeof val === 'string' && val.length > 45000) {
                                val = val.substring(0, 45000) + '...[Teks Terlalu Panjang]';
                            }
                            row.set(key, val);
                        }
                    });
                    await row.save();
                    return row.toObject();
                }
                throw new Error('Data tidak ditemukan untuk diperbarui');
            }
            if (method === 'DELETE') {
                const rows = await sheet.getRows();
                const row = rows.find(r => r.get('id') === data.id);
                if (row) {
                    await row.delete();
                    return { success: true, id: data.id };
                }
                throw new Error('Data tidak ditemukan untuk dihapus');
            }
        }
        catch (err) {
            console.error(`Sheet operation error [${sheetName}]:`, err.message);
            // Return empty array for GET so the frontend doesn't crash
            if (method === 'GET')
                return [];
            throw err;
        }
        return null;
    };
    app.get('/api/health', async (req, res) => {
        console.log('CHECKING ENV FOLDER:', process.env.GOOGLE_DRIVE_FOLDER_ID);
        const rawFolderId = process.env.GOOGLE_DRIVE_FOLDER_ID?.trim();
        let folderStatus = 'Not Checked';
        let subfolderStatus = 'Not Checked';
        let folderId = rawFolderId;
        let googleConfigured = false;
        let saEmail = 'Email tidak ditemukan di Settings';
        try {
            const keyFilePath = path.join(__dirname, 'google-credentials.json');
            if (fs.existsSync(keyFilePath)) {
                googleConfigured = true;
                const creds = JSON.parse(fs.readFileSync(keyFilePath, 'utf8'));
                saEmail = creds.client_email || saEmail;
            }
        }
        catch (e) { }
        if (folderId) {
            if (folderId.includes('/folders/')) {
                folderId = folderId.split('/folders/')[1].split('?')[0];
            }
            try {
                const auth = getGoogleAuth();
                const drive = google.drive({ version: 'v3', auth });
                // 1. Check Parent Folder
                const parent = await drive.files.get({
                    fileId: folderId,
                    fields: 'id, name',
                    supportsAllDrives: true
                });
                folderStatus = `Akses Berhasil ✓ (${parent.data.name})`;
                // 2. Check Subfolder
                const sub = await drive.files.list({
                    q: `name = 'Foto Anggota' and '${folderId}' in parents and mimeType = 'application/vnd.google-apps.folder' and trashed = false`,
                    fields: 'files(id, name)',
                    corpora: 'allDrives',
                    includeItemsFromAllDrives: true,
                    supportsAllDrives: true
                });
                if (sub.data.files && sub.data.files.length > 0) {
                    subfolderStatus = 'Sudah Ada ✓';
                }
                else {
                    subfolderStatus = 'Belum Ada (Akan dibuat saat upload pertama)';
                }
            }
            catch (err) {
                folderStatus = `Gagal: ${err.message}`;
                subfolderStatus = 'Gagal Akses';
            }
        }
        res.json({
            googleConfigured,
            serviceAccountEmail: saEmail,
            folderId: folderId || 'Belum diatur',
            folderStatus,
            subfolderStatus
        });
    });
    app.get('/api/:sheet', async (req, res) => {
        try {
            const { sheet } = req.params;
            const data = await handleSheet(sheet.charAt(0).toUpperCase() + sheet.slice(1), 'GET');
            res.json(data);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    });
    app.post('/api/:sheet', async (req, res) => {
        try {
            const { sheet } = req.params;
            const data = await handleSheet(sheet.charAt(0).toUpperCase() + sheet.slice(1), 'POST', req.body);
            res.json(data);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    });
    app.patch('/api/:sheet', async (req, res) => {
        try {
            const { sheet } = req.params;
            const data = await handleSheet(sheet.charAt(0).toUpperCase() + sheet.slice(1), 'PATCH', req.body);
            res.json(data);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    });
    app.delete('/api/:sheet/:id', async (req, res) => {
        try {
            const { sheet, id } = req.params;
            const data = await handleSheet(sheet.charAt(0).toUpperCase() + sheet.slice(1), 'DELETE', { id });
            res.json(data);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    });
    // Vite middleware for development
    if (process.env.NODE_ENV !== 'production') {
        const { createServer: createViteServer } = await import('vite');
        const vite = await createViteServer({
            server: { middlewareMode: true },
            appType: 'spa',
        });
        app.use(vite.middlewares);
    }
    else {
        const distPath = path.join(process.cwd(), 'dist');
        app.use(express.static(distPath));
        app.get('*all', (req, res) => {
            res.sendFile(path.join(distPath, 'index.html'));
        });
    }
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}
startServer();
