const fs = require('fs');
const jsdom = require('jsdom');
const { JSDOM } = jsdom;

const html = fs.readFileSync('alcebo-automatizacion-v2.html', 'utf-8');
const dom = new JSDOM(html, { runScripts: "dangerously", resources: "usable" });

dom.window.addEventListener('load', () => {
    // Mock saveAs
    dom.window.saveAs = function(blob, filename) {
        console.log("MOCKED SAVEAS:", filename, "Size:", blob.size);
    };

    // Trigger generateDocument
    console.log("Calling generateDocument...");
    dom.window.generateDocument(true).then(() => {
        console.log("DONE!");
    }).catch(e => {
        console.error("FAILED IN PROMISE:", e.message);
    });
});
