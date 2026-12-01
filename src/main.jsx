import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import World from "./World.jsx";
import { contact, rooms, works, disciplines, missions } from "./data.js";
import "./interface.css";

const pad = n => String(n).padStart(2,"0");
const currentRoom = () => {
  const key = location.hash.slice(1);
  return rooms.some(([id])=>id===key) ? key : "home";
};
const jump = id => { location.hash = id; };
const Tag = ({children}) => <div className="tag"><i/>{children}</div>;
const Link = ({to, children, secondary=false}) =>
  <a className={`command ${secondary?"ghost":""}`} href={"#"+to}>{children}<b aria-hidden="true">↗</b></a>;

function Home() {
  return <div className="title-room">
    <Tag>Independent developer / field record 01</Tag>
    <h1>IMESH<span>GAME DEVELOPER</span></h1>
    <p className="lead">I build worlds, systems, and experiences.</p>
    <p className="copy">Beginning my journey into game development with a background in IT, software, networking, and cybersecurity.</p>
    <div className="commands"><Link to="projects">Explore my work</Link><Link to="journey" secondary>My journey</Link></div>
    <div className="specimen"><i/>FIG. 01 — THE THRESHOLD</div>
  </div>;
}

function About() {
  return <div className="record-room">
    <div><Tag>Personnel file / IM</Tag><h1>Player<br/><em>profile.</em></h1>
      <p className="lead">From connected systems<br/>to playable worlds.</p></div>
    <dl className="record-list">
      {[
        ["01","Background","IT, software, networking, and cybersecurity. I’m interested in how individual parts work together to create a coherent system."],
        ["02","Current mission","Learn game development through small playable projects, then take on more ambitious designs."],
        ["03","Long-term objective","Become a professional game developer, publish games, and pursue advanced study in game development."]
      ].map(([n,t,d])=><div key={n}><dt><small>{n} /</small>{t}</dt><dd>{d}</dd></div>)}
    </dl>
  </div>;
}

function Projects({index, setIndex}) {
  const w=works[index], dialog=useRef(null);
  function cycle(step) {setIndex(i=>(i+step+works.length)%works.length);}
  return <div className="work-room">
    <Tag>Work selection / exhibit {pad(index+1)}</Tag>
    <div className="work-body" key={index}>
      <div className="overline">{w.type}</div><h1>{w.title}<em>.</em></h1>
      <p className="lead">{w.pitch}</p>
      <dl className="meta"><div><dt>Build status</dt><dd>{w.status}</dd></div>
        <div><dt>Toolkit</dt><dd>{w.tech}</dd></div></dl>
      <div className="commands"><button className="command" onClick={()=>dialog.current.showModal()}>View project <b>↗</b></button>
        {w.repo?<a className="command ghost" href={w.repo}>GitHub ↗</a>:<button disabled className="command ghost">GitHub · unpublished</button>}
      </div>
    </div>
    <div className="filmstrip" aria-label="Exhibit selector">
      <button className="step" aria-label="Previous project" onClick={()=>cycle(-1)}>←</button>
      {works.map((item,i)=><button key={item.title} aria-pressed={i===index}
        className="exhibit" onClick={()=>setIndex(i)}><small>EX / {pad(i+1)}</small>{item.title}</button>)}
      <button className="step" aria-label="Next project" onClick={()=>cycle(1)}>→</button>
    </div>
    <dialog ref={dialog} aria-labelledby="brief-title">
      <Tag>Exhibit {pad(index+1)} / design notes</Tag><h2 id="brief-title">{w.title}</h2>
      <p>{w.note}</p><div className="commands"><button className="command" onClick={()=>dialog.current.close()}>Close brief ×</button>
      {w.scene==="epic"&&<Link to="concept" secondary>Open dossier</Link>}</div>
    </dialog>
  </div>;
}

