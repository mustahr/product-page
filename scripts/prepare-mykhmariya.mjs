import {readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const packDir=join(root,'media','mykhmariya');
const data=Buffer.concat(Array.from({length:9},(_,i)=>readFileSync(join(packDir,'pack-'+String(i).padStart(2,'0')))));
if(createHash('sha256').update(data).digest('hex')!=='17ef688a444e59e54a9fce851ef49c38fdbdaee4ff1f7aae9e3fc28b9ff6ca5b') throw new Error('MYKHMARIYA media integrity check failed');
const temp=mkdtempSync(join(tmpdir(),'mykhmariya-'));
try {const archive=join(temp,'media.tar.gz');writeFileSync(archive,data);const target=join(root,'public');mkdirSync(target,{recursive:true});const result=spawnSync('tar',['-xzf',archive,'-C',target],{stdio:'inherit'});if(result.error||result.status!==0)throw result.error||new Error('Media extraction failed');for (const folder of ['frames','frames-hd'])for(let i=0;i<192;i++)if(!existsSync(join(target,'assets','mykhmariya',folder,String(i).padStart(3,'0')+'.webp')))throw new Error('Missing frame '+folder+'/'+i);console.log('MYKHMARIYA: 384 cinematic frames and product photography ready.');} finally {rmSync(temp,{recursive:true,force:true});}
