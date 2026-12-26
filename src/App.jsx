import { useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCircle, FiMail, FiMoon, FiSun, FiX } from 'react-icons/fi'
import Visual from './Visual.jsx'
import TechDock, { TechLogo } from './TechDock.jsx'
import ScrollReveals from './ScrollReveals.jsx'
import ReplayReveals from './ReplayReveals.jsx'
import PracticeMarquee from './PracticeMarquee.jsx'
import { RollText, SplitText } from './MotionText.jsx'
import { technologies } from './data/tools.js'
import { projects } from './data/projects.js'
import { email, name, pages, projectUrl, socials, trail } from './data/site.js'
import { visuals } from './data/visuals.js'
import { terminalDemo } from './data/terminal-demo.js'

const ordered = ['aethersync-ide', 'pm25-forecasts', 'pandas-analytica-cli', 'green-digital-pos']
const featured = ordered.map(slug => projects.find(project => project.slug === slug))
const gallery = [...featured, ...projects.filter(project => !ordered.includes(project.slug))]
const research = projectUrl('pm25-forecasts')
const requestTopics = ['Applied AI', 'Data & research', 'Full-stack software', 'Remote part-time role']
const scopes = ['One-off project', 'Ongoing work', 'Still exploring']

function ThemeSwitch({ defaultLight }) {
  const [light, setLight] = useState(defaultLight)
  useEffect(() => setLight(document.documentElement.dataset.theme === 'light'), [])
  function toggleTheme() {
    const next = !light
    setLight(next)
    document.documentElement.dataset.theme = next ? 'light' : 'dark'
    try { localStorage.setItem('usman-portfolio-theme', next ? 'light' : 'dark') } catch { /* Optional persistence. */ }
  }
  return <button className="theme-toggle" type="button" aria-label="Light mode" aria-pressed={light} onClick={toggleTheme}>
    <span className="theme-thumb">{light ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}</span>
  </button>
}

function Header({ page }) {
  const [time, setTime] = useState('')
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Karachi', hour: 'numeric', minute: '2-digit' })
    const update = () => setTime(formatter.format(new Date()))
    update()
    const id = setInterval(update, 20000)
    return () => clearInterval(id)
  }, [])
  return <header className="site-header">
    <a href={page.project ? '/projects/' : '/'} className="back-link">
      {page.key !== 'home' && <FiArrowLeft aria-hidden="true" />}
      <RollText>{page.project ? 'Back' : page.key === 'home' ? 'Usman Farhan' : 'Home'}</RollText>
    </a>
    <span className="header-role">BS Computer Science · UMT</span>
    <span className="local-time">Pakistan{time && ' · ' + time}</span>
    <ThemeSwitch defaultLight={page.key === 'portfolio' || page.key === 'project'} />
  </header>
}

function Breadcrumbs({ page }) {
  const links = trail(page)
  if (!links.length) return null
  return <nav className="breadcrumb" aria-label="Breadcrumb"><ol>{links.map(item => <li key={item.path}>
    {item === page ? <span aria-current="page">{item.label}</span> : <a href={item.path}>{item.label}</a>}
  </li>)}</ol></nav>
}

function Footer({ page }) {
  return <footer className="footer shell">
    <nav aria-label="Site pages" className="footer-nav">{pages.map(item => <a key={item.path} href={item.path} id={page.key === 'home' && item.key === 'research' ? 'research' : undefined} aria-current={item.path === page.path ? 'page' : undefined}><RollText>{item.label}</RollText></a>)}</nav>
    <p className="footer-name">{name}</p>
  </footer>
}

function Tile({ type, label, children, onFocus, onBlur, onPointerEnter, onPointerLeave }) {
  const id = { portfolio: 'projects', resume: 'experience' }[type] || type
  return <a id={id} className={'tile tile-' + type} href={type === 'portfolio' ? '/projects/' : '/' + type + '/'} {...{ onFocus, onBlur, onPointerEnter, onPointerLeave }}>
    {children}
    <span className="tile-label"><RollText>{label}</RollText><FiArrowUpRight aria-hidden="true" /></span>
  </a>
}

