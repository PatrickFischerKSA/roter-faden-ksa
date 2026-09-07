'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { stations, type Station } from '../src/data/stations';
import { media } from '../src/data/media';
import { finalChecks, meetingChecks } from '../src/data/checklists';
import { glossary } from '../src/data/glossary';

const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

type SavedState = {
  notes: Record<string,string>;
  checks: Record<string,boolean>;
  tasks: {id:number;text:string;date:string;done:boolean}[];
  ideas: string[];
  wall: {id:number;text:string;lane:number}[];
};

const initialState: SavedState = { notes:{}, checks:{}, tasks:[], ideas:[], wall:[
  {id:1,text:'Fundstück',lane:0},{id:2,text:'Beobachtung',lane:1},{id:3,text:'Zitat',lane:2}
] };

function YarnBall({ small=false }: {small?:boolean}) {
  return <span className={`yarn-ball ${small?'small':''}`} aria-hidden="true">
    {[1,2,3,4,5].map(i=><i key={i} className={`strand s${i}`} />)}
  </span>;
}

function MiniScene({ station, active }: {station:Station; active:boolean}) {
  return <div className={`mini-scene scene-${station.scene} ${active?'is-active':''}`} aria-hidden="true">
    <div className="scene-grid" />
    <span className="scene-number">{String(station.number).padStart(2,'0')}</span>
    <div className="scene-object object-a" />
    <div className="scene-object object-b" />
    <div className="scene-object object-c" />
    <div className="scene-figure"><i/><i/></div>
    <div className="scene-prop"><i/></div>
    <div className="bowler-hat" />
    <div className="speed-lines"><i/><i/><i/></div>
    <svg className="scene-thread" viewBox="0 0 620 340" preserveAspectRatio="none">
      <path d={station.scene==='knot'||station.scene==='lab' ? 'M-20 210 C90 210 120 105 218 155 C300 198 195 280 292 270 C405 260 330 95 438 120 C515 138 520 228 650 185' : station.scene==='fork' ? 'M-20 220 C100 210 178 236 265 184 M265 184 C360 90 425 88 650 90 M265 184 C380 272 478 260 650 250' : 'M-20 225 C95 130 174 296 274 205 S450 118 650 195'} />
    </svg>
    <span className="scene-glyph">{station.icon}</span>
    <span className="comic-beat">!</span>
  </div>;
}

