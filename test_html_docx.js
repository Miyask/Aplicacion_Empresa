const fs = require('fs');
const htmlDocx = require('html-docx-js');

const html = `<!DOCTYPE html>
<html>
<body>
  <h1>Presupuesto</h1>
  <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==" />
</body>
</html>`;

const docx = htmlDocx.asBlob(html);
fs.writeFileSync('test_out.docx', docx);