function Home() {
  const [active, setActive] = useState('')
  const effects = (label) => ({
    onFocus: () => setActive(label),
    onBlur: () => setActive(''),
    onPointerEnter: (event) => { if (event.pointerType === 'mouse') setActive(label) },
    onPointerLeave: () => setActive(''),
  })
  return <main className="shell home" id="main" tabIndex="-1">
    <section className="headline-block" id="hero">
      <p className="home-status">Open to remote part-time work</p>
      <div className="hero-lettering">
        <h1 className={'home-name' + (active ? ' is-shifted' : '')} aria-label={name}>
          <span className="sr-only">Muhammad </span><span className="hero-sharp"><span className="sr-only">Usman Farhan</span><SplitText text="Usman Farhan" /></span>
          <span className="hero-soft" aria-hidden="true">Usman Farhan</span>
        </h1>
        {active && <span className="hero-echo" aria-hidden="true" key={active}>
          <span className="hero-sharp"><SplitText text={active} /></span><span className="hero-soft">{active}</span>
        </span>}
      </div>
    </section>
    <nav className="tile-grid" aria-label="Explore the portfolio">
      <Tile type="about" label="About" {...effects('About')} />
      <Tile type="portfolio" label="Portfolio" {...effects('Portfolio')} />
      <Tile type="contact" label="Contact" {...effects('Contact')} />
      <div className="portrait-tile"><img src="/profile.jpg" width="819" height="1024" fetchPriority="high" alt={name} /></div>
      <TechDock />
      <Tile type="resume" label="Résumé" {...effects('Résumé')} />
    </nav>
  </main>
}

const biography = 'I’m Muhammad Usman Farhan, a computer science student at UMT. I work across applied AI, data science, and software. I like taking a question that sounds straightforward and seeing what changes when I test it against real data. That’s what drew me to our PM2.5 research in Punjab. I bring the same curiosity to interfaces and tools, whether I’m making a data check easier to repeat or working out how to show a complicated workflow clearly.'

function Bio() {
  const paragraph = useRef(null)
  useEffect(() => {
    const node = paragraph.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    function update() {
      frame = 0
      if (preference.matches) {
        node.style.removeProperty('--reading-glyph')
        return
      }
      const { top } = node.getBoundingClientRect()
      const height = window.innerHeight
      // In the desktop reference, about 19% of glyphs are bright at first;
      // the remaining reveal covers roughly 0.65 viewport heights of scroll.
      const progress = Math.max(0, Math.min(1, (height * .55 - top) / (height * .89)))
      node.style.setProperty('--reading-glyph', (progress * bioGlyphCount).toFixed(3))
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update) }
    update()
    document.fonts?.ready.then(schedule)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    preference.addEventListener('change', schedule)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      preference.removeEventListener('change', schedule)
    }
  }, [])

  return <p ref={paragraph} className="bio-reveal">
    <span className="sr-only">{biography}</span>
    <span aria-hidden="true">{bioWords.map(({ word, offset }, index) =>
      <span className="bio-token" key={offset}>{[...word].map((character, step) =>
        <span className="bio-glyph" key={step} style={{ '--glyph': offset + step }}>{character}</span>
      )}{index + 1 < bioWords.length && ' '}</span>
    )}</span>
  </p>
}

const bioWords = biography.split(' ').map((word, index, words) => ({
  word, offset: words.slice(0, index).join('').length,
}))
const bioGlyphCount = biography.replaceAll(' ', '').length

const highlights = [
  ['pm25-forecasts', 'The same forecasts agreed with modeled estimates 71.1% of the time, and with ground monitors 38.6%. The difference came from changing the benchmark.'],
  ['pandas-analytica-cli', 'I put the first checks I run on a dataset into a terminal menu, so I can inspect missing values and summary statistics before writing an analysis.'],
  ['aethersync-ide', 'The public product site shows how a developer can review proposed edits across files in one workspace.'],
  ['green-digital-pos', 'Our ongoing university project explores how checkout records could support forecasting and basket analysis.'],
  ['umt-student-portal', 'I built a responsive dashboard concept around the things students need to find first: courses, attendance, and assignments.'],
]

