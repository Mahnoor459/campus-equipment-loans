import {spawn} from 'node:child_process';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const folder=mkdtempSync(join(tmpdir(),'campus-loans-e2e-'));
const env={...process.env,API_PORT:'4010',API_BASE_URL:'http://127.0.0.1:4010',API_DB_FILE:join(folder,'db.json'),NEXTAUTH_URL:'http://localhost:3010',NEXTAUTH_SECRET:'isolated-test-secret-only-not-production'};
const processes=[spawn(process.execPath,['backend/server.mjs'],{env,stdio:'inherit'}),spawn(process.execPath,['node_modules/next/dist/bin/next','dev','--hostname','127.0.0.1','--port','3010'],{env,stdio:'inherit'})];
let stopping=false;
function stop(code=0){if(stopping)return;stopping=true;for(const child of processes)child.kill();rmSync(folder,{recursive:true,force:true});process.exitCode=code;}
process.on('SIGINT',()=>stop());process.on('SIGTERM',()=>stop());
for(const child of processes)child.on('exit',code=>stop(code??0));
