const fs = require('fs');

const content = fs.readFileSync('alcebo-automatizacion-v2.html', 'utf8');
const lines = content.split('\n');

lines.forEach((line, idx) => {
  if (line.includes('prepareMail') || line.includes('cargarCliente') || line.includes('f_client') || line.includes('prepararEnvio') || line.includes('prepareSend') || line.includes('selectClient')) {
    if (line.includes('function') || line.includes('btn') || line.includes('onclick')) {
      console.log(`Line ${idx + 1}: ${line.trim()}`);
    }
  }
});
