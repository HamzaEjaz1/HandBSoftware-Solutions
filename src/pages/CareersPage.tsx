import { Careers } from '../components/Careers'
import { Seo } from '../components/Seo'
import { JOBS, CAREERS_EMAIL, CAREERS_LOCATION } from '../data/jobs'
import { SITE, absoluteUrl } from '../data/site'

const title = 'Careers at H&B Software Solutions | Onsite D-12 Markaz Islamabad'
const description =
  'Hiring interns and experienced staff onsite at D-12 Markaz, Islamabad. Business development, full stack, mobile, UI/UX, AI, Flutter, and senior design roles. Send your resume to handbsoftwaresolutions@gmail.com.'

export function CareersPage() {
  return (
    <>
      <Seo
        title={title}
        description={description}
        path="/careers"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: title,
          itemListElement: JOBS.map((job, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'JobPosting',
              title: job.title,
              description: `${job.summary} ${CAREERS_LOCATION}. Send your resume to ${CAREERS_EMAIL}.`,
              datePosted: '2026-12-09',
              employmentType: job.level === 'Internship' ? 'INTERN' : 'FULL_TIME',
              hiringOrganization: { '@id': `${SITE.url}/#business` },
              jobLocation: {
                '@type': 'Place',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: SITE.address.street,
                  addressLocality: 'Islamabad',
                  addressCountry: 'PK',
                },
              },
              applicantLocationRequirements: {
                '@type': 'Country',
                name: 'Pakistan',
              },
              url: absoluteUrl('/careers'),
            },
          })),
        }}
      />
      <Careers variant="page" />
    </>
  )
}
