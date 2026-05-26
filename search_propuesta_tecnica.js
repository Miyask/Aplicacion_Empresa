const fs = require('fs');

try {
  const docXmlText = fs.readFileSync('doc_xml.txt', 'utf8');
  
  // Find paragraph containing "Por la experiencia adquirida"
  const pRegex = /<w:p[^>]*>([\s\S]*?)<\/w:p>/g;
  let pMatch;
  let count = 0;
  
  while ((pMatch = pRegex.exec(docXmlText)) !== null) {
    const pContent = pMatch[0];
    const cleanText = pContent.replace(/<[^>]+>/g, '');
    if (cleanText.includes('Por la experiencia') || cleanText.includes('experiencia adquirida')) {
      count++;
      console.log(`\n=== MATCH ${count} ===`);
      console.log(pContent);
    }
  }
} catch (err) {
  console.error(err);
}
