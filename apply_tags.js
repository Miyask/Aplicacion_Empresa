const fs = require('fs');
const AdmZip = require('adm-zip');

// Backup original template_default.js
if (!fs.existsSync('template_default.js.bak')) {
  fs.copyFileSync('template_default.js', 'template_default.js.bak');
}

// Modify Plantilla_Final_Corregida_Con_Tags.docx XML
const zip = new AdmZip('Plantilla_Final_Corregida_Con_Tags.docx');
let docXml = zip.readAsText('word/document.xml');

console.log('Original XML size:', docXml.length);

// 1. Replace title block
const titleTarget = '<w:t>Chimeneas de ventilación sobre tejado</w:t></w:r><w:r><w:rPr><w:rFonts w:cs="Calibri" w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:i/><w:color w:val="0070C0"/><w:sz w:val="20"/><w:szCs w:val="20"/></w:rPr><w:t>:\n\n{descripcion}</w:t>';
const titleReplacement = '<w:t>{zona}</w:t>';
docXml = docXml.replace(titleTarget, titleReplacement);

// 2. Replace broken zona@@@
const zonaTarget = '<w:t>{zona}@@@</w:t>';
const zonaReplacement = '<w:t>{zona}</w:t>';
docXml = docXml.replace(zonaTarget, zonaReplacement);

// 3. Replace description placeholder
const descTarget = '<w:t>{zona}@@ Ejemplo cambiar por las características de las zonas a proteger in cada caso.</w:t>';
// Wait, the text has "in" or "en"? In the XML it was "en cada caso". Let's check:
const descTargetEn = '<w:t>{zona}@@ Ejemplo cambiar por las características de las zonas a proteger en cada caso.</w:t>';
docXml = docXml.replace(descTargetEn, '<w:t>{descripcion}</w:t>');

// 4. Replace Técnico Comercial
const techTarget = '<w:t>{zona}{zona}@@</w:t>';
const techReplacement = '<w:t>{tecnico}</w:t>';
docXml = docXml.replace(techTarget, techReplacement);

// 5. Replace cover page Ref shapes
// Let's find occurrences of {zona} inside the cover page shapes (indices < 20000)
let lastIdx = 0;
for (let i = 0; i < 2; i++) {
  const idx = docXml.indexOf('<w:t>{zona}</w:t>', lastIdx);
  if (idx !== -1 && idx < 20000) {
    docXml = docXml.substring(0, idx) + '<w:t>{ref}</w:t>' + docXml.substring(idx + '<w:t>{zona}</w:t>'.length);
    console.log('Replaced cover page Ref shape', i+1);
  }
}

// 6. Replace static pricing list
const pricingStartText = '- Protección 1 Chimenea de ventilación';
const pricingEndText = '* Preparación de accesos……………………… (Quedan incluidos en la valoración anterior)</w:t></w:r></w:p>';

const startIdx = docXml.indexOf(pricingStartText);
const endIdx = docXml.indexOf(pricingEndText);

if (startIdx !== -1 && endIdx !== -1) {
  const pStartIdx = docXml.lastIndexOf('<w:p', startIdx);
  const pEndIdx = endIdx + pricingEndText.length;
  
  if (pStartIdx !== -1 && pEndIdx > pStartIdx) {
    const pricingReplacement = '<w:p><w:pPr><w:pStyle w:val="Normal"/><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:color w:val="0070C0"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:cs="Calibri" w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="0070C0"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr><w:t>{presupuesto_detallado}</w:t></w:r></w:p>';
    docXml = docXml.substring(0, pStartIdx) + pricingReplacement + docXml.substring(pEndIdx);
    console.log('Successfully replaced pricing list XML block!');
  } else {
    console.log('Failed to find paragraph bounds for pricing list');
  }
} else {
  console.log('Failed to locate pricing start or end text in XML');
}

console.log('New XML size:', docXml.length);

// Write back to zip and save
zip.updateFile('word/document.xml', Buffer.from(docXml, 'utf-8'));
zip.writeZip('Plantilla_Final_Corregida_Con_Tags.docx');

// Convert to base64 and update template_default.js
const docxBuffer = fs.readFileSync('Plantilla_Final_Corregida_Con_Tags.docx');
const base64Str = docxBuffer.toString('base64');
fs.writeFileSync('template_default.js', 'window.ALCEBO_DEFAULT_TEMPLATE = \'' + base64Str + '\';\n');
console.log('Successfully updated template_default.js with new base64 template!');
