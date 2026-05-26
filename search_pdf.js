const fs = require('fs');

const content = fs.readFileSync('alcebo-automatizacion-v2.html', 'utf8');
const lines = content.split('\n');

lines.forEach((line, idx) => {
  if (line.includes('pdf') || line.includes('PDF') || line.includes('print') || line.includes('Print')) {
    console.log(`Line ${idx + 1}: ${line.trim().substring(0, 120)}`);
  }
});
