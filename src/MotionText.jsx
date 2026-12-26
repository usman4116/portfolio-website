import { Fragment } from 'react'

export function RollText({ children }) {
  return <span className="roll-label">
    <span className="roll-rest">{children}</span>
    <span className="roll-over" aria-hidden="true">{children}</span>
  </span>
}

export function SplitText({ text, by = 'character' }) {
  const words = text.split(' ')
  return <span className={'split-text split-' + by} aria-hidden="true">
    {words.map((word, index) => {
      const offset = words.slice(0, index).join('').length
      return <Fragment key={index}>
        {index > 0 && ' '}
        {by === 'word'
          ? <span className="split-unit" style={{ '--unit': index }}>{word}</span>
          : <span className="split-word">{[...word].map((character, position) =>
            <span className="split-unit" key={position} style={{ '--unit': Math.min(27, offset + position) }}>{character}</span>
          )}</span>}
      </Fragment>
    })}
  </span>
}
