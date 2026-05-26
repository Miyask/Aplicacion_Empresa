const fs = require('fs');
const PizZip = require('pizzip');
const Docxtemplater = require('docxtemplater');
const ImageModule = require('docxtemplater-image-module-free');

const content = fs.readFileSync('Plantilla_Final_Corregida_Con_Tags.docx');
const zip = new PizZip(content);

let docXml = zip.file("word/document.xml").asText();
const insertion = `
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
<w:p><w:r><w:t>ANEXO FOTOGRAFICO</w:t></w:r></w:p>
<w:p><w:r><w:t>{%photo1}</w:t></w:r></w:p>
<w:p><w:r><w:t>{%photo2}</w:t></w:r></w:p>
<w:p><w:r><w:t>{%photo3}</w:t></w:r></w:p>
`;
docXml = docXml.replace('</w:body>', insertion + '</w:body>');
zip.file("word/document.xml", docXml);

const opts = {
  centered: true,
  getImage: function(tagValue, tagName) {
    if(!tagValue) return Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=", "base64"
    );
    return Buffer.from(tagValue, 'base64');
  },
  getSize: function(img, tagValue, tagName) {
    return [400, 300];
  }
};
const imageModule = new ImageModule(opts);

const doc = new Docxtemplater(zip, {modules: [imageModule], paragraphLoop: true, linebreaks: true});
doc.render({
  photo1: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
  photo2: null,
  photo3: null
});

fs.writeFileSync('test_out.docx', doc.getZip().generate({type: 'nodebuffer'}));
console.log("SUCCESS");
