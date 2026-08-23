import {
  Bot,
  Code2,
  Layout,
  MessageSquare,
  MonitorSmartphone,
  RefreshCw,
  Smartphone,
  Users,
  ArrowRight,
} from 'lucide-react'
import type { MouseEvent } from 'react'
import { Reveal } from './Reveal'
import './Sections.css'

const services = [
  {
    icon: MonitorSmartphone,
    title: 'Web Development',
    text: 'Modern, responsive, secure, and high-performance websites designed to represent your brand and convert visitors into customers.',
  },
  {
    icon: Smartphone,
    title: 'App Development',
    text: 'Powerful mobile applications designed around your customers, teams, and business requirements.',
    href: '#app-dev',
  },
  {
    icon: Bot,
    title: 'AI Agents & Automation',
    text: 'Automate repetitive workflows, improve productivity, reduce operational costs, and create intelligent business processes.',
    href: '#ai',
  },
  {
    icon: MessageSquare,
    title: 'Chatbot Development',
    text: 'Intelligent conversational solutions for customer support, lead generation, FAQs, and business operations.',
    href: '#chatbot',
  },
  {
    icon: RefreshCw,
    title: 'Digital Transformation',
    text: 'Modernize business processes through technology, cloud solutions, system integration, and automation.',
    href: '#digital',
  },
  {
    icon: Layout,
    title: 'UI/UX Design',
    text: 'Simple, intuitive, and engaging digital experiences designed around users and business goals.',
    href: '#uiux',
  },
  {
    icon: Users,
    title: 'Staff Augmentation',
    text: 'Extend your technology team with skilled developers, designers, QA engineers, AI specialists, and technical professionals.',
    href: '#staff',
  },
  {
    icon: Code2,
    title: 'Remote Team Creation',
    text: 'Build a dedicated remote technology team tailored to your technology stack and project requirements.',
    href: '#remote',
  },
]

export function Services() {
  const onCardMove = (e: MouseEvent<HTMLElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    card.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section id="services" className="section section-soft">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Our Core Services</p>
          <h2 className="section-title">Technology solutions designed to help businesses build, automate, and scale.</h2>
        </Reveal>

        <div className="grid-4 services-grid">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal
                key={s.title}
                delay={i * 0.06}
                className="service-card card"
                onMouseMove={onCardMove}
              >
                <div className="service-icon">
                  <Icon size={22} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a href={s.href ?? '#contact'} className="learn-more">
                  Learn More <ArrowRight size={16} className="arrow" />
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
