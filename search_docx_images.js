const fs = require('fs');

const content = fs.readFileSync('alcebo-automatizacion-v2.html', 'utf8');
const lines = content.split('\n');

let start = -1;
lines.forEach((line, idx) => {
  if (line.includes('generateDocument')) {
    start = idx;
  }
});

if (start !== -1) {
  for (let i = start; i < start + 120; i++) {
    if (lines[i].includes('photo') || lines[i].includes('image') || lines[i].includes('img') || lines[i].includes('pic') || lines[i].includes('logo')) {
      console.log(`${i + 1}: ${lines[i].trim()}`);
    }
  }
}