function About({ page }) {
  return <main id="main" tabIndex="-1" className="shell interior about-page">
    <Breadcrumbs page={page} /><h1 className="display"><span className="sr-only">About</span><SplitText text="About" /></h1>
    <section className="about-intro" aria-label="Introduction"><Bio /></section>
    <figure className="about-portrait"><img src="/profile.jpg" alt={name} width="819" height="1024" loading="lazy" decoding="async" /><figcaption>Muhammad Usman Farhan</figcaption></figure>
    <section className="field-notes" aria-labelledby="notes-heading">
      <h2 className="sr-only" id="notes-heading">Notes from my projects</h2>
      {highlights.map(([slug, note]) => {
        const project = projects.find(entry => entry.slug === slug)
        return <article key={slug}><span aria-hidden="true">↗</span><p>{note}</p><a className="note-link" href={projectUrl(slug)}><RollText>{project.title}</RollText></a><small>{project.category}</small></article>
      })}
    </section>
    <section className="role-list" aria-labelledby="roles-heading">
      <h2 className="sr-only" id="roles-heading">Education and project milestones</h2>
      <details open><summary><span>2024 – Present</span><strong>BS Computer Science <small>University of Management and Technology</small></strong><span>CGPA 3.79/4.0</span></summary><p>My studies give me a foundation in statistics, data structures, and software development. The projects here show how I put that into practice.</p></details>
      <details><summary><span>In progress</span><strong>Green Digital POS <small>University project</small></strong><span>Retail analytics</span></summary><p>I’m working with my team on a checkout workflow and exploring how we could analyze sales and product combinations. <a href={projectUrl('green-digital-pos')}>View the case study</a>.</p></details>
      <details><summary><span>Unpublished</span><strong>Punjab PM2.5 forecasts <small>Co-authored research</small></strong><span>Ground-monitor validation</span></summary><p>We compared identical predictions against modeled estimates and ground readings over matched city-days. <a href={research}>Read the research</a>.</p></details>
    </section>
    <PracticeMarquee />
  </main>
}

function Portfolio({ page }) {
  const buckets = ['All', ...new Set(gallery.map(project => project.category))]
  const [category, setCategory] = useState('All')
  const visible = category === 'All' ? gallery : gallery.filter(project => project.category === category)
  return <main id="main" tabIndex="-1" className="shell interior gallery-page">
    <Breadcrumbs page={page} />
    <div className="gallery-intro">
      <h1 className="page-heading"><span className="sr-only">A selection of my work across research, data, and software.</span><SplitText text="A selection of my work across research, data, and software." by="word" /></h1>
      <label className="gallery-filter"><span>Filter</span><select value={category} onChange={event => setCategory(event.target.value)}>{buckets.map(bucket => <option key={bucket}>{bucket}</option>)}</select></label>
    </div>
    <p className="sr-only" role="status">{visible.length} projects shown</p>
    <section className="project-grid" aria-label="Project gallery">
      {visible.map((project, index) => <article className={category === 'All' && index % 5 === 2 ? 'project-card wide-card' : 'project-card'} key={project.slug}>
        <a className="project-card-main" href={projectUrl(project.slug)} aria-label={project.title}>
          <Visual project={project} />
          <div className="project-caption"><h2><RollText>{project.title}</RollText></h2><p>{project.category}</p></div>
        </a>
      </article>)}
    </section>
  </main>
}

