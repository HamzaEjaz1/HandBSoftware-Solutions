import { useState, type FormEvent } from 'react'
import { SITE } from '../data/site'

const PROJECT_TYPES = ['Mobile app', 'Website', 'AI product', 'E-commerce store', 'Not sure yet']
const BUDGETS = ['Under $5,000', '$5,000 – $15,000', '$15,000 – $50,000', '$50,000+', 'Not sure yet']

export function CaseStudyForm({ projectHint }: { projectHint: string }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0])
  const [budget, setBudget] = useState(BUDGETS[4])

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    const message = [
      'Hello H&B Software Solutions,',
      '',
      `I read the ${projectHint} case study and want to talk.`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Project type: ${projectType}`,
      `Budget: ${budget}`,
    ].join('\n')
    window.open(
      `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <form className="study-form" id="study-quote" onSubmit={onSubmit}>
      <h3>Book a free call</h3>
      <label>
        Name
        <input required name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        Email
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label>
        Project type
        <select name="projectType" value={projectType} onChange={(e) => setProjectType(e.target.value)}>
          {PROJECT_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
      <label>
        Budget
        <select name="budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
          {BUDGETS.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn btn-primary glow-btn">
        Book your free call
      </button>
    </form>
  )
}
