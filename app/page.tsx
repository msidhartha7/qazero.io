import Nav              from '@/components/Nav'
import Hero             from '@/components/Hero'
import PainSection      from '@/components/PainSection'
import HowItWorks       from '@/components/HowItWorks'
import PersonaShowcase  from '@/components/PersonaShowcase'
import BugReport        from '@/components/BugReport'
import ComparisonTable  from '@/components/ComparisonTable'
import Features         from '@/components/Features'
import Frameworks       from '@/components/Frameworks'
import FinalCta         from '@/components/FinalCta'
import Faq              from '@/components/Faq'
import Footer           from '@/components/Footer'

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <PainSection />
        <HowItWorks />
        <PersonaShowcase />
        <BugReport />
        <ComparisonTable />
        <Features />
        <Frameworks />
        <FinalCta />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
