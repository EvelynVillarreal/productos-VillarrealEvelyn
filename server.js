// Servidor local sin dependencias externas. Solo sirve archivos autorizados.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = {'/':['index.html','text/html'], '/index.html':['index.html','text/html'], '/styles.css':['styles.css','text/css'], '/app.js':['app.js','text/javascript']};
http.createServer((req,res)=>{
 const file = files[req.url.split('?')[0]];
 if(!file || !Array.isArray(file)){res.writeHead(404);return res.end('No encontrado');}
 fs.readFile(path.join(__dirname,'public',file[0]),(err,data)=>{
  if(err){res.writeHead(500);return res.end('Error');}
  res.writeHead(200,{'Content-Type':file[1]+'; charset=utf-8'});res.end(data);
 });
}).listen(3000,'127.0.0.1',()=>console.log('http://127.0.0.1:3000'));
