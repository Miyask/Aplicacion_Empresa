const AdmZip = require('adm-zip');

try {
  const zip = new AdmZip('Ppo Orientativo - Fotos 2022 (1) 1.docx');
  const entries = zip.getEntries();
  
  console.log('--- ORIGINAL DOCX ZIP ENTRIES ---');
  entries.forEach(entry => {
    if (entry.entryName.includes('media') || entry.entryName.includes('logo')) {
      console.log(`- ${entry.entryName} (${entry.header.size} bytes)`);
    }
  });
} catch (err) {
  console.error(err);
}
