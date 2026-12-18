// Create a clean static production upload. Nothing from the private slide tree or the source checkout is copied.
const fs=require('node:fs'),path=require('node:path')
const root=path.join(__dirname,'..')
const dir=path.join(root,'.vercel-output')
const source=path.join(root,'dist')
const cloud=fs.readFileSync(path.join(source,'vendor/cloud.js'),'utf8')
if(cloud.includes('apiKey:"demo-only"')||cloud.includes('apiKey:"web-api-key"')||!cloud.includes('google.com'))throw Error('Build with your Firebase Web configuration before deployment.')
fs.mkdirSync(path.join(dir,'vendor'),{recursive:true})
for(const f of fs.readdirSync(source,{withFileTypes:true})){
 if(f.isFile()&&/^[a-z0-9.-]+\.(png|woff2|svg|html|css|js|txt)$/i.test(f.name))fs.copyFileSync(path.join(source,f.name),path.join(dir,f.name))
}
fs.writeFileSync(path.join(dir,'vendor/cloud.js'),cloud)
const headers=[{key:'X-Content-Type-Options',value:'nosniff'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'Cross-Origin-Opener-Policy',value:'same-origin-allow-popups'},{key:'Cache-Control',value:'public, max-age=0, must-revalidate'}]
fs.writeFileSync(path.join(dir,'vercel.json'),JSON.stringify({headers:[{source:'/(.*)',headers}]}))
console.log('Ready to deploy .vercel-output')
