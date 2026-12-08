import React, { useEffect, useMemo, useState } from 'react';
import { projects, profile } from './data';

const filters = ['All', 'Short Form', 'Long Form', 'Cinematic', 'Trailer', 'Storytelling', 'Motion'];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const close = () => setOpen(false);
  return <header className={`header ${scrolled ? 'scrolled' : ''}`}>
    <a className="brand" href="#top" onClick={close}><span className="brand-mark">F.</span><span>{profile.name}</span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}><span/><span/></button>
    <nav className={open ? 'nav open' : 'nav'}>
      {[['Work','#work'],['Services','#services'],['About','#about'],['Process','#process']].map(([label,href]) => <a key={label} href={href} onClick={close}>{label}</a>)}
      <a className="nav-cta" href="#contact" onClick={close}>LET'S TALK <Arrow diagonal /></a>
    </nav>
  </header>;
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = e => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [project, onClose]);
  if (!project) return null;
  return <div className="modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="project-modal" role="dialog" aria-modal="true" aria-label={project.title}>
      <button className="modal-close" onClick={onClose} aria-label="Close project">×</button>
      <div className="modal-image" style={{backgroundImage:`url(${project.image})`}}>
        {project.video ? <video src={project.video} controls playsInline /> : <span className="demo-stamp">DEMO PLACEHOLDER — ADD PROJECT VIDEO</span>}
      </div>
      <div className="modal-copy">
        <p className="eyebrow">{project.category} / {project.format} / {project.year}</p>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <p><strong>EDITING APPROACH</strong><br/>{project.approach}</p>
      </div>
    </section>
  </div>;
}

