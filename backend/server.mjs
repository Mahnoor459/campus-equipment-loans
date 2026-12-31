import http from 'node:http';
import {createHmac, randomUUID, timingSafeEqual} from 'node:crypto';
import {readFileSync, writeFileSync, mkdirSync, renameSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {resources} from './seed.mjs';

const PORT = Number(process.env.API_PORT ?? process.env.PORT ?? 4000);
const DB_FILE = resolve(process.env.API_DB_FILE ?? 'backend/data/db.json');
const SECRET = process.env.API_TOKEN_SECRET ?? 'local-demo-only-change-before-deployment';
const users = [
  {id:'student-1',username:'student1',name:'Student One',role:'student'},
  {id:'staff-1',username:'staff1',name:'Staff One',role:'staff'}
];
mkdirSync(dirname(DB_FILE), {recursive:true});
let db;
try { db = JSON.parse(readFileSync(DB_FILE,'utf8')); }
catch (error) { if (error.code !== 'ENOENT') throw error; db = {resources: structuredClone(resources),bookings:[]}; persist(); }
function persist(){writeFileSync(DB_FILE+'.tmp', JSON.stringify(db,null,2)); renameSync(DB_FILE+'.tmp',DB_FILE);}
function sign(value){return createHmac('sha256',SECRET).update(value).digest('base64url');}
function makeToken(user){
  const header = Buffer.from(JSON.stringify({alg:'HS256',typ:'JWT'})).toString('base64url');
  const payload = Buffer.from(JSON.stringify({sub:user.id,role:user.role,exp:Math.floor(Date.now()/1000)+86400})).toString('base64url');
  return header+'.'+payload+'.'+sign(header+'.'+payload);
}
function authenticate(req){
  try {
    const [header,payload,sig] = (req.headers.authorization??'').replace(/^Bearer /,'').split('.');
    const expected = sign(header+'.'+payload);
    if(!sig || sig.length!==expected.length || !timingSafeEqual(Buffer.from(sig),Buffer.from(expected))) return null;
    const data = JSON.parse(Buffer.from(payload,'base64url').toString());
    return data.exp>Date.now()/1000 ? users.find(user=>user.id===data.sub) : null;
  } catch {return null;}
}
async function body(req){let text='';for await(const chunk of req){text+=chunk;if(text.length>100000)throw new Error('Request too large');}return JSON.parse(text||'{}');}
function bookingView(b){return {...b,resource:db.resources.find(r=>r.id===b.resourceId)};}
const allowed = {pending:['approved','rejected'],approved:['returned'],rejected:[],returned:[]};
const server = http.createServer(async(req,res)=>{
  const url = new URL(req.url,'http://localhost');
  const send=(status,data)=>{res.writeHead(status,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify(data));};
  const user=authenticate(req);
  const requireRole=(role)=>{if(!user){send(401,{message:'Authentication required.'});return false;}if(user.role!==role){send(403,{message:'Access denied.'});return false;}return true;};
  try {
    if(req.method==='GET' && url.pathname==='/health')return send(200,{status:'up'});
    if(req.method==='POST' && url.pathname==='/api/v1/auth/login'){
      const {username,password}=await body(req); const match=users.find(u=>u.username===username);
      if(!match||password!=='pass1234')return send(401,{message:'Invalid username or password.'});
      return send(200,{accessToken:makeToken(match),user:match});
    }
    if(req.method==='GET' && url.pathname==='/api/v1/resources'){
      const page=Math.max(1,Number.parseInt(url.searchParams.get('page')||'1')||1);
      const limit=Math.min(100,Math.max(1,Number.parseInt(url.searchParams.get('limit')||'6')||6));
      const q=(url.searchParams.get('q')||'').trim().toLowerCase();
      const filtered=db.resources.filter(r=>[r.name,r.category,r.description].join(' ').toLowerCase().includes(q));
      return send(200,{data:filtered.slice((page-1)*limit,page*limit),meta:{page,limit,total:filtered.length,totalPages:Math.ceil(filtered.length/limit)}});
    }
    const detail=url.pathname.match(/^\/api\/v1\/resources\/([^/]+)$/);
    if(req.method==='GET' && detail){
      const resource=db.resources.find(r=>r.id===decodeURIComponent(detail[1]));
      return resource?send(200,{data:resource}):send(404,{message:'Equipment not found.'});
    }
    if(req.method==='GET' && url.pathname==='/api/v1/bookings/mine'){
      if(!requireRole('student'))return;
      return send(200,{data:db.bookings.filter(b=>b.userId===user.id).map(bookingView)});
    }
    if(req.method==='GET' && url.pathname==='/api/v1/bookings'){
      if(!requireRole('staff'))return;
      return send(200,{data:db.bookings.map(bookingView)});
    }
    if(req.method==='POST' && url.pathname==='/api/v1/bookings'){
      if(!requireRole('student'))return;
      const {resourceId,quantity}=await body(req);
      const resource=db.resources.find(r=>r.id===resourceId);
      if(!resource || !Number.isInteger(quantity)||quantity<1)return send(422,{message:'Choose equipment and enter a positive whole-number quantity.'});
      if(quantity>resource.availableUnits)return send(409,{message:`Not enough units left. Only ${resource.availableUnits} unit(s) of ${resource.name} available.`});
      resource.availableUnits-=quantity;
      const booking={id:randomUUID(),resourceId,quantity,status:'pending',userId:user.id,createdAt:new Date().toISOString()};
      db.bookings.unshift(booking);persist();return send(201,{data:bookingView(booking)});
    }
    const statusPath=url.pathname.match(/^\/api\/v1\/bookings\/([^/]+)\/status$/);
    if(req.method==='PATCH' && statusPath){
      if(!requireRole('staff'))return;
      const booking=db.bookings.find(b=>b.id===decodeURIComponent(statusPath[1]));
      if(!booking)return send(404,{message:'Loan not found.'});
      const {status}=await body(req);
      if(!allowed[booking.status]?.includes(status))return send(422,{message:'Status transition must be forward-only.'});
      if(status==='rejected'||status==='returned')db.resources.find(r=>r.id===booking.resourceId).availableUnits+=booking.quantity;
      booking.status=status;persist();return send(200,{data:bookingView(booking)});
    }
    return send(404,{message:'Endpoint not found.'});
  }catch(error){return send(error instanceof SyntaxError?422:500,{message:error instanceof SyntaxError?'Invalid JSON.':'Unexpected API error.'});}
});
server.listen(PORT,'0.0.0.0',()=>console.log(`Equipment API listening on port ${PORT}`));
