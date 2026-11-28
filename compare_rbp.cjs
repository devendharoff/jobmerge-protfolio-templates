const fs = require('fs');
const html = fs.readFileSync('portfolio-rbp-devender/index.html', 'utf8');

const targetStr = html.substring(html.indexOf('<body'), html.indexOf('<main'));
console.log('Between body and main:\n', targetStr);
