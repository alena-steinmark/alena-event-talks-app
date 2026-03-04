const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const distDir = path.join(__dirname, 'dist');

const htmlFilePath = path.join(srcDir, 'index.html');
const cssFilePath = path.join(srcDir, 'style.css');
const jsFilePath = path.join(srcDir, 'script.js');
const dataFilePath = path.join(srcDir, 'data.json');
const outputFilePath = path.join(distDir, 'index.html');

// Read files
const htmlContent = fs.readFileSync(htmlFilePath, 'utf8');
const cssContent = fs.readFileSync(cssFilePath, 'utf8');
const jsContent = fs.readFileSync(jsFilePath, 'utf8');
const dataContent = fs.readFileSync(dataFilePath, 'utf8');

// Inject data into JavaScript
const jsWithData = jsContent.replace('// This will be replaced by the build script with actual data from data.json', `const talksData = ${dataContent};`);

// Inject CSS and JavaScript into HTML
const finalHtml = htmlContent
    .replace('<style id="injected-styles"></style>', `<style id="injected-styles">\n${cssContent}\n</style>`)
    .replace('<script id="injected-script"></script>', `<script id="injected-script">\n${jsWithData}\n</script>`);

// Write the final HTML to the dist directory
fs.writeFileSync(outputFilePath, finalHtml, 'utf8');

console.log('Build successful! Your single-page website is in: ' + outputFilePath);
