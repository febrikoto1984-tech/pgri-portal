const { GoogleSpreadsheet } = require('google-spreadsheet');
const { GoogleAuth } = require('google-auth-library');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

async function fixSheet() {
  try {
    const auth = new GoogleAuth({
      keyFile: path.join(__dirname, 'google-credentials.json'),
      scopes: [
        'https://www.googleapis.com/auth/spreadsheets',
        'https://www.googleapis.com/auth/drive'
      ],
    });
    const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID, auth);
    await doc.loadInfo();
    
    const sheet = Object.values(doc.sheetsByTitle).find(s => s.title.toLowerCase() === 'settings');
    if (sheet) {
      await sheet.setHeaderRow(['id', 'key', 'value', 'name', 'nip', 'photoUrl', 'youtubeVideoId', 'instagramUrl']);
      console.log('Headers updated!');
    } else {
      console.log('Sheet not found');
    }
  } catch (err) {
    console.error(err);
  }
}
fixSheet();