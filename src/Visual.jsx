import { FiTerminal, FiExternalLink } from 'react-icons/fi'
import { visuals } from './data/visuals.js'
import { terminalDemo } from './data/terminal-demo.js'

function ResearchGraphic() {
  return <div className="paper graphic-panel">
    <div className="art-meta">Punjab air quality</div>
    <div className="art-title">One forecast.<br />Two benchmarks.</div>
    {[['Modeled estimates', 71.1], ['Ground monitors', 38.6]].map(([label, value]) => (
      <div className="bar" key={label}><div><span>{label}</span><strong>{value}%</strong></div><i style={{ width: value + '%' }} /></div>
    ))}
    <div className="art-meta">1,236 matched next-day forecasts</div>
  </div>
}

function Diagram({ project, art }) {
  return <div className="diagram graphic-panel">
    <div className="art-meta">{project.category}</div>
    <div className="art-title">{art.title}</div>
    <ol className="diagram-steps">{art.steps.map(step => <li key={step}>{step}</li>)}</ol>
    <div className="art-stack">{project.stack.slice(0, 3).join(' / ')}</div>
  </div>
}

export default function Visual({ project, detail = false }) {
  const art = visuals[project.slug]
  const format = ['green-digital-pos', 'umt-student-portal'].includes(project.slug)
    ? 'phone'
    : ['folio-notebook', 'pdf-toolkit', 'hostel-erp'].includes(project.slug)
      ? 'tablet'
      : art.kind === 'chart' ? 'paper' : 'desktop'
  const style = { '--art-light': art.colors[0], '--art-dark': art.colors[1] }
  return <figure className={'visual ' + (detail ? 'visual-large' : '')}>
    <div className={'art art-' + (art.kind || 'diagram') + ' set-' + format} style={style}>
      <div className={'device device-' + format}>
        {format !== 'paper' && <div className="device-chrome" aria-hidden="true"><i /><i /><i /></div>}
        {art.kind === 'image' && <div className="image-frame">
          <img src={art.src} alt={art.alt} loading={detail ? 'eager' : 'lazy'} decoding="async" />
        </div>}
        {art.kind === 'chart' && <ResearchGraphic />}
        {art.kind === 'terminal' && <div className="terminal graphic-panel">
          <div className="art-meta"><FiTerminal aria-hidden="true" /> PandasAnalyticaCLI</div>
          <pre><code>{terminalDemo.short}</code></pre>
        </div>}
        {!art.kind && <Diagram project={project} art={art} />}
      </div>
    </div>
    {detail && <figcaption>{art.note}{project.slug === 'aethersync-ide' && <a href="https://ide.theaethersync.com/preview" aria-label="Open AetherSync’s interactive workspace preview">Workspace preview <FiExternalLink aria-hidden="true" /></a>}</figcaption>}
  </figure>
}
