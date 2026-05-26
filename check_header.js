const AdmZip = require('adm-zip');
const zip = new AdmZip('Plantilla_Final_Corregida_Con_Tags.docx');
const headerXml = zip.readAsText('word/header2.xml');
console.log('Has logo image:', headerXml.includes('image5') || headerXml.includes('rId1'));
const matches = Array.from(headerXml.matchAll(/r:embed="([^"]+)"/g));
console.log('Header embeds:', matches.map(function(m) { return m[1]; }));
