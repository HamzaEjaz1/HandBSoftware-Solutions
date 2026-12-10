import type { MoneyGuide } from '../content/moneyGuides'
import { InteractiveFaqList } from './InteractiveFaqList'
import { InteractiveLinkGrid } from './InteractiveLinkGrid'
import { InteractiveSections } from './InteractiveSections'
import { QuoteActions } from './QuoteActions'
import './PageGuide.css'

export function PageGuide({ guide }: { guide: MoneyGuide }) {
  return (
    <div className="page-guide">
      <InteractiveSections sections={guide.sections} defaultOpenCount={2} />

      <InteractiveLinkGrid
        title="Selected work"
        links={guide.studies.map((study) => ({
          to: study.to,
          label: study.label,
          detail: 'Case study from the Islamabad studio.',
        }))}
      />

      <InteractiveLinkGrid
        title="Related services"
        links={[
          ...guide.related.map((item) => ({
            to: item.to,
            label: item.label,
            detail: 'Open the service page.',
          })),
          {
            to: '/contact',
            label: 'Contact the Islamabad studio',
            detail: 'Share your brief and get a reply within 24 hours.',
          },
        ]}
      />

      {guide.faqs.length > 0 && <InteractiveFaqList faqs={guide.faqs} />}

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
