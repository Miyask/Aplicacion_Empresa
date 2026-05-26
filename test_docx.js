const fs = require('fs');
const PizZip = require('pizzip');
const Docxtemplater = require('docxtemplater');

// Simulate the browser window object to load template_default.js
global.window = {};
require('./template_default.js');

const base64Template = window.ALCEBO_DEFAULT_TEMPLATE;
const binaryString = Buffer.from(base64Template, 'base64').toString('binary');
const bytes = new Uint8Array(binaryString.length);
for (let i = 0; i < binaryString.length; i++) {
  bytes[i] = binaryString.charCodeAt(i);
}

const zip = new PizZip(bytes);

const data = {
  cliente: 'Test Client',
  ref: 'AL-001',
  direccion: 'Calle Falsa',
  ciudad: 'Madrid',
  cp_resto: '000',
  CP_RESTO: '000',
  LOCALIDAD: 'Madrid',
  contacto: 'Juan',
  fecha: '25 de mayo de 2026',
  contacto_tipo: 'conversacion telefonica',
  tipo_ave: 'palomas',
  zona: 'chimeneas',
  solucion: 'sistema anti-aves',
  descripcion: 'descripcion de prueba',
  tecnico: 'Tecnico',
  total: '100,00 €',
  base: '80,00 €',
  partidas: [{descripcion: 'A', unidades: 1, precio_unitario: '1', precio_total: '1'}],
  presupuesto_detallado: '- A (1 ud) .... 1 €'
};

try {
  const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });
  doc.render(data);
  const buf = doc.getZip().generate({ type: 'nodebuffer' });
  fs.writeFileSync('output_test.docx', buf);
  console.log("Document generated successfully!");
} catch (error) {
  console.error("Docxtemplater error:", error.message);
  if (error.properties && error.properties.errors instanceof Array) {
    const errorMessages = error.properties.errors.map(function (error) {
      return error.properties.explanation;
    }).join("\n");
    console.error("errorMessages", errorMessages);
  }
}
