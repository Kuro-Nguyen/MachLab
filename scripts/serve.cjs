const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../dist')
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.svg':'image/svg+xml','.js':'text/javascript','.png':'image/png','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'}
const port=Number(process.env.PORT||4173)
http.createServer((req,res)=>{
 let name
 try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400).end();return}
 if(name==='/')name='/index.html'
 const file=path.resolve(root,'.'+name),type=types[path.extname(file)]
 if(!type||!file.startsWith(root+path.sep)||name.includes('\0'))return res.writeHead(404).end()
 fs.readFile(file,(error,data)=>{
  if(error)return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':type,'X-Content-Type-Options':'nosniff','Cache-Control':'no-store'})
  res.end(data)
 })
}).listen(port,'127.0.0.1',()=>console.log('MạchLab · http://127.0.0.1:'+port))
