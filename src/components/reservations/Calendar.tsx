import {useState} from 'react';
import {budapestDay,closed} from '../../lib/booking';
import {locale,words as w,type Lang} from '../../i18n/text';
export default function Calendar({lang,date,select}:{lang:Lang;date:string;select:(d:string)=>void}){
 const today=budapestDay(),[month,setMonth]=useState((date||today).slice(0,7));
 const base=new Date(month+'-01T12:00Z');
 const shift=(n:number)=>{const copy=new Date(base);copy.setUTCMonth(copy.getUTCMonth()+n);setMonth(copy.toISOString().slice(0,7))};
 const len=new Date(Date.UTC(base.getUTCFullYear(),base.getUTCMonth()+1,0)).getUTCDate();
 return <div className="calendar"><div className="controls"><button aria-label={w('Előző hónap','Previous month')[lang]} disabled={month<=today.slice(0,7)} onClick={()=>shift(-1)}>←</button><strong aria-live="polite">{base.toLocaleDateString(locale(lang),{year:'numeric',month:'long',timeZone:'UTC'})}</strong><button aria-label={w('Következő hónap','Next month')[lang]} onClick={()=>shift(1)}>→</button></div><div className="days">{Array.from({length:7},(_,i)=><small key={'w'+i}>{new Date(Date.UTC(2024,0,i+1)).toLocaleDateString(locale(lang),{weekday:'short',timeZone:'UTC'})}</small>)}{Array.from({length:(base.getUTCDay()+6)%7},(_,i)=><span key={'gap'+i}/>)}{Array.from({length:len},(_,i)=>{const key=month+'-'+String(i+1).padStart(2,'0');return <button key={key} aria-label={key} aria-pressed={key===date} disabled={key<today||closed(key)} onClick={()=>select(key)}>{i+1}</button>})}</div></div>
}