function Tool({ station, state, setState }: {station:Station;state:SavedState;setState:React.Dispatch<React.SetStateAction<SavedState>>}) {
  const [input,setInput]=useState('');
  const key=(label:string)=>`${station.id}-${label}`;
  const toggle=(label:string)=>setState(s=>({...s,checks:{...s.checks,[key(label)]:!s.checks[key(label)]}}));
  const note=state.notes[station.id]||'';
  const setNote=(value:string)=>setState(s=>({...s,notes:{...s.notes,[station.id]:value}}));

  if(station.id==='idee') return <div className="idea-tool tool-surface">
    <div className="idea-orbit">{state.ideas.map((idea,i)=><button key={`${idea}-${i}`} onClick={()=>setState(s=>({...s,ideas:s.ideas.filter((_,j)=>j!==i)}))}>{idea}</button>)}</div>
    <form onSubmit={e=>{e.preventDefault();if(input.trim()){setState(s=>({...s,ideas:[...s.ideas,input.trim()]}));setInput('')}}}>
      <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Neugier …" aria-label="Idee eingeben"/><button aria-label="Idee hinzufügen">＋</button>
    </form>
  </div>;
  if(station.id==='fokus') return <div className="focus-tool tool-surface"><div className="wide">SOZIALE MEDIEN</div><div className="funnel-shape"/><input type="range" min="1" max="4" defaultValue="2" aria-label="Thema eingrenzen"/><div className="narrow">WER · WO · WANN?</div></div>;
  if(station.id==='frage') return <div className="question-tool tool-surface"><textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Wie …? / Ich entwickle …"/><div className="signal">{note.length>18?'● ● ●':'● ○ ○'}</div></div>;
  if(station.id==='konzept') return <div className="blueprint-tool tool-surface">{['Ziel','Weg','Material','Ergebnis'].map(x=><label key={x}><span>{x}</span><input value={state.notes[key(x)]||''} onChange={e=>setState(s=>({...s,notes:{...s.notes,[key(x)]:e.target.value}}))}/></label>)}</div>;
  if(station.id==='arbeitsplan') return <div className="plan-tool tool-surface">
    <form onSubmit={e=>{e.preventDefault();if(input.trim()){setState(s=>({...s,tasks:[...s.tasks,{id:Date.now(),text:input.trim(),date:'',done:false}]}));setInput('')}}}><input value={input} onChange={e=>setInput(e.target.value)} placeholder="Nächster Meilenstein"/><button>＋</button></form>
    <div className="task-line">{state.tasks.slice(0,4).map(t=><button className={t.done?'done':''} key={t.id} onClick={()=>setState(s=>({...s,tasks:s.tasks.map(x=>x.id===t.id?{...x,done:!x.done}:x)}))}><i/>{t.text}</button>)}</div>
  </div>;
  if(station.id==='betreuung') return <div className="check-tool tool-surface">{meetingChecks.map(x=><button key={x} className={state.checks[key(x)]?'checked':''} onClick={()=>toggle(x)}><i>{state.checks[key(x)]?'✓':''}</i>{x}</button>)}</div>;
  if(station.id==='recherche') return <div className="source-tool tool-surface">{['AUTOR','DATUM','BELEGE'].map((x,i)=><button key={x} className={state.checks[key(x)]?'solid':''} onClick={()=>toggle(x)}><span>{i===0?'◉':i===1?'◷':'⌁'}</span>{x}</button>)}</div>;
  if(station.id==='methode') return <div className="method-tool tool-surface">{['Analyse','Interview','Experiment','Gestalten'].map(x=><button key={x} className={state.checks[key(x)]?'selected':''} onClick={()=>toggle(x)}>{x}</button>)}<div className="knot-mark">⌘</div></div>;
  if(station.id==='struktur') return <div className="wall-tool tool-surface">{[0,1,2].map(lane=><div key={lane} onDragOver={e=>e.preventDefault()} onDrop={e=>{const id=Number(e.dataTransfer.getData('id'));setState(s=>({...s,wall:s.wall.map(n=>n.id===id?{...n,lane}:n)}))}}>{state.wall.filter(n=>n.lane===lane).map(n=><button draggable onDragStart={e=>e.dataTransfer.setData('id',String(n.id))} key={n.id}>{n.text}</button>)}</div>)}</div>;
  if(station.id==='schreiben') return <div className="writing-tool tool-surface"><div className="paper-lines"><i/><i/><i/><i/><i/></div><textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Nur der nächste Absatz …"/></div>;
  if(station.id==='redaktion') return <div className="check-tool final tool-surface">{finalChecks.map(x=><button key={x} className={state.checks[key(x)]?'checked':''} onClick={()=>toggle(x)}><i>{state.checks[key(x)]?'✓':''}</i>{x}</button>)}</div>;
  if(station.id==='abgabe') return <button className={`drop-tool tool-surface ${state.checks[key('abgabe')]?'sent':''}`} onClick={()=>toggle('abgabe')}><span className="document">MA<br/><i/></span><span>{state.checks[key('abgabe')]?'✓':'↓'}</span></button>;
  if(station.id==='praesentation') return <Timer />;
  if(station.id==='wuerdigung') return <div className="award-tool tool-surface"><div className="rosette">✦</div><div className="question-mark">?</div></div>;
  return <div className="kick-tool tool-surface"><YarnBall small/><button onClick={()=>document.getElementById('film')?.scrollIntoView({behavior:'smooth'})}>▶</button><span>IMPULS</span></div>;
}

