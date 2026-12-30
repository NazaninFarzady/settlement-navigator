// Dependency-free local development server. GitHub Pages can serve the static files directly.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/translations.js', ['translations.js', 'text/javascript; charset=utf-8']],
  ['/script.js', ['script.js', 'text/javascript; charset=utf-8']]
]);
function createServer() {
  return http.createServer((req, res) => {
    const entry = files.get(new URL(req.url, 'http://localhost').pathname);
    if (!entry || !['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(404); res.end('Not found'); return;
    }
    fs.readFile(path.join(__dirname, entry[0]), (err, data) => {
      if (err) { res.writeHead(500); res.end('Unable to read file'); return; }
      res.writeHead(200, { 'Content-Type': entry[1], 'X-Content-Type-Options': 'nosniff' });
      res.end(req.method === 'HEAD' ? undefined : data);
    });
  });
}
if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createServer().listen(port, '0.0.0.0', () => console.log('Settlement Navigator: http://localhost:' + port));
}
module.exports = { createServer };
