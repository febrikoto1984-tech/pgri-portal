import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function testSheet() {
  try {
    const keyFilePath = path.join(__dirname, 'google-credentials.json');
    const creds = JSON.parse(fs.readFileSync(keyFilePath, 'utf8'));
    const auth = new JWT({
      email: creds.client_email,
      key: creds.private_key,
      scopes: [
        'https://www.googleapis.com/auth/spreadsheets',
      ],
    });

    const doc = new GoogleSpreadsheet('1Q_rX4wQwcjBaQA8VJEzgphGanw2IbEzAdBE23D_0Njw', auth);
    await doc.loadInfo();
    console.log("Success! Document title:", doc.title);
    
    const sheet = doc.sheetsByTitle['News'];
    if (!sheet) {
        console.log("Sheet 'News' not found.");
    } else {
        console.log("Sheet 'News' found.");
    }
  } catch (e: any) {
    console.error("Error:", e.message);
  }
}

testSheet();