"use client";
import {useState} from 'react';
import type {UiStrings} from '../../lib/ui-strings';
export function ContactForm({t}:{t:UiStrings}) {
 const [status,setStatus]=useState(''); const [busy,setBusy]=useState(false);
 return <form data-shipsite-contact onSubmit={async e=>{e.preventDefault();setBusy(true);setStatus('');const form=e.currentTarget;try{const data=new FormData(form);const res=await fetch('/api/_site/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:data.get('email'),message:data.get('message')})});if(!res.ok)throw Error();form.reset();setStatus(t.sent)}catch{setStatus(t.sendError)}finally{setBusy(false)}}}><label>{t.email}<input type="email" name="email" required /></label><label>{t.message}<textarea name="message" required rows={6}/></label><button type="submit" disabled={busy}>{busy?t.sending:t.send}</button><p data-shipsite-status role="status" aria-live="polite">{status}</p></form>
}
