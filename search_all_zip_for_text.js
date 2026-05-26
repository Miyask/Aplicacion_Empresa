const AdmZip = require('adm-zip');

try {
  const zip = new AdmZip('Plantilla_Final_Corregida (1).docx');
  const entries = zip.getEntries();
  
  console.log(`Total zip entries: ${entries.length}`);
  
  entries.forEach(entry => {
    if (entry.isDirectory) return;
    const text = zip.readAsText(entry);
    if (text.includes('experiencia') || text.includes('adquirida') || text.includes('posado')) {
      console.log(`Found in file: "${entry.entryName}"`);
      // Find surrounding text
      const cleanText = text.replace(/<[^>]+>/g, ' ');
      const idx = cleanText.indexOf('experiencia');
      if (idx !== -1) {
        console.log('  Context:', cleanText.substring(Math.max(0, idx - 100), Math.min(cleanText.length, idx + 400)));
      }
    }
  });
  
} catch (err) {
  console.error(err);
}
