import { google } from 'googleapis';
import { JWT } from 'google-auth-library';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function test() {
  try {
    const keyFilePath = path.join(__dirname, 'google-credentials.json');
    const creds = JSON.parse(fs.readFileSync(keyFilePath, 'utf8'));
    
    const auth = new JWT({
      email: creds.client_email,
      key: creds.private_key,
      scopes: ['https://www.googleapis.com/auth/drive.readonly']
    });
    
    const drive = google.drive({ version: 'v3', auth });
    
    const parent = await drive.files.get({ fileId: '1OsrbmeoRowjdn7a_twBEqnicUN1G8tco', fields: 'id, name' });
    console.log("Success:", parent.data);
  } catch (e: any) {
    console.error("Error:", e.message);
  }
}

test();