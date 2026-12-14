"use client";
import { useEffect, useState } from "react";
import { ToolFrame } from "../Layout";
import type { UiStrings } from "../../lib/ui-strings";

type Phase = "focus" | "short" | "long";
export function FocusTimer({t}:{t:UiStrings}) {
 const [values,setValues]=useState({focus:25,short:5,long:15});
 const [phase,setPhase]=useState<Phase>("focus");
 const [seconds,setSeconds]=useState(1500);
 const [end,setEnd]=useState<number|null>(null);
 const [round,setRound]=useState(0);
 const [message,setMessage]=useState("");
 const [copyState,setCopyState]=useState("");
 useEffect(()=>{const q=new URLSearchParams(location.search); const parse=(key:string,fallback:number)=>{const n=Number(q.get(key)); return Number.isFinite(n)&&n>=1&&n<=180?Math.round(n):fallback}; const v={focus:parse('focus',25),short:parse('short',5),long:parse('long',15)};setValues(v);setSeconds(v.focus*60)},[]);
 useEffect(()=>{if(!end)return; const tick=()=>{const left=Math.max(0,Math.ceil((end-Date.now())/1000));setSeconds(left);if(!left){setEnd(null);let next:Phase='focus';if(phase==='focus'){const n=round+1;setRound(n);next=n%4===0?'long':'short'}setPhase(next);setSeconds(values[next]*60);setMessage(t.nextPhase+t[next])}};tick();const id=setInterval(tick,250);return()=>clearInterval(id)},[end,phase,round,values,t]);
 const change=(key:Phase,n:number)=>{const v=Math.max(1,Math.min(180,Math.round(n)||1));setValues(old=>({...old,[key]:v}));if(key===phase&&!end)setSeconds(v*60)};
 const switchPhase=(p:Phase)=>{setEnd(null);setPhase(p);setSeconds(values[p]*60);setMessage("")};
 const copy=async()=>{const u=new URL('/',location.origin);Object.entries(values).forEach(([k,v])=>u.searchParams.set(k,String(v)));try{await navigator.clipboard.writeText(u.toString());setCopyState(t.copied)}catch{setCopyState(t.copyFailed)}};
 const remaining=Math.min(1,seconds/(values[phase]*60));
 return <div data-capability="focus-timer" data-operation="tool-spec" data-state={end?'working':message?'success':'idle'}><ToolFrame label={t.timer} optionsLabel={t.settings} options={<div className="settings">{(['focus','short','long'] as const).map(k=><label key={k}>{t[k+'Minutes' as 'focusMinutes']}<input data-tool-input={k} type="number" min="1" max="180" value={values[k]} onChange={e=>change(k,Number(e.target.value))}/></label>)}</div>}><div className="timer-tabs">{(['focus','short','long'] as const).map(k=><button type="button" key={k} onClick={()=>switchPhase(k)} aria-pressed={phase===k}>{t[k]}</button>)}</div>
 <div className="dial">
 <svg viewBox="0 0 360 360" role="progressbar" aria-label={t.progress} aria-valuenow={Math.round(100*(1-remaining))}>
 <g fill="none" strokeWidth="5" transform="rotate(-90 180 180)">
 <circle cx="180" cy="180" r="171" stroke="#e4ded4"/>
 <circle className="arc" cx="180" cy="180" r="171" stroke="currentColor" pathLength="1" strokeDasharray="1" strokeDashoffset={1-remaining}/>
 </g>
 {Array.from({length:120},(_,i)=><path key={i} transform={`rotate(${3*i} 180 180)`} d={i%10===0?'M180 21v17':i%2===0?'M180 21v10':'M180 21v5'} stroke={i%10===0?'#24221e':'#aba59b'} strokeWidth={i%10===0?2:1}/>)}
 <circle cx="180" cy="9" r="7" fill="currentColor" stroke="var(--background)" strokeWidth="2" transform={`rotate(${360*remaining} 180 180)`}/>
 </svg>
 <div className="clock" data-tool-output="timer">{String(Math.floor(seconds/60)).padStart(2,'0')}:{String(seconds%60).padStart(2,'0')}</div></div>
 <p className="timer-message" role="status">{message}</p><div className="actions"><button data-jtbd-action className="primary" onClick={()=>{setMessage('');end?setEnd(null):setEnd(Date.now()+seconds*1000)}}><svg viewBox="0 0 20 20" aria-hidden="true" fill="currentColor"><path d={end?"M3 2h5v16H3zM12 2h5v16h-5z":"M4 1L19 10 4 19Z"}/></svg>{end?t.pause:seconds===values[phase]*60?t.start:t.resume}</button><button onClick={()=>{setEnd(null);setSeconds(values[phase]*60);setMessage('')}}>{t.reset}</button><button onClick={()=>switchPhase(phase==='focus'?'short':'focus')}>{t.skip}</button></div><button className="copy" onClick={copy}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M5 16H3V3h13v2"/></svg>{t.copy}</button><p role="status">{copyState}</p></ToolFrame></div>
}
