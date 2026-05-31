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

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'QA Zero',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'iOS, Android',
    description:
      'A swarm of AI power users — each with a name, habits, and the exact kind of behaviour that causes production crashes — that explores your React Native and Flutter app the way real people actually do and reports what breaks.',
    url: 'https://qazero.io',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/PreOrder',
    },
    publisher: {
      '@type': 'Organization',
      name: 'QA Zero',
      url: 'https://qazero.io',
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'hello@qazero.io',
        contactType: 'customer support',
      },
    },
    featureList: [
      'AI power user simulation',
      'Persona-based swarm testing',
      'Automatic bug report generation',
      'React Native testing',
      'Flutter testing',
      'CI/CD integration via GitHub Actions, Fastlane, Expo EAS Build, Bitrise',
      'No test code required',
      'GitHub Issues, Linear, and Slack integration',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'QA Zero',
    url: 'https://qazero.io',
    description:
      'Deploy a swarm of AI users with real personas that explore your React Native and Flutter app 24/7. No test code. Real bugs.',
  },
]

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
