import { Link } from 'react-router-dom'
import type { MoneyGuide } from '../content/moneyGuides'
import { QuoteActions } from './QuoteActions'
import './PageGuide.css'

export function PageGuide({ guide }: { guide: MoneyGuide }) {
  return (
    <div className="page-guide">
      {guide.sections.map((section) => (
        <section key={section.heading} className="page-guide-block">
          <h2>{section.heading}</h2>
          {section.body.split('\n\n').map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </section>
      ))}

      <section className="page-guide-block">
        <h2>Selected work</h2>
        <ul className="page-guide-links">
          {guide.studies.map((study) => (
            <li key={study.to}>
              <Link to={study.to}>{study.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-guide-block">
        <h2>Related services</h2>
        <ul className="page-guide-links">
          {guide.related.map((item) => (
            <li key={item.to}>
              <Link to={item.to}>{item.label}</Link>
            </li>
          ))}
          <li>
            <Link to="/contact">Contact the Islamabad studio</Link>
          </li>
        </ul>
      </section>

      {guide.faqs.length > 0 && (
        <section className="page-guide-block">
          <h2>Questions</h2>
          {guide.faqs.map((faq) => (
            <details key={faq.q} className="glass-panel page-guide-faq">
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </section>
      )}

      <section className="page-guide-block">
        <h2>Get a free quote in 24 hours</h2>
        <p>
          Tell us the product, the users, and the deadline. We reply within 24 hours with
          the next step. No price list: the quote follows the scope.
        </p>
        <QuoteActions />
      </section>
    </div>
  )
}
