import { useCallback, useId, useMemo, useState } from 'react'
import { ChevronDown, Clock, Globe2 } from 'lucide-react'
import {
  isTimezoneHeading,
  sectionSlug,
  splitParagraphs,
  splitSentences,
} from '../lib/textBlocks'
import './InteractiveSections.css'

export type ContentSection = {
  heading: string
  body: string
}

function TimezonePanel({ paragraphs }: { paragraphs: string[] }) {
  const text = paragraphs.join(' ')
  const gmtMatch = text.match(/(\d{1,2}:\d{2}\s*(?:am|pm)?)\s*in\s*London/i)
  const pstMatch = text.match(/(\d{1,2}:\d{2}\s*(?:am|pm)?)\s*at\s*D-12/i)
  const offsetMatch = text.match(/(\d+)\s*hours?\s*ahead of\s*GMT/i)

  return (
    <div className="timezone-panel glass-panel" aria-label="Time-zone overlap summary">
      <div className="timezone-panel-head">
        <Clock size={18} aria-hidden="true" />
        <span>Overlap at a glance</span>
      </div>
      <div className="timezone-row">
        <div className="timezone-col">
          <strong>Your market</strong>
          <span>Late morning – mid-afternoon local time for calls and reviews</span>
        </div>
        <div className="timezone-col">
          <strong>Islamabad (D-12)</strong>
          <span>Afternoon – early evening when we are at Swiss Center</span>
        </div>
      </div>
      <div className="timezone-facts mono">
        {offsetMatch && <span>{offsetMatch[0]}</span>}
        {gmtMatch && pstMatch && (
          <span>
            Example: {gmtMatch[1]} London ≈ {pstMatch[1]} Markaz
          </span>
        )}
        <span>Async written updates cover the hours in between</span>
      </div>
    </div>
  )
}

export function LeadHighlights({ lead }: { lead: string }) {
  const sentences = useMemo(() => splitSentences(lead), [lead])
  if (sentences.length <= 1) {
    return <p className="section-lead interactive-lead">{lead}</p>
  }

  return (
    <div className="lead-highlights" role="list" aria-label="Key points">
      {sentences.map((sentence) => (
        <p key={sentence} className="lead-highlight glass-panel" role="listitem">
          <Globe2 size={16} aria-hidden="true" />
          <span>{sentence}</span>
        </p>
      ))}
    </div>
  )
}

type Props = {
  sections: ContentSection[]
  defaultOpenCount?: number
}

export function InteractiveSections({ sections, defaultOpenCount = 1 }: Props) {
  const baseId = useId()
  const sectionIds = useMemo(
    () => sections.map((s, i) => `${baseId}-${sectionSlug(s.heading, i)}`),
    [baseId, sections],
  )

  const [open, setOpen] = useState<Set<number>>(() => {
    const initial = new Set<number>()
    for (let i = 0; i < Math.min(defaultOpenCount, sections.length); i++) initial.add(i)
    return initial
  })

  const toggle = useCallback((index: number) => {
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }, [])

  const scrollTo = useCallback(
    (index: number) => {
      document.getElementById(sectionIds[index])?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setOpen((prev) => new Set(prev).add(index))
    },
    [sectionIds],
  )

  if (sections.length === 0) return null

  return (
    <div className="interactive-sections">
      <nav className="interactive-section-nav" aria-label="On this page">
        {sections.map((section, index) => (
          <button
            key={sectionIds[index]}
            type="button"
            className={`interactive-section-pill${open.has(index) ? ' is-active' : ''}`}
            onClick={() => scrollTo(index)}
          >
            {section.heading}
          </button>
        ))}
      </nav>

      <div className="interactive-section-list">
        {sections.map((section, index) => {
          const paragraphs = splitParagraphs(section.body)
          const expanded = open.has(index)
          const panelId = `${sectionIds[index]}-panel`

          return (
            <article
              key={sectionIds[index]}
              id={sectionIds[index]}
              className={`interactive-section glass-panel${expanded ? ' is-open' : ''}`}
            >
              <button
                type="button"
                className="interactive-section-head"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(index)}
              >
                <span className="interactive-section-index mono">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="interactive-section-title">{section.heading}</h2>
                <ChevronDown size={20} className="interactive-section-chevron" aria-hidden="true" />
              </button>

              <div id={panelId} className="interactive-section-body" hidden={!expanded}>
                <div className="interactive-paragraphs">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)} className="interactive-paragraph">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {isTimezoneHeading(section.heading) && (
                  <TimezonePanel paragraphs={paragraphs} />
                )}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}