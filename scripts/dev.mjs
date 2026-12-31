import {spawn} from 'node:child_process';
import {existsSync,readFileSync} from 'node:fs';
import {randomBytes} from 'node:crypto';
const env={...process.env};
for(const path of ['.env.local','.env']) if(existsSync(path)) for(const line of readFileSync(path,'utf8').split(/\r?\n/)){
 const match=line.match(/^\s*([A-Za-z_][\w]*)\s*=\s*(.*)\s*$/);
 if(match&&env[match[1]]===undefined)env[match[1]]=match[2].replace(/^['"]|['"]$/g,'');
}
env.API_BASE_URL??='http://127.0.0.1:4000';
env.NEXTAUTH_SECRET??=randomBytes(32).toString('base64url');
env.NEXTAUTH_URL??='http://localhost:3000';
const processes=[];
if(env.API_BASE_URL==='http://127.0.0.1:4000')processes.push(spawn(process.execPath,['backend/server.mjs'],{stdio:'inherit',env}));
processes.push(spawn(process.execPath,['node_modules/next/dist/bin/next','dev','--hostname','127.0.0.1',...process.argv.slice(2)],{stdio:'inherit',env}));
let stopping=false;
function stop(code){if(stopping)return;stopping=true;for(const p of processes)p.kill();process.exitCode=code;}
for(const p of processes)p.on('exit',code=>stop(code??0));
process.on('SIGINT',()=>stop(0)); process.on('SIGTERM',()=>stop(0));
