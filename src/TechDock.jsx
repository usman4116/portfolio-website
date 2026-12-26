import useHorizontalLoop, { scrollWithKeys } from './useHorizontalLoop.js'
import { FiArrowUpRight, FiPause, FiPlay } from 'react-icons/fi'
import { technologies } from './data/tools.js'

export function TechLogo({ tool, decorative = false }) {
  return <img src={'/tech/' + tool.icon + '.svg'} alt={decorative ? '' : tool.name} width="34" height="34" decoding="async" />
}

function LogoRow({ copy = false }) {
  return <ul className={'tech-row' + (copy ? ' tech-copy' : '')} aria-hidden={copy || undefined}>
    {technologies.map(tool => <li key={tool.icon} className={'tech-chip tech-' + tool.icon} title={copy ? undefined : tool.name}>
      <TechLogo tool={tool} decorative={copy} />
    </li>)}
  </ul>
}

export default function TechDock() {
  const { frame, paused, reduced, toggle } = useHorizontalLoop(.034)

  return <div id="skills" className={'tile tile-stack' + (reduced ? ' reduced-dock' : '')}>
    <div className="tech-viewport" ref={frame} tabIndex={0} role="region" aria-label="Technology logos" aria-describedby="tech-scroll-help" onKeyDown={scrollWithKeys}>
      <LogoRow /><LogoRow copy />
    </div>
    <p id="tech-scroll-help" className="sr-only">Swipe or use Left and Right arrow keys to browse the logos.</p>
    <div className="tech-controls">
      <a href="/stack/">Stack <FiArrowUpRight aria-hidden="true" /></a>
      {!reduced && <button type="button" onClick={toggle} aria-label={paused ? 'Play logo motion' : 'Pause logo motion'}>{paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}</button>}
    </div>
  </div>
}
