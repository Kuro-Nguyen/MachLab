const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'..')
const configFile=path.join(root,'src/firebase-config.js')
if(process.argv.includes('--demo')){
 if(fs.existsSync(configFile))throw Error('Cấu hình thật đang tồn tại. Chạy demo trong bản sao riêng.')
 fs.writeFileSync(configFile,'export default {projectId:"demo-machlab",apiKey:"demo-only",appId:"demo-local"}')
}
if(!fs.existsSync(configFile))throw Error('Thiếu src/firebase-config.js. Xem README để cấu hình Firebase.')
require('esbuild').buildSync({
 entryPoints:[path.join(root,'src/firebase-client.js')],bundle:true,
 format:'esm',platform:'browser',target:'es2020',minify:true,legalComments:'inline',
 nodePaths:(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean),
 outfile:path.join(root,'dist/vendor/cloud.js')
})
