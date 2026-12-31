import {defineConfig,devices} from '@playwright/test';
import {existsSync} from 'node:fs';
export default defineConfig({
 testDir:'./e2e',fullyParallel:false,workers:1,timeout:90000,
 use:{baseURL:'http://localhost:3010',trace:'retain-on-failure',...devices['Desktop Chrome'],launchOptions:process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox','--no-zygote','--disable-dev-shm-usage']}:existsSync('/usr/lib/chromium/chromium')?{executablePath:'/usr/lib/chromium/chromium',args:['--no-sandbox']}:{}},
 webServer:{command:'node scripts/test-server.mjs',url:'http://localhost:3010/api/health',reuseExistingServer:false,timeout:180000,stdout:'ignore',stderr:'pipe'},
 reporter:'list'
});