function App() {
  const [active, setActive] = useState('All');
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name:'', email:'', type:'Short-form content', brief:'' });
  const [sent, setSent] = useState(false);
  const visibleProjects = useMemo(() => active === 'All' ? projects : projects.filter(p => p.category === active), [active]);

  const submit = e => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.type}\n\nBrief:\n${form.brief}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return <div id="top">
    <Header />
    <main>
      <section className="hero">
        <div className="hero-grain"/>
        <div className="hero-topline"><span>INDEPENDENT VIDEO EDITOR</span><span>AVAILABLE FOR SELECT PROJECTS <i className="status-dot"/></span></div>
        <div className="hero-content">
          <p className="eyebrow reveal">STORIES BUILT FRAME BY FRAME</p>
          <h1 className="hero-title">I MAKE<br/><em>IT</em> <span>MOVE.</span></h1>
          <div className="hero-bottom">
            <p>Turning raw footage into <strong>cinematic stories</strong>, engaging content and visual experiences that stay with you.</p>
            <div className="hero-actions"><a className="button button-light" href="#work">EXPLORE THE WORK <Arrow diagonal/></a><a className="text-link" href="#contact">START A PROJECT <Arrow/></a></div>
          </div>
        </div>
        <div className="hero-index"><span>01 / 04</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro section-pad">
        <p className="eyebrow">NOT JUST AN EDIT.</p>
        <div className="intro-copy"><h2>Every cut has a purpose.<br/><span>Every frame has a feeling.</span></h2><p>From the first-second hook to the final frame, I shape footage with rhythm, clarity and emotion. The goal isn't to add more. It's to make every moment matter.</p></div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-heading"><div><p className="eyebrow">01 — THE PORTFOLIO</p><h2>SELECTED<br/><span>WORK.</span></h2></div><p className="section-note">Different formats. Different stories.<br/>One creative point of view.</p></div>
        <div className="filters" role="group" aria-label="Filter projects">{filters.map(f => <button key={f} className={active===f?'filter active':'filter'} onClick={()=>setActive(f)}>{f}</button>)}</div>
        <div className="project-grid">
          {visibleProjects.map((p,i)=><button className={`project-card card-${i%3}`} key={p.id} onClick={()=>setSelected(p)} aria-label={`View ${p.title} project`}>
            <div className="project-thumb" style={{backgroundImage:`url(${p.image})`}}><span className="play-mark">↗</span><span className="demo-label">DEMO</span></div>
            <div className="project-meta"><div><p className="eyebrow">{p.category} / {p.format}</p><h3>{p.title}</h3></div><span className="duration">{p.duration}</span></div>
          </button>)}
        </div>
        <p className="placeholder-note">PROJECT VISUALS ARE DEMO PLACEHOLDERS. Replace them with the editor's original work before publishing.</p>
      </section>

      <section className="manifesto">
        <p className="eyebrow">THE EDITOR'S MINDSET</p>
        <h2>PACE IS A FEELING.<br/>SOUND IS A <em>STORY.</em><br/>DETAIL IS EVERYTHING.</h2>
        <span className="manifesto-mark">F / 24</span>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-heading"><div><p className="eyebrow">02 — WHAT I DO</p><h2>MADE FOR<br/><span>THE MOMENT.</span></h2></div><p className="section-note">The right edit for the right<br/>platform, audience and story.</p></div>
        <div className="service-list">
          {[
            ['01','Short-form editing','Reels, Shorts and vertical content built to earn attention.'],
            ['02','Long-form YouTube','Story-led edits with considered pacing and audience retention in mind.'],
            ['03','Cinematic edits','Film-inspired visuals, color, rhythm and sound design.'],
            ['04','Trailers & promos','High-impact edits that build anticipation and make a lasting impression.'],
            ['05','Storytelling','Narrative-driven sequences shaped around meaning and emotion.'],
            ['06','Informative content','Clear, engaging videos supported by graphics and visual structure.']
          ].map(([n,t,d])=><article className="service-row" key={n}><span className="service-num">{n}</span><h3>{t}</h3><p>{d}</p><span className="service-arrow">↗</span></article>)}
        </div>
      </section>

      <section className="about section-pad" id="about">
        <div className="about-image"><div className="portrait-placeholder"><span>YOUR<br/>PORTRAIT</span><small>IMAGE PLACEHOLDER</small></div><span className="image-caption">THE PERSON BEHIND THE TIMELINE</span></div>
        <div className="about-copy"><p className="eyebrow">03 — A LITTLE ABOUT ME</p><h2>BEHIND EVERY<br/>FRAME IS A <em>WHY.</em></h2><p>I'm a video editor and visual storyteller passionate about transforming ordinary footage into meaningful visual experiences.</p><p>From fast-paced social edits to cinematic long-form storytelling, I focus on timing, emotion, rhythm, sound and the small details that make a story connect.</p><a className="text-link" href="#contact">LET'S CREATE SOMETHING <Arrow diagonal/></a></div>
      </section>

      <section className="process section-pad" id="process">
        <div className="section-heading"><div><p className="eyebrow">04 — THE WORKFLOW</p><h2>FROM RAW<br/><span>TO REMARKABLE.</span></h2></div><p className="section-note">A considered process.<br/>A stronger final frame.</p></div>
        <div className="process-grid">
          {[
            ['01','Understand','The brief, audience, objective and creative direction.'],
            ['02','Structure','The story, footage and flow before the timeline gets busy.'],
            ['03','Edit','The cut, pacing and continuity that hold attention.'],
            ['04','Enhance','Motion, sound design, transitions and color.'],
            ['05','Deliver','Review, refine and export for the right platform.']
          ].map(([n,t,d])=><article className="process-step" key={n}><span>{n}</span><div className="step-line"/><h3>{t}</h3><p>{d}</p></article>)}
        </div>
      </section>

      <section className="skills-strip"><p className="eyebrow">CRAFT, NOT SHORTCUTS</p><div className="skills">{['STORYTELLING','PACING','SOUND DESIGN','COLOR GRADING','MOTION GRAPHICS','VISUAL RHYTHM','RETENTION','VISUAL EFFECTS'].map(s=><span key={s}>{s} <b>✳</b></span>)}</div></section>

      <section className="contact section-pad" id="contact">
        <div className="contact-head"><p className="eyebrow">05 — HAVE A STORY?</p><h2>LET'S MAKE<br/><em>IT MOVE.</em></h2><p>Have a project, a creative idea or footage that deserves a better story? Let's bring it to life.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <Arrow diagonal/></a></div>
        <form className="contact-form" onSubmit={submit}>
          <label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name"/></label>
          <label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label>
          <label>What are you creating?<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>Short-form content</option><option>Long-form YouTube</option><option>Cinematic edit</option><option>Trailer / promo</option><option>Storytelling video</option><option>Other</option></select></label>
          <label>Tell me about the project<textarea required rows="4" value={form.brief} onChange={e=>setForm({...form,brief:e.target.value})} placeholder="A little about your idea, timeline and goals..."/></label>
          <button className="button button-light submit" type="submit">SEND PROJECT ENQUIRY <Arrow diagonal/></button>
          <p className="form-hint">{sent ? 'Your email app should open with the enquiry prepared.' : 'This form opens your email app; configure a form backend before using it for direct submissions.'}</p>
        </form>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#top"><span className="brand-mark">F.</span><span>{profile.name}</span></a><p>MADE WITH INTENTION. FRAME BY FRAME.</p><a href="#top">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} {profile.name}. ALL RIGHTS RESERVED.</small></footer>
    <ProjectModal project={selected} onClose={()=>setSelected(null)}/>
  </div>;
}

export default App;