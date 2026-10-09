import {spawnSync} from 'node:child_process';
import {mkdirSync,writeFileSync,readdirSync} from 'node:fs';
const output='.sites-runtime/unit';mkdirSync(output,{recursive:true});
writeFileSync(output+'/package.json',JSON.stringify({type:'commonjs'}));
writeFileSync(output+'/aliases.cjs',`const Module=require('module'),path=require('path');const resolve=Module._resolveFilename;Module._resolveFilename=function(name,parent,...args){if(name.startsWith('@/'))name=path.join(__dirname,name.slice(2));return resolve.call(this,name,parent,...args)};`);
const compile=spawnSync(process.execPath,['node_modules/typescript/bin/tsc','-p','tsconfig.tests.json'],{stdio:'inherit'});if(compile.status!==0)process.exit(compile.status||1);
const files=readdirSync(output+'/tests').filter(f=>f.endsWith('.test.js')).map(f=>output+'/tests/'+f);
const result=spawnSync(process.execPath,['--require','./'+output+'/aliases.cjs','--test',...files],{stdio:'inherit'});process.exit(result.status||0);