function Project({ page }) {
  const p = page.project
  const index = gallery.findIndex(project => project.slug === p.slug)
  const next = gallery[index + 1]
  const previous = gallery[index - 1]
  const dialog = useRef(null)
  const opener = useRef(null)
  function imageDialog() { dialog.current.showModal() }
  function closeImage() { dialog.current.close() }
  return <main id="main" tabIndex="-1" className="shell interior project-page">
    <Breadcrumbs page={page} />
    <h1 className="page-heading detail-title"><span className="sr-only">{p.title}</span><SplitText text={p.title} /></h1>
    <p className="detail-meta route-cue">{p.category} <FiCircle aria-hidden="true" /> {p.status}</p>
    <div className="project-hero route-media">
      <Visual project={p} detail />
      {visuals[p.slug].kind === 'image' && <>
        <button className="zoom-button" type="button" ref={opener} onClick={imageDialog}>Enlarge screenshot</button>
        <dialog className="image-dialog" ref={dialog} aria-label={p.title + ' screenshot'} onClose={() => opener.current.focus()} onClick={event => { if (event.target === event.currentTarget) closeImage() }}>
          <button type="button" onClick={closeImage} aria-label="Close screenshot" autoFocus><FiX aria-hidden="true" /></button>
          <img src={visuals[p.slug].src} alt={visuals[p.slug].alt} loading="lazy" />
        </dialog>
      </>}
    </div>
    <div className="detail-grid">
      <aside aria-label="Project information"><p className="eyebrow">Technologies</p><ul className="tag-list">{p.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
        <div className="detail-links">
          {p.live && <a href={p.live}>{p.slug === 'aethersync-ide' ? 'Live product' : 'Live demo'} <FiArrowUpRight aria-hidden="true" /></a>}
          {p.repo && <a href={p.repo}>GitHub repository <FiArrowUpRight aria-hidden="true" /></a>}
          {p.resource && p.slug !== 'aethersync-ide' && <a href={p.resource.url}>{p.resource.label} <FiArrowUpRight aria-hidden="true" /></a>}
        </div>
      </aside>
      <div className="detail-copy">
        <p className="case-lead">{p.summary}</p>
        {[['Problem', p.question], ['Approach', p.approach], ['Contribution', p.contribution], ['Outcome and status', p.outcome]].map(([label, text]) => <section key={label}><h2>{label}</h2><p>{text}</p></section>)}
        {p.slug === 'pandas-analytica-cli' && <details><summary>Read the full terminal transcript</summary><pre><code>{terminalDemo.full}</code></pre></details>}
      </div>
    </div>
    <nav className="project-next" aria-label="More projects">{previous ? <a href={projectUrl(previous.slug)}><span><FiArrowLeft aria-hidden="true" /> Previous</span><strong><RollText>{previous.title}</RollText></strong></a> : <a href="/projects/"><span><FiArrowLeft aria-hidden="true" /> Portfolio</span><strong>All projects</strong></a>}{next && <a href={projectUrl(next.slug)}><span>Next <FiArrowRight aria-hidden="true" /></span><strong><RollText>{next.title}</RollText></strong></a>}</nav>
  </main>
}

function Contact({ page }) {
  const [prepared, setPrepared] = useState(false)
  function openDraft(event) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const sender = values.get('name').trim()
    const message = values.get('message').trim()
    const topics = values.getAll('topic')
    const scope = values.get('scope')
    const lines = [message, '', 'From: ' + sender, 'Reply to: ' + values.get('email').trim()]
    if (topics.length) lines.push('Topics: ' + topics.join(', '))
    if (scope) lines.push('Scope: ' + scope)
    setPrepared(true)
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('Portfolio enquiry from ' + sender) + '&body=' + encodeURIComponent(lines.join('\n'))
  }
  return <main id="main" tabIndex="-1" className="shell interior">
    <Breadcrumbs page={page} />
    <h1 className="page-heading"><span className="sr-only">Let’s talk about what you want to build.</span><SplitText text="Let’s talk about what you want to build." by="word" /></h1>
    <div className="contact-grid">
      <div className="contact-options"><p className="eyebrow">Email</p><a href={'mailto:' + email}>{email}</a><p className="eyebrow">LinkedIn</p><a href={socials[1].href}>Usman Farhan <FiArrowUpRight aria-hidden="true" /></a><p className="contact-availability">Open to remote part-time opportunities.</p></div>
      <form className="contact-form" action={'mailto:' + email} method="post" encType="text/plain" onSubmit={openDraft}>
        <label>Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
        <div className="choice-grid">
          <fieldset><legend>What are you working on?</legend>{requestTopics.map(topic => <label key={topic}><input type="checkbox" name="topic" value={topic} />{topic}</label>)}</fieldset>
          <fieldset><legend>Scope</legend>{scopes.map(scope => <label key={scope}><input type="radio" name="scope" value={scope} />{scope}</label>)}</fieldset>
        </div>
        <label>Share more details<textarea name="message" rows={5} maxLength={1600} required /></label>
        <div className="form-send"><button type="submit"><FiMail aria-hidden="true" /> Open email draft</button><p>This opens a draft in your email app.</p></div>
        {prepared && <p role="status">If your email app didn’t open, send your message to {email}.</p>}
      </form>
    </div>
  </main>
}

