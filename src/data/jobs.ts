export type JobOpening = {
  id: string
  title: string
  level: 'Internship' | 'Experienced'
  experience: string
  summary: string
}

export const JOBS: JobOpening[] = [
  {
    id: 'bd-intern',
    title: 'Business Development Intern',
    level: 'Internship',
    experience: 'Internship · onsite',
    summary:
      'Learn outreach, lead follow-up, and client communication while supporting the Islamabad sales team.',
  },
  {
    id: 'fullstack-intern',
    title: 'Full Stack Intern',
    level: 'Internship',
    experience: 'Internship · onsite',
    summary:
      'Build features across the interface and the API on real client and internal products.',
  },
  {
    id: 'mobile-intern',
    title: 'Mobile App Developer Intern',
    level: 'Internship',
    experience: 'Internship · onsite',
    summary:
      'Help ship mobile screens, fix bugs, and learn production app workflows with the engineering team.',
  },
  {
    id: 'uiux-intern',
    title: 'UI/UX Intern',
    level: 'Internship',
    experience: 'Internship · onsite',
    summary:
      'Design flows, interfaces, and prototypes for websites, apps, and product dashboards.',
  },
  {
    id: 'ai-intern',
    title: 'AI Intern',
    level: 'Internship',
    experience: 'Internship · onsite',
    summary:
      'Work on chatbots, automation, and practical AI features with guidance from the product team.',
  },
  {
    id: 'business-developer',
    title: 'Business Developer',
    level: 'Experienced',
    experience: 'At least 2 years · onsite',
    summary:
      'Own pipeline conversations, proposals, and follow-up for software projects. At least two years of business development experience is required.',
  },
  {
    id: 'flutter-developer',
    title: 'Flutter Developer',
    level: 'Experienced',
    experience: 'Experienced · onsite',
    summary:
      'Build and maintain cross-platform mobile apps in Flutter for client products.',
  },
  {
    id: 'senior-uiux',
    title: 'Senior UI/UX Developer',
    level: 'Experienced',
    experience: 'Senior · onsite',
    summary:
      'Lead interface design and front-end implementation for websites, apps, and product systems.',
  },
]

export const CAREERS_EMAIL = 'handbsoftwaresolutions@gmail.com'
export const CAREERS_LOCATION = 'Onsite · D-12 Markaz, Islamabad'
