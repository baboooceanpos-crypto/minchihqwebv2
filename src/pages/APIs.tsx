import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Briefcase,
  Check,
  Globe2,
  Hotel,
  LayoutGrid,
  LineChart,
  Network,
  Package,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import SolutionCrossLinks from '../components/SolutionCrossLinks';
import { ApiHeroIllustration } from '../components/Illustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const integrationCategories = [
  { icon: LayoutGrid, title: 'POS and restaurant management', body: 'Bring operational information from the systems your teams use every day.' },
  { icon: Wallet, title: 'Accounting and financial platforms', body: 'Connect financial records with the wider business information Minchi manages.' },
  { icon: Building2, title: 'Banking and payment systems', body: 'Create a clearer picture by connecting relevant payment and banking information.' },
  { icon: Hotel, title: 'Booking and hospitality platforms', body: 'Bring reservations, stays and service information into the business headquarters.' },
  { icon: Package, title: 'Inventory and stock management', body: 'Connect stock information with sales, purchasing and operational records.' },
  { icon: Users, title: 'HR and payroll applications', body: 'Make people and workforce information available alongside business operations.' },
  { icon: Briefcase, title: 'CRM and business management', body: 'Connect customer, relationship and management information across existing tools.' },
  { icon: Network, title: 'Third-party business applications', body: 'Explore connections to other systems that matter to the way your business operates.' },
];

const apiSteps = [
  { number: '01', icon: Network, title: 'Connect', body: 'Integrate external business systems with MinchiHQ through an agreed connection.' },
  { number: '02', icon: Globe2, title: 'Exchange', body: 'Allow supported systems to exchange the relevant business information they produce.' },
  { number: '03', icon: Building2, title: 'Consolidate', body: 'Bring information together within one central business headquarters.' },
  { number: '04', icon: Sparkles, title: 'Understand', body: "Use Minchi's processing and intelligence capabilities to understand the information." },
  { number: '05', icon: LineChart, title: 'Deliver', body: 'Turn connected information into meaningful insights and better business outcomes.' },
];

const ecosystemBenefits = [
  'One place for information from the systems your business already uses',
  'A clearer foundation for reporting, analysis and business decisions',
  'Connections shaped around your business requirements, not a generic setup',
  'A connected layer that supports Minchi Business, Apps, AI and Pro',
];

export default function APIs() {
  return (
    <>
      <Seo
        title="Minchi APIs | Connect Your Business Systems to MinchiHQ"
        description="Connect your existing business systems and applications to MinchiHQ with Minchi APIs. Bring business information together and support better business intelligence and outcomes."
        path="/api"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi APIs | Connect Your Business Systems to MinchiHQ',
            '/api',
            'Connect existing business systems and applications to MinchiHQ, bring business information together and support better business intelligence and outcomes.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Minchi APIs', path: '/api' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Minchi APIs"
        title={<>Connect Everything to Your Business Headquarters.</>}
        subtitle="Bring your business systems, applications and platforms together with Minchi APIs. Connect your existing technology to MinchiHQ and bring business information into one central place."
        cta={{ label: 'Discuss API Integration', to: '/contact' }}
        secondaryCta={{ label: 'Explore MinchiHQ', to: '/' }}
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <ApiHeroIllustration className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      <section className="relative bg-navy-50/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Connect your business</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 lg:text-5xl">
                Your information should not live in separate places.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg leading-relaxed text-navy-500">
                Businesses often rely on multiple independent systems for daily operations. Their information is scattered across applications, platforms and service providers, making it difficult to see the full picture. Minchi APIs help connect those systems with MinchiHQ, bringing business information together so it can be organised and put to work.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {[
              { number: '01', title: 'Many systems', body: 'Your teams use the tools that fit each part of the business.' },
              { number: '02', title: 'One headquarters', body: 'Relevant information comes together inside MinchiHQ.' },
              { number: '03', title: 'Better outcomes', body: 'Connected information supports clearer decisions and action.' },
            ].map((item, index) => (
              <Reveal key={item.number} delay={(index + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-3xl border border-navy-100 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
                  <span className="font-display text-sm font-bold gradient-brand-text">{item.number}</span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-navy-800">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Connect your existing systems</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 lg:text-5xl">
                Bring the systems you already depend on.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-500">
                These are integration categories, not a list of guaranteed supported platforms. We start with the systems that matter to your business and shape the connection around the information you need to bring together.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {integrationCategories.map((category, index) => (
              <Reveal key={category.title} delay={((index % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="group h-full rounded-3xl border border-navy-100 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-navy-200 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <category.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-navy-800">{category.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500">{category.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-navy-50/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">How Minchi APIs work</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 lg:text-5xl">
                From connected systems to meaningful outcomes.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-navy-100 bg-navy-100 sm:grid-cols-2 lg:grid-cols-5">
            {apiSteps.map((step, index) => (
              <Reveal key={step.number} delay={(index + 1) as 1 | 2 | 3 | 4 | 5}>
                <div className="h-full bg-white px-6 py-8">
                  <div className="flex items-center justify-between gap-4">
                    <step.icon className="h-5 w-5 text-brand-orange" />
                    <span className="font-display text-sm font-bold gradient-brand-text">{step.number}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-navy-800">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Built around your headquarters</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 lg:text-5xl">
                  Connectivity with a purpose.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg leading-relaxed text-navy-500">
                  Minchi APIs are not an isolated integration product. They are part of the connected Minchi ecosystem, supporting the central purpose of MinchiHQ: bringing business information together, managing it carefully and delivering meaningful business outcomes.
                </p>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="rounded-3xl bg-navy-800 p-8 lg:p-10">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-brand-orange" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-300">One connected ecosystem</span>
                </div>
                <ul className="mt-7 space-y-4">
                  {ecosystemBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-sm leading-relaxed text-navy-200">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full gradient-brand">
                        <Check className="h-3 w-3 text-white" />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-800 py-24 lg:py-32">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="font-display text-4xl font-bold tracking-tightest text-white lg:text-5xl">
              Bring Your Business Systems Together.
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-navy-200">
              Have existing business systems you want to connect to MinchiHQ? Talk to our team about your integration requirements.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <Link
              to="/contact"
              className="group mt-10 inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
            >
              Discuss API Integration
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      <SolutionCrossLinks />
    </>
  );
}
