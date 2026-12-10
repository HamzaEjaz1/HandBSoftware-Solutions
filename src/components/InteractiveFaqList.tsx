import { ChevronDown } from 'lucide-react'
import './InteractiveFaqList.css'

export function InteractiveFaqList({
  faqs,
  title = 'Questions',
}: {
  faqs: { q: string; a: string }[]
  title?: string
}) {
  if (faqs.length === 0) return null

  return (
    <section className="interactive-faqs">
      <h2>{title}</h2>
      <div className="interactive-faq-list">
        {faqs.map((faq) => (
          <details key={faq.q} className="interactive-faq glass-panel">
            <summary>
              <span>{faq.q}</span>
              <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}