const coordinates = [[12,51],[35,19],[40,78],[62,42],[84,18],[86,74]];
const edges = [[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[2,5]];
function Skills() {
  const [s,select]=useState(1);
  return <div className="systems-room">
    <Tag>Systems map / select a node</Tag><h1>Skill <em>circuitry.</em></h1>
    <div className="circuit">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {edges.map(([a,b])=><line key={`${a}-${b}`} x1={coordinates[a][0]} y1={coordinates[a][1]}
          x2={coordinates[b][0]} y2={coordinates[b][1]} className={s===a||s===b?"energized":""}/>)}
      </svg>
      {disciplines.map(([name],i)=><button className="node" key={name}
        style={{left:coordinates[i][0]+"%",top:coordinates[i][1]+"%"}}
        aria-pressed={s===i} onClick={()=>select(i)}>
        <b>{pad(i+1)}</b><span>{name}</span></button>)}
    </div>
    <div className="readout" aria-live="polite"><small>NODE {pad(s+1)} / {disciplines[s][1]}</small>
      <p>{disciplines[s][2]}</p></div>
  </div>;
}

function Journey() {
  const [m,select]=useState(1);
  return <div className="campaign-room">
    <div className="route-intro"><Tag>Campaign / seven waypoints</Tag><h1>The<br/><em>ascent.</em></h1>
      <div key={m} className="mission-readout" aria-live="polite">
        <small>MISSION {pad(m+1)} / {missions[m][1]}</small>
        <h2>{missions[m][0]}</h2><p>{missions[m][2]}</p></div></div>
    <ol className="route">{missions.map(([title,status],i)=><li key={title}>
      <button aria-pressed={m===i} onClick={()=>select(i)}><i>{pad(i+1)}</i>
        <span><small>{status}</small>{title}</span></button></li>)}</ol>
  </div>;
}

const folios = [
  ["Story","Follow the life journey of King Dutugemunu, beginning in childhood and progressing through important historical events. Specific episodes and their interpretation remain subjects for research."],
  ["Pillars","Proposed design priorities: character-led storytelling, exploration rooted in place, and a clear distinction between supported history and creative interpretation."],
  ["World","Ancient Sri Lanka is the setting. The landscape on screen explores atmosphere and scale; it does not depict an authenticated place or building."],
  ["Characters","King Dutugemunu anchors the concept. Supporting characters, dialogue, and portrayals are not finalized."],
  ["Development","Concept / learning project. The next proposed step is a source-annotated story outline, followed by a small scene to test pacing before expanding the scope."]
];
function Concept() {
  const [f,select]=useState(0);
  return <div className="epic-room">
    <Tag>Narrative dossier / ancient Sri Lanka</Tag>
    <div className="epic-caption">ATMOSPHERE STUDY 01<br/>Imagined terrain</div>
    <div className="epic-title"><small>Story-driven historical action / adventure</small>
      <h1>Untitled<br/><em>Historical Epic.</em></h1></div>
    <div className="folio"><div className="folio-tabs">{folios.map(([t],i)=><button
      key={t} aria-pressed={i===f} onClick={()=>select(i)}>{t}</button>)}</div>
      <p key={f} aria-live="polite">{folios[f][1]}</p></div>
  </div>;
}

function Contact() {
  const [notice,setNotice]=useState("");
  function send(e) {
    e.preventDefault();
    const fields=new FormData(e.currentTarget);
    const subject=`Portfolio enquiry from ${fields.get("name")}`;
    const body=`${fields.get("message")}\n\n${fields.get("name")}\n${fields.get("email")}`;
    if(contact.email) {
      location.href=`mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setNotice("Email draft requested. Finish sending in your email app.");
    } else {
      const url=URL.createObjectURL(new Blob([`${subject}\n\n${body}`],{type:"text/plain;charset=utf-8"}));
      const a=document.createElement("a"); a.href=url; a.download="portfolio-enquiry.txt"; a.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      setNotice("Draft saved to your device. No message has been sent.");
    }
  }
  return <div className="contact-room"><div><Tag>Communications / outbound</Tag>
    <h1>Let’s build<br/><em>something.</em></h1>
    <p className="copy">Game development, internships, freelance projects, or postgraduate opportunities.</p>
    <div className="channels">{["email","github","linkedin"].map(k=><div key={k}>
      <small>{k}</small>{contact[k]?<a href={k==="email"?`mailto:${contact[k]}`:contact[k]}>Open channel ↗</a>:<span>Not published</span>}</div>)}</div></div>
    <form onSubmit={send}><div className="overline">Compose transmission</div>
      <label>01 / Your name<input name="name" autoComplete="name" required maxLength="100"/></label>
      <label>02 / Return email<input name="email" type="email" autoComplete="email" required maxLength="200"/></label>
      <label>03 / Message<textarea name="message" rows="3" required maxLength="2500"/></label>
      <button className="command" type="submit">{contact.email?"Send message":"Save message draft"} <b>↗</b></button>
      <p className="form-note" role="status">{notice||(contact.email?"Opens your email app for final review.":"Contact destinations are not configured. Drafts stay on your device.")}</p>
    </form></div>;
}

function App() {
  const [room,setRoom]=useState(currentRoom);
  const [project,setProject]=useState(0);
  const [menu,setMenu]=useState(false);
  const stage=useRef(null), panel=useRef(null), menuToggle=useRef(null);
  const pos=rooms.findIndex(([id])=>id===room);
  const scene=room==="concept"?"epic":room==="projects"?works[project].scene:room==="skills"?"chamber":"gate";

  useEffect(()=>{
    function change() {
      setRoom(currentRoom()); setMenu(false);
      window.scrollTo({top:0,behavior:"instant"});
      requestAnimationFrame(()=>panel.current?.focus({preventScroll:true}));
    }
    window.addEventListener("hashchange",change);
    return ()=>window.removeEventListener("hashchange",change);
  },[]);

  useEffect(()=>{
    document.title=`${rooms[pos][1]} — Imesh Rathnayake`;
    function keyboard(e) {
      if(e.key==="Escape"&&menu){setMenu(false);menuToggle.current?.focus();return;}
      if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||menu||
        document.querySelector("dialog[open]")||e.target.closest("input,textarea,select,[contenteditable=true]"))return;
      if(e.key==="["||e.key==="]"){
        e.preventDefault();jump(rooms[(pos+(e.key==="]"?1:-1)+rooms.length)%rooms.length][0]);
      }
    }
    window.addEventListener("keydown",keyboard);
    return ()=>window.removeEventListener("keydown",keyboard);
  },[pos,menu]);

  function pointer(e) {
    if(e.pointerType!=="mouse"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const el=stage.current,r=el.getBoundingClientRect();
    el.style.setProperty("--px",`${((e.clientX-r.left)/r.width-.5)*12}px`);
    el.style.setProperty("--py",`${((e.clientY-r.top)/r.height-.5)*8}px`);
  }

  return <div className="console">
    <a className="skip" href="#room-panel" onClick={e=>{e.preventDefault();panel.current.focus();}}>Skip navigation</a>
    <header className="topbar"><a className="brand" href="#home" aria-label="Imesh home">
      <svg viewBox="0 0 40 32" aria-hidden="true"><path d="M1 29 11 3h6L7 29zm12 0L23 3h5l-1 13 8-13h5L30 29h-6l2-13-8 13z"/></svg>
      Imesh Rathnayake</a>
      <div className="edition"><i/> WORLD SELECT <span>ED. 01</span></div>
      <button ref={menuToggle} className="menu-toggle" aria-controls="rooms" aria-expanded={menu}
        onClick={()=>setMenu(!menu)}>{menu?"Close ×":"Rooms ☰"}</button>
    </header>
    <nav className={`rail ${menu?"open":""}`} id="rooms" aria-label="Select portfolio room">
      <small>INDEX / 07</small>
      {rooms.map(([id,label],i)=><a key={id} href={"#"+id} aria-current={room===id?"page":undefined}
        onClick={()=>setMenu(false)}><b>{pad(i+1)}</b><span>{label}</span></a>)}
      <div className="rail-end">IM / PORTFOLIO</div>
    </nav>
    <main id="room-panel" ref={panel} tabIndex="-1" aria-label={rooms[pos][1]}>
      <div ref={stage} className={`stage ${room}`} onPointerMove={pointer} onPointerLeave={()=>{
        stage.current?.style.setProperty("--px","0px");stage.current?.style.setProperty("--py","0px");
      }}>
        <div className="scenery" key={scene}><World scene={scene}/></div>
        <div className="veil"/><div className="frame-mark" aria-hidden="true"/>
        <div key={room} className="room-content">
          {room==="home"?<Home/>:room==="about"?<About/>:room==="projects"?<Projects index={project} setIndex={setProject}/>
          :room==="skills"?<Skills/>:room==="journey"?<Journey/>:room==="concept"?<Concept/>:<Contact/>}
        </div>
      </div>
    </main>
    <footer><div className="locator"><b>{pad(pos+1)}</b><span>/ 07</span>
      <i style={{"--progress":`${(pos+1)/7*100}%`}}/>{rooms[pos][2]}</div>
      <div className="transport"><span className="keys">[ &nbsp; ] &nbsp; ROOM KEYS</span>
        <a aria-label="Previous room" href={"#"+rooms[(pos+6)%7][0]}>←</a>
        <a aria-label="Next room" href={"#"+rooms[(pos+1)%7][0]}>→</a></div></footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
