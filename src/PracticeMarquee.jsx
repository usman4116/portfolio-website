import { FiArrowUpRight, FiPause, FiPlay } from 'react-icons/fi'
import useHorizontalLoop, { scrollWithKeys } from './useHorizontalLoop.js'

function PracticeText() {
  return <>Applied AI <span>·</span> Data science <span>·</span> Full-stack software <FiArrowUpRight aria-hidden="true" /></>
}

export default function PracticeMarquee() {
  const { frame, paused, reduced, toggle } = useHorizontalLoop(.051)

  return <div className="practice-strip">
    <div className={'practice-marquee' + (reduced ? ' reduced-marquee' : '')}>
      <div className="practice-viewport" ref={frame} role="region" tabIndex={0} aria-label="Skills marquee" aria-describedby="practice-scroll-help" onKeyDown={scrollWithKeys}>
        <a className="practice-run" href="/stack/" aria-label="Explore Applied AI, Data science, and Full-stack software">
          <PracticeText />
        </a>
        <a className="practice-run practice-copy" href="/stack/" aria-hidden="true" tabIndex={-1}>
          <PracticeText />
        </a>
      </div>
      <div className="practice-controls">
        <p className="sr-only" id="practice-scroll-help">Swipe or use the left and right arrow keys to scroll.</p>
        {!reduced && <button type="button" aria-label={paused ? 'Play skills marquee' : 'Pause skills marquee'} onClick={toggle}>
          {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
        </button>}
      </div>
    </div>
  </div>
}
