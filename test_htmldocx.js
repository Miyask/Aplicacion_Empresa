const fs = require('fs');
const htmlDocx = require('html-docx-js');

const htmlString = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Test</title>
  </head>
  <body>
    <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=" style="height: 60px;">
    <h1 style="font-size: 24pt; text-align: center; color: #1f2937;">PRESUPUESTO TÉCNICO</h1>
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="border: 1px solid #000; padding: 10px;">Cell 1</td>
        <td style="border: 1px solid #000; padding: 10px;">Cell 2</td>
      </tr>
    </table>
  </body>
</html>
`;

async function main() {
  const docx = htmlDocx.asBlob(htmlString);
  const buffer = Buffer.from(await docx.arrayBuffer());
  fs.writeFileSync('test_htmldocx.docx', buffer);
  console.log("SUCCESS");
}
main();