function Timer(){ const [seconds,setSeconds]=useState(0); const [running,setRunning]=useState(false);
  useEffect(()=>{if(!running)return;const id=window.setInterval(()=>setSeconds(s=>s+1),1000);return()=>clearInterval(id)},[running]);
  return <button className="timer-tool tool-surface" onClick={()=>setRunning(!running)}><span>{String(Math.floor(seconds/60)).padStart(2,'0')}:{String(seconds%60).padStart(2,'0')}</span><i>{running?'Ⅱ':'▶'}</i></button>
}

export default function Home() {
  const [active,setActive]=useState(0); const [detail,setDetail]=useState<Station|null>(null); const [menu,setMenu]=useState(false); const [lost,setLost]=useState(false); const [utility,setUtility]=useState<'search'|'glossary'|null>(null); const [query,setQuery]=useState('');
  const [state,setState]=useState<SavedState>(initialState); const [hydrated,setHydrated]=useState(false);
  useEffect(()=>{const id=window.setTimeout(()=>{try{const saved=localStorage.getItem('roter-faden-workspace');if(saved)setState(JSON.parse(saved))}catch{}setHydrated(true)},0);return()=>window.clearTimeout(id)},[]);
  useEffect(()=>{if(hydrated)localStorage.setItem('roter-faden-workspace',JSON.stringify(state))},[state,hydrated]);
  useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const n=Number((e.target as HTMLElement).dataset.index);setActive(n)}}),{threshold:.55});document.querySelectorAll('.station').forEach(el=>observer.observe(el));return()=>observer.disconnect()},[]);
  const results=useMemo(()=>stations.filter(s=>(s.title+' '+s.details.join(' ')).toLowerCase().includes(query.toLowerCase())),[query]);
  const exportWork=()=>{const blob=new Blob([JSON.stringify({exportiert:new Date().toISOString(),...state},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='mein-roter-faden.json';a.click();URL.revokeObjectURL(a.href)};
  const reset=()=>{if(window.confirm('Alle lokalen Notizen und Häkchen löschen?')){setState(initialState);localStorage.removeItem('roter-faden-workspace')}};

  return <main>
    <nav className="topbar" aria-label="Hauptnavigation">
      <a className="brand" href="#start" aria-label="Kantonsschule Ausserschwyz – Startseite"><Image src={`${assetBase}/ksa-logo.png`} alt="KSA – Kantonsschule Ausserschwyz, Gymnasium und Fachmittelschule" width={304} height={82} priority unoptimized/></a>
      <div className="progress-pill"><i style={{width:`${((active+1)/15)*100}%`}}/><span>{String(active+1).padStart(2,'0')} / 15</span></div>
      <div className="nav-actions"><button className="icon-button" onClick={()=>setUtility('search')} aria-label="Suchen">⌕</button><button className="icon-button" onClick={()=>setMenu(true)} aria-label="Stationen">☰</button><button className="lost-button" onClick={()=>setLost(true)} aria-label="Ich habe den Faden verloren" title="Faden verloren?">⌘</button></div>
    </nav>

    <section className="hero" id="start">
      <div className="eyebrow"><span>Freifach</span><i/>KSA</div>
      <h1>Von der Idee<br/>zur <em>fertigen Arbeit.</em></h1>
      <a className="start-button" href="#kick-off">Reise starten <span>↓</span></a>
      <div className="thread-scene" aria-hidden="true"><svg className="thread-svg" viewBox="0 0 1440 520" preserveAspectRatio="none"><path className="thread-shadow" d="M-30 372 C150 280 260 470 430 354 S690 154 820 280 C940 395 1028 460 1190 350 C1310 268 1390 292 1480 220"/><path className="thread" d="M-30 372 C150 280 260 470 430 354 S690 154 820 280 C940 395 1028 460 1190 350 C1310 268 1390 292 1480 220"/></svg><YarnBall/><span className="hint">SCROLLEN, UM DEN FADEN AUFZUNEHMEN</span></div>
    </section>

    <div className="journey">
      <aside className="journey-rail" aria-hidden="true"><i style={{height:`${((active+1)/15)*100}%`}}/><YarnBall small/></aside>
      {stations.map((station,index)=><section className={`station ${index===active?'active':''}`} id={station.id} data-index={index} key={station.id}>
        <header className="station-head"><span>{String(station.number).padStart(2,'0')}</span><i/><span aria-hidden="true">{station.icon}</span><span className="sr-only">{station.cue}</span></header>
        <div className="station-grid">
          <div className="station-copy"><span className="verb">{station.verb}</span><h2>{station.title}</h2><div className="visual-cue" aria-hidden="true"><i/><i/><i/></div><button className="more" onClick={()=>setDetail(station)} aria-label={`Mehr zu ${station.title}`}>＋</button></div>
          <MiniScene station={station} active={index===active}/>
          <div className="tool-wrap"><span className="tool-label" aria-hidden="true">↳</span><Tool station={station} state={state} setState={setState}/></div>
        </div>
        {station.id==='kick-off'&&<figure className="media-strip" id="film"><video controls preload="metadata" poster={`${assetBase}${media[0].poster}`} aria-label={media[0].title}><source src={`${assetBase}${media[0].src}`} type="video/mp4"/></video><figcaption><span>▶</span><strong>Roter Faden</strong><small>{media[0].author}</small></figcaption></figure>}
        <a className="next-station" href={`#${stations[(index+1)%stations.length].id}`} aria-label={`Weiter zu ${stations[(index+1)%stations.length].title}`}>↓</a>
      </section>)}
    </div>

    <footer><YarnBall small/><p aria-label="Der Faden führt zur nächsten Frage">?</p><button onClick={exportWork} aria-label="Arbeit exportieren" title="Exportieren">↓</button><button onClick={()=>setUtility('glossary')} aria-label="Glossar öffnen" title="Glossar">≡</button><button onClick={reset} aria-label="Lokale Eingaben zurücksetzen" title="Zurücksetzen">↺</button></footer>

    {menu&&<div className="overlay" role="dialog" aria-modal="true" aria-label="Stationen"><button className="close" onClick={()=>setMenu(false)}>×</button><div className="station-map">{stations.map(s=><a key={s.id} href={`#${s.id}`} onClick={()=>setMenu(false)}><span>{String(s.number).padStart(2,'0')}</span><i>{s.icon}</i><strong>{s.title}</strong></a>)}</div></div>}
    {detail&&<div className="overlay detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title"><button className="close" onClick={()=>setDetail(null)}>×</button><div><span className="panel-number">{String(detail.number).padStart(2,'0')}</span><h2 id="detail-title">{detail.title}</h2><div className="detail-keywords">{detail.details.map(x=><span key={x}>{x}</span>)}</div><div className="knot-card"><span>⌘</span><div><small>KNOTEN</small><strong>{detail.knot}</strong><p>{detail.rescue}</p></div></div><div className="prompt-card">{detail.questions.map(x=><p key={x}>→ {x}</p>)}</div></div></div>}
    {lost&&<div className="overlay lost-panel" role="dialog" aria-modal="true" aria-labelledby="lost-title"><button className="close" onClick={()=>setLost(false)}>×</button><div className="big-knot">⌘</div><h2 id="lost-title">Kurz entwirren.</h2>{['Wo stehe ich?','Was blockiert mich?','Kleinster nächster Schritt?','Wer kann helfen?','Was darf warten?'].map(q=><label key={q}>{q}<input value={state.notes[`lost-${q}`]||''} onChange={e=>setState(s=>({...s,notes:{...s.notes,[`lost-${q}`]:e.target.value}}))}/></label>)}<button className="resume" onClick={()=>setLost(false)}>Faden aufnehmen →</button></div>}
    {utility&&<div className="overlay utility-panel" role="dialog" aria-modal="true"><button className="close" onClick={()=>setUtility(null)}>×</button>{utility==='search'?<><h2>Finden</h2><input autoFocus className="search-input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Station oder Begriff"/><div className="search-results">{results.map(s=><a href={`#${s.id}`} onClick={()=>setUtility(null)} key={s.id}><span>{String(s.number).padStart(2,'0')}</span>{s.title}</a>)}</div></>:<><h2>Glossar</h2><dl>{glossary.map(([term,text])=><div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl></>}</div>}
  </main>;
}