function Stack({ page }) {
  return <main id="main" tabIndex="-1" className="shell interior">
    <Breadcrumbs page={page} /><h1 className="display">Stack</h1><p className="intro-copy">Tools from my projects and coursework, plus platforms I’m exploring.</p>
    <div className="stack-grid">{technologies.map(tool => <article key={tool.icon} className={'stack-item tech-' + tool.icon}>
      <span className="tech-chip"><TechLogo tool={tool} decorative /></span>
      <div><h2>{tool.name}</h2><p>{tool.note}</p></div>
      {tool.project && <a href={projectUrl(tool.project)} aria-label={'See ' + tool.name + ' in a project'}><FiArrowUpRight aria-hidden="true" /></a>}
    </article>)}</div>
  </main>
}

function Resume({ page }) {
  return <main id="main" tabIndex="-1" className="shell interior resume-page">
    <Breadcrumbs page={page} /><h1 className="display">{page.key === 'experience' ? 'Experience' : 'Résumé'}</h1>
    <div className="resume-intro"><div><h2>{name}</h2><p>BS Computer Science student · Applied AI and software</p></div><button className="print-button" onClick={() => window.print()}>Print or save PDF</button></div>
    <div className="resume-grid">
      <section><h2>Education</h2><p><strong>BS Computer Science</strong><br />University of Management and Technology<br />2024–Present · CGPA 3.79/4.0</p></section>
      <section><h2>Technical skills</h2><p>Python, Pandas, SQL, statistics, C++, data structures, React, TypeScript, Node.js, and Git.</p><a href="/stack/">See tools and examples <FiArrowRight aria-hidden="true" /></a></section>
      <section><h2>Research</h2><p>Co-author of an unpublished study comparing PM2.5 forecasts with modeled estimates and ground-monitor measurements in Punjab.</p><a href={research}>Evaluating PM2.5 Forecasts <FiArrowRight aria-hidden="true" /></a></section>
      <section><h2>Selected work</h2><ul>{featured.filter(p => p.slug !== 'pm25-forecasts').map(p => <li key={p.slug}><a href={projectUrl(p.slug)}>{p.title}</a></li>)}</ul></section>
    </div>
    <div className="resume-contact"><a href={'mailto:' + email}>{email}</a><span>Open to remote part-time opportunities</span></div>
  </main>
}

function Research({ page }) {
  const project = projects.find(entry => entry.slug === 'pm25-forecasts')
  return <main id="main" tabIndex="-1" className="shell interior">
    <Breadcrumbs page={page} /><h1 className="display">Research</h1>
    <div className="detail-grid research-overview"><Visual project={project} detail /><div className="detail-copy"><h2>{project.title}</h2><p>{project.summary}</p><p>{project.outcome}</p><div className="actions"><a href={research}>Read the case study</a><a href={project.resource.url}>Read the manuscript</a></div></div></div>
  </main>
}

const views = { about: About, portfolio: Portfolio, project: Project, contact: Contact, stack: Stack, resume: Resume, experience: Resume, research: Research, home: Home }

export default function App({ page }) {
  const View = views[page.key]
  return <div className={'site-frame frame-' + page.key}><a className="skip-link" href="#main">Skip to content</a><Header page={page} /><View page={page} /><Footer page={page} /><ScrollReveals /><ReplayReveals /></div>
}
