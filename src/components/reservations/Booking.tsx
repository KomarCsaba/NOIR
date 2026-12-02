import {useEffect,useRef,useState} from 'react';
import {menus,pairings,menuName} from '../../content/menu/catalog';
import {initial,slots,estimate,blank,contactSchema} from '../../lib/booking';
import {demo,money,locale,words as w,type Lang} from '../../i18n/text';
import Calendar from './Calendar';
import ContactFields from '../forms/ContactFields';
const steps=[w('Vendégek','Guests'),w('Dátum','Date'),w('Időpont','Time'),w('Menü','Menu'),w('Kívánságok','Preferences'),w('Mintaadatok','Sample details'),w('Összesítés','Review')];
const prefs=[w('Különleges alkalom','Special occasion'),w('Csendesebb asztal','Quiet table')];
export default function Booking({lang}:{lang:Lang}){
 const [step,go]=useState(0),[s,set]=useState({...initial}),[contact,setContact]=useState({...blank}),[checked,check]=useState(false);
 const heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{const id=new URLSearchParams(location.search).get('menu');if(menus.some(m=>m.id===id))set(v=>({...v,menu:id!}))},[]);
 useEffect(()=>{if(step)heading.current?.focus({preventScroll:true})},[step]);
 const available=slots(s.date,s.guests,s.menu);
 const changeMenu=(menu:string)=>{const valid=slots(s.date,s.guests,menu).some(slot=>slot.time===s.time);set({...s,menu,time:valid?s.time:''});if(!valid)go(2)};
 const next=()=>{if(step===5&&!contactSchema.safeParse(contact).success){check(true);return}if(step===6){if(!available.some(t=>t.time===s.time)){set({...s,time:''});go(2);return}setContact({...blank});set({...initial});check(false)}go(step+1)};
 return <div className="panel"><p className="muted">{demo[lang]} {w('Az elérhetőség szimulált.','Availability is simulated.')[lang]}</p>{step===7?<><h2 ref={heading} tabIndex={-1}>{w('A foglalási demonstráció sikeres. Valódi asztalfoglalás nem történt.','Booking demonstration complete. No table has been reserved.')[lang]}</h2><button onClick={()=>go(0)}>{w('Újrakezdés','Start again')[lang]}</button></>:<>
 <p className="eyebrow">{step+1} / 7</p><h2 ref={heading} tabIndex={-1} key={step}>{steps[step][lang]}</h2>
 {step===0&&<><div className="pills">{Array.from({length:8},(_,i)=><button key={i} aria-pressed={s.guests===i+1} onClick={()=>set({...s,guests:i+1,time:''})}>{i+1}</button>)}</div><a href={'/'+lang+'/private-dining/'}>{w('Nyolcnál több vendég? Privát esték →','More than eight guests? Private dining →')[lang]}</a></>}
 {step===1&&<Calendar lang={lang} date={s.date} select={date=>set({...s,date,time:''})}/>}
 {step===2&&<><div className="pills">{available.map(t=><button key={t.time} aria-pressed={s.time===t.time} onClick={()=>set({...s,time:t.time})}>{t.time}</button>)}</div>{!available.length&&<p>{w('Erre a napra nincs szabad időpont. Válassz másik dátumot.','No times remain on this date. Please choose another day.')[lang]}</p>}</>}
 {step===3&&<><label>{steps[3][lang]}<select aria-label={steps[3][lang]} value={s.menu} onChange={e=>changeMenu(e.target.value)}>{['carte',...menus.map(m=>m.id)].map(id=><option key={id} value={id}>{menuName(id,lang)}</option>)}</select></label><label>{w('Italpárosítás','Pairing')[lang]}<select aria-label={w('Italpárosítás','Pairing')[lang]} value={s.pairing} onChange={e=>set({...s,pairing:e.target.value})}>{pairings.map(p=><option key={p.id} value={p.id}>{p.name[lang]}</option>)}</select></label></>}
 {step===4&&<>{prefs.map((p,i)=><label className="check" key={i}><input type="checkbox" checked={s.preferences.includes(String(i))} onChange={e=>set({...s,preferences:e.target.checked?[...s.preferences,String(i)]:s.preferences.filter(x=>x!==String(i))})}/>{p[lang]}</label>)}<label className="check"><input type="checkbox" checked={s.pairing==='botanical'} onChange={e=>set({...s,pairing:e.target.checked?'botanical':'none'})}/>{pairings[2].name[lang]}</label></>}
 {step===5&&<ContactFields lang={lang} value={contact} change={setContact} checked={checked}/>}
 {step===6&&<><dl>{[String(s.guests),new Date(s.date+'T12:00Z').toLocaleDateString(locale(lang),{dateStyle:'long',timeZone:'UTC'}),s.time,menuName(s.menu,lang)+' · '+pairings.find(p=>p.id===s.pairing)!.name[lang],s.preferences.map(x=>prefs[Number(x)][lang]).join(', ')||'—',contact.name].map((v,i)=><div key={i}><dt>{steps[i][lang]}</dt><dd>{v} <button aria-label={w('Szerkesztés','Edit')[lang]+' '+steps[i][lang]} onClick={()=>go(i)}>↗</button></dd></div>)}</dl><p>{w('Becsült végösszeg','Estimated total')[lang]} <strong>{money(estimate(s),lang)}</strong></p>{s.menu==='carte'&&<small>{w('Három mintafogás alapján.','Based on three sample courses.')[lang]}</small>}</>}
 <div className="controls step-actions">{step>0&&<button onClick={()=>go(step-1)}>{w('Vissza','Back')[lang]}</button>}<button className="button" disabled={(step===1&&!s.date)||(step===2&&!available.some(t=>t.time===s.time))} onClick={next}>{(step===6?w('Demonstráció lezárása','Finish demonstration'):w('Tovább','Continue'))[lang]} →</button></div></>}</div>
}