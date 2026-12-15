import { conversionProof } from "./conversion-proof.mjs";
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
const id=prefix=>prefix+Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>x.toString(16).padStart(2,'0')).join('');
const limits=new Map();
function allowed(request,kind){const key=kind+':'+(request.headers.get('x-shipsite-qa-visit')||request.headers.get('cf-connecting-ip')||'unknown');const now=Date.now();const current=limits.get(key)||[];const recent=current.filter(t=>now-t<60000);if(recent.length>=(kind==='contact'?5:120))return false;recent.push(now);limits.set(key,recent);return true}
export async function api(request,env){const url=new URL(request.url),p=url.pathname,m=request.method;
 if(p==='/api/_site/contact'&&m==='POST'){if(!allowed(request,'contact'))return json({error:'rate_limited'},429);try{const data=await request.json();if(typeof data.email!=='string'||!/^\S+@\S+\.\S+$/.test(data.email)||typeof data.message!=='string'||!data.message.trim()||data.message.length>10000)return json({error:'invalid_input'},400);await env.DB.prepare('INSERT INTO shipsite_contact_messages (id,path,payload,created_at) VALUES (?,?,?,?)').bind(id('msg_'),'/contact/',JSON.stringify({email:data.email.slice(0,320),message:data.message}),new Date().toISOString()).run();return json({ok:true})}catch{return json({error:'storage_unavailable'},503)}}
 if(p==='/api/_site/events'&&m==='POST'){if(!allowed(request,'events'))return json({error:'rate_limited'},429);try{const d=await request.json();if(!/^[a-z][a-z0-9_]{1,39}$/.test(d.name)||['purchase','refund','checkout_started','checkout_completed'].includes(d.name))return json({error:'invalid_event'},400);if(!env.DB)return json({ok:true,stored:false},202);const props={};for(const [k,v] of Object.entries(d.props||{})){if(!['sid','attempt_id','checkout_reference','email'].includes(k)&&/^[a-z][a-z0-9_]{0,39}$/.test(k)&&(typeof v==='boolean'||typeof v==='number'||typeof v==='string'&&v.length<=100))props[k]=v}await env.DB.prepare('INSERT INTO shipsite_events (id,name,path,props,occurred_at,sid) VALUES (?,?,?,?,?,NULL)').bind(id('evt_'),d.name,typeof d.path==='string'&&d.path.startsWith('/')?d.path.slice(0,500):'/',JSON.stringify(props),new Date().toISOString()).run();await env.DB.prepare("DELETE FROM shipsite_events WHERE occurred_at < datetime('now','-90 days')").run();return json({ok:true})}catch{return json({ok:true,stored:false},202)}}
 if(p==='/api/conversion-proof'&&(m==='GET'||m==='HEAD'))return conversionProof(env);
 if(p==='/api/auth/config')return json({enabled:false,google:false});
 if(p==='/api/auth/me')return json({user:null});
 if(p==='/api/auth/logout'&&m==='POST')return json({ok:true});
 if(p==='/api/pay/plan')return json({plan:'free',plans:{free:{sessions:0,profiles:0},plus:{sessions:300,profiles:3,history_days:90},studio:{sessions:1000,profiles:10,history_days:365}}});
 if(p==='/api/pay/status')return json({keysBound:false,mode:env.SHIPSITE_ENVIRONMENT==='production'?'live':'test',project:env.SHIPSITE_PROJECT_ID||'',products:[]});
 if(p.startsWith('/api/history')||p.startsWith('/api/profiles'))return json({error:'authentication_required'},401);
 if(p.startsWith('/api/auth/')||p.startsWith('/api/pay/'))return json({error:'not_connected'},503);
 return json({error:'not_found'},404)
}
