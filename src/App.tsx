import { ThemeProvider } from './context/ThemeContext'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MotionField } from './components/MotionField'
import { GlobalPresence } from './components/GlobalPresence'
import { About } from './components/About'
import { Services } from './components/Services'
import {
  AppDevelopment,
  AIAutomation,
  ChatbotDemo,
  DigitalTransformation,
  UIUXShowcase,
  StaffAugmentation,
  RemoteTeam,
} from './components/Featured'
import { Construction } from './components/Construction'
import { WhyChoose } from './components/WhyChoose'
import { Industries } from './components/Industries'
import { Process } from './components/Process'
import { Stats } from './components/Stats'
import { CTA } from './components/CTA'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <ThemeProvider>
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <MotionField />
      <Header />
      <main>
        <Hero />
        <GlobalPresence />
        <About />
        <Services />
        <AppDevelopment />
        <AIAutomation />
        <ChatbotDemo />
        <DigitalTransformation />
        <UIUXShowcase />
        <StaffAugmentation />
        <RemoteTeam />
        <Construction />
        <WhyChoose />
        <Industries />
        <Process />
        <Stats />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  )
}
