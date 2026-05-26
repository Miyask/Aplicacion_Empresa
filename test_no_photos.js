const fs = require('fs');
const PizZip = require('pizzip');
const Docxtemplater = require('docxtemplater');
const ImageModule = require('docxtemplater-image-module-free');

const content = fs.readFileSync('Plantilla_Final_Corregida_Con_Tags.docx');
const zip = new PizZip(content);

// hasPhotos is false!
const hasPhotos = false;
let docXml = zip.file("word/document.xml").asText();
if (hasPhotos) {
    const insertion = `
    <w:p><w:r><w:br w:type="page"/></w:r></w:p>
    <w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:t>ANEXO FOTOGRAFICO</w:t></w:r></w:p>
    <w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:t>{%photo1}</w:t></w:r></w:p>
    <w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:t>{%photo2}</w:t></w:r></w:p>
    <w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:t>{%photo3}</w:t></w:r></w:p>
    `;
    docXml = docXml.replace('</w:body>', insertion + '</w:body>');
    zip.file("word/document.xml", docXml);
}

const blank1x1 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
const opts = {
    centered: true,
    getImage: function(tagValue, tagName) {
    if(!tagValue) return Uint8Array.from(atob(blank1x1), c => c.charCodeAt(0)).buffer;
    return Uint8Array.from(atob(tagValue), c => c.charCodeAt(0)).buffer;
    },
    getSize: function(img, tagValue, tagName) {
    if(!tagValue) return [1, 1];
    return [400, 300];
    }
};
const imageModule = new ImageModule(opts);

try {
    const doc = new Docxtemplater(zip, { modules: [imageModule], paragraphLoop: true, linebreaks: true });
    doc.render({
        photo1: null,
        photo2: null,
        photo3: null
    });
    console.log("SUCCESS");
} catch(e) {
    console.log("ERROR OCCURRED:", e.message);
}
