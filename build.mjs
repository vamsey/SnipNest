import fs from 'node:fs';
fs.writeFileSync('dist/server/index.js',fs.readFileSync('worker.mjs','utf8').replace('HTML_CONTENT',()=>JSON.stringify(fs.readFileSync('index.html','utf8'))))
