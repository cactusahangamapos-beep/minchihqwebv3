import { Link } from 'react-router-dom';
import {
  ArrowRight, BarChart3, CalendarCheck2, Check, CircleDollarSign, Clock3,
  FileCheck2, FileText, FolderOpen, Gauge, Headphones, Layers3, Leaf,
  Network, Rocket, ShieldCheck, Sparkles, Store, Target, Users, WalletCards,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const photos = {
  hero: 'https://images.pexels.com/photos/8518880/pexels-photo-8518880.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  coast: 'https://images.pexels.com/photos/11887209/pexels-photo-11887209.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  cafe: 'https://images.pexels.com/photos/31039340/pexels-photo-31039340.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  business: 'https://images.pexels.com/photos/38974629/pexels-photo-38974629.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  beach: 'https://images.pexels.com/photos/38919156/pexels-photo-38919156.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

const sectionBenefits = [
  { icon: Leaf, title: 'More freedom', body: 'To focus on what matters most.' },
  { icon: Layers3, title: 'More control', body: 'To stay informed without being involved in everything.' },
  { icon: Sparkles, title: 'More peace of mind', body: 'To enjoy the results of your hard work.' },
];

const complexity = [
  { icon: Store, label: 'Multiple businesses & locations' },
  { icon: Layers3, label: 'Scattered records & documents' },
  { icon: Users, label: 'Teams, operations & accountability' },
  { icon: CalendarCheck2, label: 'Taxes, statutory & compliance' },
  { icon: BarChart3, label: 'Decisions without a complete view' },
];

const headquartersBenefits = [
  { icon: FileText, title: 'Bring it all together', body: 'Records, documents and business information in one place.' },
  { icon: Sparkles, title: 'See what matters', body: 'A clear view of your business performance and financial position.' },
  { icon: Rocket, title: 'Get answers, instantly', body: 'Ask Minchi about your business and get the information you need.' },
];

const recordTypes = [
  { icon: FileCheck2, title: 'Business records', body: 'Income, expenses and all key transactions.' },
  { icon: FolderOpen, title: 'Documents', body: 'Invoices, bills, contracts and supporting files.' },
  { icon: WalletCards, title: 'Accounts', body: 'Bank, card, cash, wallet and more in one view.' },
  { icon: Network, title: 'Business information', body: 'Organised, connected and ready for insights and decisions.' },
];

const insightBenefits = [
  { icon: CircleDollarSign, title: 'Financial clarity', body: 'Know your income, expenses and real business performance.' },
  { icon: ShieldCheck, title: 'Reliable records', body: 'Every number is supported by the right document.' },
  { icon: Users, title: 'Accountability', body: 'Keep teams, spending and operations in control.' },
  { icon: Target, title: 'Better decisions', body: 'See the full picture and act with confidence.' },
];

const businessTypes = [
  { icon: Store, title: 'F&B & Cafés', body: 'Restaurants, cafés, bars and beach clubs.' },
  { icon: Network, title: 'Stays', body: 'Hotels, villas, hostels and boutique stays.' },
  { icon: Users, title: 'Multi-business', body: 'Manage multiple businesses and locations, in one place.' },
  { icon: BarChart3, title: 'Growing businesses', body: 'Built to scale with your business, from today to what’s next.' },
];

const outcomes = [
  { icon: Clock3, title: 'More time', body: 'Focus on what matters most — family, travel and life.' },
  { icon: Leaf, title: 'More calm', body: 'Less day-to-day chaos and constant follow-ups.' },
  { icon: Gauge, title: 'More control', body: 'Stay in control, wherever you are, without being tied to the business.' },
  { icon: BarChart3, title: 'More possibilities', body: 'A stronger, more organised business ready for what’s next.' },
];

function SectionNumber({ number }: { number: string }) {
  return (
    <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-navy-400">
      <span>{number} / 10</span>
      <span className="h-1 w-12 rounded-full gradient-brand" />
    </div>
  );
}

function Eyebrow({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-navy-500">
      <span className="h-1 w-12 rounded-full gradient-brand" />
      {children}
    </span>
  );
}

function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />;
}

export default function Home() {
  return (
    <>
      <Seo
        title="MinchiHQ | Business. Refreshed."
        description="A more considered way to understand, manage and experience business ownership. MinchiHQ brings your records, documents, accounts and insights together so you have more time for life."
        path="/"
        structuredData={[
          ...baseSchemas(),
          webPageSchema('MinchiHQ | Business. Refreshed.', '/', 'A more considered way to understand, manage and experience business ownership.'),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      {/* 01 — The promise */}
      <section className="relative overflow-hidden bg-white pt-20 lg:pt-24">
        <div className="mx-auto grid min-h-[780px] max-w-[1600px] lg:grid-cols-[0.86fr_1.14fr]">
          <div className="relative z-10 flex flex-col justify-center px-6 py-20 sm:px-12 lg:px-16 xl:px-24">
            <Reveal>
              <div className="flex items-center gap-3">
                <img src="/Minchi_Logo.png" alt="" className="h-10 w-10 object-contain" aria-hidden="true" />
                <span className="font-display text-xl font-semibold tracking-tight text-navy-800">MinchiHQ</span>
                <span className="h-6 w-px bg-navy-200" />
                <span className="text-sm text-navy-500">A Keenfor Company</span>
              </div>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="mt-16 max-w-xl font-serif text-5xl leading-[0.98] tracking-[-0.055em] text-navy-800 sm:text-6xl lg:text-7xl xl:text-[5.6rem]">
                Your business.<br />
                Your life.<br />
                <strong className="font-display text-[0.88em] font-bold tracking-tightest">In balance.</strong>
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <span className="mt-10 block h-1.5 w-28 rounded-full gradient-brand" />
              <p className="mt-7 max-w-md text-lg leading-relaxed text-navy-500">
                A more considered way to understand, manage and experience business ownership.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-navy-700">
                  Explore MinchiHQ
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
                <Link to="/how-it-works" className="text-sm font-semibold text-navy-700 underline decoration-navy-200 underline-offset-4 transition-colors hover:text-brand-orange">
                  See how it works
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={2} className="min-h-[520px] lg:min-h-0">
            <div className="relative h-full min-h-[520px] overflow-hidden lg:rounded-bl-[7rem]">
              <Photo src={photos.hero} alt="A business owner taking a quiet coffee break" className="scale-105 transition-transform duration-[1400ms] hover:scale-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/35 via-transparent to-transparent" aria-hidden />
              <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between text-white sm:bottom-12 sm:left-12 sm:right-12">
                <span className="max-w-[14rem] text-sm font-medium leading-relaxed">Build the business. Keep the life.</span>
                <SectionNumber number="01" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02 — The perspective */}
      <section className="relative overflow-hidden bg-navy-50/50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <Reveal>
              <div className="relative h-[420px] overflow-hidden rounded-[2.5rem] sm:h-[540px]">
                <Photo src={photos.coast} alt="A calm tropical coastline at the end of the day" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/45 via-transparent to-transparent" aria-hidden />
                <div className="absolute bottom-7 left-7 right-7 flex justify-between text-white">
                  <span className="font-display text-sm font-semibold">The perspective</span>
                  <SectionNumber number="02" />
                </div>
              </div>
            </Reveal>
            <div>
              <Reveal><Eyebrow>The perspective</Eyebrow></Reveal>
              <Reveal delay={1}>
                <h2 className="mt-7 max-w-xl font-serif text-4xl leading-[1.04] tracking-[-0.045em] text-navy-800 sm:text-5xl lg:text-6xl">
                  Business ownership should give you freedom, not <strong className="font-display text-[0.86em] font-bold tracking-tightest">consume your life.</strong>
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-7 max-w-lg text-lg leading-relaxed text-navy-500">
                  You built your business to create opportunities, financial security and a life you love. It should give you the time, flexibility and peace of mind to enjoy what truly matters.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-10 grid gap-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {sectionBenefits.map((item) => (
                    <div key={item.title} className="border-t border-navy-200 pt-4">
                      <item.icon className="h-6 w-6 text-brand-orange" />
                      <h3 className="mt-4 font-display text-base font-bold text-navy-800">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-navy-500">{item.body}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — The reality */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <Reveal><Eyebrow>The reality</Eyebrow></Reveal>
              <Reveal delay={1}>
                <h2 className="mt-7 max-w-xl font-serif text-4xl leading-[1.04] tracking-[-0.045em] text-navy-800 sm:text-5xl lg:text-6xl">
                  A successful business comes with real <strong className="font-display text-[0.86em] font-bold tracking-tightest">complexity.</strong>
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-7 max-w-lg text-lg leading-relaxed text-navy-500">
                  Multiple locations, teams, suppliers, expenses, taxes and compliance — it all adds up. And the information you need is often scattered across people, tools and pieces of paper.
                </p>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="relative overflow-hidden rounded-[2.5rem] bg-navy-800 p-6 sm:p-10">
                <Photo src={photos.business} alt="A small coastal business on a sunny road" className="absolute inset-0 opacity-25" />
                <div className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {complexity.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-white/10 bg-white/10 px-5 py-5 backdrop-blur-sm transition-colors hover:bg-white/15">
                      <item.icon className="h-6 w-6 text-brand-yellow" />
                      <p className="mt-4 text-sm font-semibold leading-relaxed text-white">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="relative mt-8 flex items-center gap-4 rounded-2xl bg-brand-orange/90 px-5 py-5 text-white">
                  <Target className="h-7 w-7 shrink-0" />
                  <p className="font-display text-base font-bold leading-relaxed">More time spent chasing information than growing what you’ve built.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 — Meet MinchiHQ */}
      <section className="relative overflow-hidden bg-navy-50/50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr]">
            <div>
              <Reveal><Eyebrow>Meet MinchiHQ</Eyebrow></Reveal>
              <Reveal delay={1}>
                <h2 className="mt-7 max-w-xl font-serif text-4xl leading-[1.04] tracking-[-0.045em] text-navy-800 sm:text-5xl lg:text-6xl">
                  Your private business <strong className="font-display text-[0.86em] font-bold tracking-tightest">headquarters.</strong>
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-7 max-w-lg text-lg leading-relaxed text-navy-500">
                  MinchiHQ brings your business records, documents, financial information and insights together in one simple, secure place — so you can stay in control, see the bigger picture and make better decisions, with less effort.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <Link to="/how-it-works" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all hover:gap-3">
                  See the whole picture <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="relative min-h-[500px] overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-[0_28px_80px_-36px_rgba(21,22,42,0.3)] sm:p-10">
                <Photo src={photos.cafe} alt="A bright coastal cafe interior" className="absolute inset-0 opacity-20" />
                <img src="/MinchiHQ_Ask_Minchi_App_Interface_50.png" alt="MinchiHQ mobile app showing business tools" className="relative mx-auto w-[62%] max-w-[320px] rotate-3 drop-shadow-[0_28px_26px_rgba(21,22,42,0.3)] transition-transform duration-700 hover:rotate-0" />
                <div className="absolute bottom-7 left-7 right-7 flex items-center justify-between rounded-2xl bg-white/90 px-5 py-4 backdrop-blur sm:bottom-10 sm:left-10 sm:right-10">
                  <div>
                    <p className="font-display text-sm font-bold text-navy-800">MinchiHQ</p>
                    <p className="mt-1 text-xs text-navy-500">Your business, in perspective.</p>
                  </div>
                  <SectionNumber number="04" />
                </div>
              </div>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {headquartersBenefits.map((item, i) => (
              <Reveal key={item.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="flex h-full gap-4 rounded-2xl border border-navy-100 bg-white px-6 py-6">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-orange/10"><item.icon className="h-5 w-5 text-brand-orange" /></span>
                  <div><h3 className="font-display text-base font-bold text-navy-800">{item.title}</h3><p className="mt-1 text-sm leading-relaxed text-navy-500">{item.body}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Records */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2.5rem] bg-navy-800 p-6 sm:p-10">
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <img src="/MinchiHQ_Ask_Minchi_App_Interface_50.png" alt="MinchiHQ records view on a phone" className="relative mx-auto w-[58%] max-w-[320px] -rotate-6 drop-shadow-[0_26px_28px_rgba(0,0,0,0.3)] transition-transform duration-700 hover:rotate-0" />
                <div className="absolute right-6 top-8 hidden w-36 space-y-3 sm:block">
                  {['INVOICE', 'RECEIPT', 'BILL'].map((label, i) => (
                    <div key={label} className="rounded-lg bg-white px-3 py-3 shadow-lg" style={{ transform: `rotate(${i % 2 === 0 ? 4 : -5}deg)` }}>
                      <p className="text-[9px] font-bold italic text-navy-800">{label}</p>
                      <div className="mt-2 space-y-1"><span className="block h-1 rounded bg-navy-100" /><span className="block h-1 w-2/3 rounded bg-navy-100" /></div>
                    </div>
                  ))}
                </div>
                <div className="relative mt-5 flex justify-between text-navy-200"><span className="text-sm font-semibold">Everything has its place</span><SectionNumber number="05" /></div>
              </div>
            </Reveal>
            <div>
              <Reveal><Eyebrow>Everything has its place</Eyebrow></Reveal>
              <Reveal delay={1}><h2 className="mt-7 max-w-xl font-serif text-4xl leading-[1.04] tracking-[-0.045em] text-navy-800 sm:text-5xl lg:text-6xl">Your business information, organised <strong className="font-display text-[0.86em] font-bold tracking-tightest">in one place.</strong></h2></Reveal>
              <Reveal delay={2}><p className="mt-7 max-w-lg text-lg leading-relaxed text-navy-500">Bring your business records, documents, accounts and essential information together — structured, searchable and always within reach.</p></Reveal>
              <div className="mt-10 grid gap-x-6 gap-y-7 sm:grid-cols-2">
                {recordTypes.map((item, i) => <Reveal key={item.title} delay={((i % 2) + 1) as 1 | 2}><div className="border-t border-navy-200 pt-4"><item.icon className="h-6 w-6 text-brand-orange" /><h3 className="mt-3 font-display text-sm font-bold text-navy-800">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-navy-500">{item.body}</p></div></Reveal>)}
              </div>
            </div>
          </div>
          <Reveal delay={2}><div className="mt-14 rounded-3xl bg-brand-orange/10 px-6 py-7 text-center sm:px-10"><p className="font-display text-xl font-bold text-navy-800">From everyday transactions to important documents, everything has its place in MinchiHQ.</p></div></Reveal>
        </div>
      </section>

      {/* 06 — Ask Minchi */}
      <section className="relative overflow-hidden bg-[#fff7ef] py-24 lg:py-32">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand-yellow/20 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <Reveal><Eyebrow>Understand more</Eyebrow></Reveal>
              <Reveal delay={1}><h2 className="mt-7 max-w-xl font-serif text-5xl leading-[1.02] tracking-[-0.05em] text-navy-800 sm:text-6xl lg:text-7xl"><strong className="font-display text-[0.9em] font-bold tracking-tightest">Ask Minchi.</strong></h2></Reveal>
              <Reveal delay={2}><p className="mt-7 max-w-lg text-lg leading-relaxed text-navy-500">Turn your business information into clear answers, useful insights and practical next steps — instantly.</p></Reveal>
              <div className="mt-10 space-y-6">
                {[
                  { icon: Headphones, title: 'Ask anything', body: 'Get answers about your business, in plain language.' },
                  { icon: BarChart3, title: 'See the bigger picture', body: 'Understand performance, trends and what’s changing.' },
                  { icon: Rocket, title: 'Act with confidence', body: 'Turn insights into timely, real-world decisions.' },
                ].map((item, i) => <Reveal key={item.title} delay={((i % 3) + 1) as 1 | 2 | 3}><div className="flex gap-4"><span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm"><item.icon className="h-5 w-5 text-brand-orange" /></span><div><h3 className="font-display text-base font-bold text-navy-800">{item.title}</h3><p className="mt-1 text-sm leading-relaxed text-navy-500">{item.body}</p></div></div></Reveal>)}
              </div>
            </div>
            <Reveal delay={2}>
              <div className="relative min-h-[520px] overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-[0_28px_80px_-36px_rgba(21,22,42,0.25)] sm:p-10">
                <Photo src={photos.beach} alt="A quiet tropical beach view" className="absolute inset-0 opacity-20" />
                <img src="/MinchiHQ_Ask_Minchi_App_Interface_50.png" alt="Ask Minchi business conversation on a mobile app" className="relative mx-auto w-[60%] max-w-[330px] rotate-6 drop-shadow-[0_28px_26px_rgba(21,22,42,0.28)] transition-transform duration-700 hover:rotate-0" />
                <div className="absolute bottom-7 left-7 right-7 rounded-2xl bg-white/90 px-5 py-4 backdrop-blur sm:bottom-10 sm:left-10 sm:right-10"><p className="font-display text-sm font-bold text-navy-800">Minchi AI</p><p className="mt-1 text-xs text-navy-500">Your business, easier to understand.</p></div>
                <div className="absolute right-6 top-8 rounded-full bg-brand-orange px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-white">Answers on demand</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07 — Insights */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <Reveal><Eyebrow>Confidence behind every decision</Eyebrow></Reveal>
              <Reveal delay={1}><h2 className="mt-7 max-w-xl font-serif text-4xl leading-[1.04] tracking-[-0.045em] text-navy-800 sm:text-5xl lg:text-6xl">A clear view of your business, <strong className="font-display text-[0.86em] font-bold tracking-tightest">anytime.</strong></h2></Reveal>
              <Reveal delay={2}><p className="mt-7 max-w-lg text-lg leading-relaxed text-navy-500">Bring together your finances, operations and key information so you always know where you stand, what’s working and what to do next.</p></Reveal>
              <div className="mt-10 grid gap-x-6 gap-y-7 sm:grid-cols-2">
                {insightBenefits.map((item, i) => <Reveal key={item.title} delay={((i % 2) + 1) as 1 | 2}><div className="border-t border-navy-200 pt-4"><item.icon className="h-6 w-6 text-brand-orange" /><h3 className="mt-3 font-display text-sm font-bold text-navy-800">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-navy-500">{item.body}</p></div></Reveal>)}
              </div>
            </div>
            <Reveal delay={2}>
              <div className="relative overflow-hidden rounded-[2.5rem] bg-navy-800 p-6 sm:p-10">
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <img src="/MinchiHQ_Business_Co-Pilot_Dashboard_50.png" alt="MinchiHQ business insights dashboard" className="relative w-full rounded-2xl shadow-[0_28px_40px_-18px_rgba(0,0,0,0.55)] transition-transform duration-700 hover:-translate-y-1" />
                <div className="relative mt-6 flex items-center justify-between text-navy-200"><span className="text-sm font-semibold">Business performance, in perspective.</span><SectionNumber number="07" /></div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={2}><div className="mt-14 rounded-3xl bg-brand-orange/10 px-6 py-7 text-center sm:px-10"><p className="font-display text-xl font-bold text-navy-800">From day-to-day operations to long-term growth, MinchiHQ gives you the clarity, control and confidence to move ahead.</p></div></Reveal>
        </div>
      </section>

      {/* 08 — Built around the business */}
      <section className="relative overflow-hidden bg-navy-50/50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Reveal><Eyebrow>Designed around your business</Eyebrow></Reveal>
              <Reveal delay={1}><h2 className="mt-7 max-w-xl font-serif text-4xl leading-[1.04] tracking-[-0.045em] text-navy-800 sm:text-5xl lg:text-6xl">Built for the way you run <strong className="font-display text-[0.86em] font-bold tracking-tightest">your business.</strong></h2></Reveal>
              <Reveal delay={2}><p className="mt-7 max-w-lg text-lg leading-relaxed text-navy-500">MinchiHQ fits a wide range of businesses — from a single venue to multiple businesses and locations.</p></Reveal>
              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {businessTypes.map((item, i) => <Reveal key={item.title} delay={((i % 2) + 1) as 1 | 2}><div className="flex gap-4 border-t border-navy-200 pt-4"><span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-orange/10"><item.icon className="h-5 w-5 text-brand-orange" /></span><div><h3 className="font-display text-sm font-bold text-navy-800">{item.title}</h3><p className="mt-1.5 text-sm leading-relaxed text-navy-500">{item.body}</p></div></div></Reveal>)}
              </div>
            </div>
            <Reveal delay={2}>
              <div className="grid h-[620px] grid-cols-12 gap-4">
                <div className="col-span-5 mt-20 overflow-hidden rounded-[4rem] rounded-br-[1.5rem]"><Photo src={photos.cafe} alt="A tropical restaurant with ocean views" /></div>
                <div className="col-span-4 overflow-hidden rounded-[5rem]"><Photo src={photos.coast} alt="A tropical hotel and palm trees" /></div>
                <div className="col-span-3 mt-32 overflow-hidden rounded-[3rem] rounded-tl-[1rem]"><Photo src={photos.beach} alt="A warm coastal cafe moment" /></div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={2}><div className="mt-8 flex items-center justify-center gap-4 rounded-3xl bg-white px-6 py-6 text-center shadow-sm sm:py-7"><img src="/Minchi_Logo.png" alt="" className="h-10 w-10 object-contain" aria-hidden="true" /><p className="font-display text-xl font-bold text-navy-800">Simple. Flexible. Built to grow with you.</p></div></Reveal>
        </div>
      </section>

      {/* 09 — The outcome */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#fff8ef] to-white" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative min-h-[540px] overflow-hidden rounded-[2.5rem] sm:min-h-[640px]">
            <Photo src={photos.hero} alt="A relaxed business owner enjoying time by the coast" />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/55 to-transparent" aria-hidden />
            <div className="absolute inset-y-0 left-0 flex max-w-xl flex-col justify-center px-7 py-12 sm:px-14 lg:px-20">
              <Reveal><Eyebrow>The outcome</Eyebrow></Reveal>
              <Reveal delay={1}><h2 className="mt-7 font-serif text-5xl leading-[0.98] tracking-[-0.05em] text-navy-800 sm:text-6xl lg:text-7xl">Business.<br /><strong className="font-display text-[0.88em] font-bold tracking-tightest">Refreshed.</strong></h2></Reveal>
              <Reveal delay={2}><p className="mt-7 max-w-md text-lg leading-relaxed text-navy-600">A business that runs smoothly gives you something far more valuable — time, clarity and freedom to enjoy what matters most.</p></Reveal>
              <Reveal delay={3}><SectionNumber number="09" /></Reveal>
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((item, i) => <Reveal key={item.title} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}><div className="border-t border-navy-200 px-2 pt-5"><item.icon className="h-6 w-6 text-brand-orange" /><h3 className="mt-4 font-display text-base font-bold text-navy-800">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-navy-500">{item.body}</p></div></Reveal>)}
          </div>
          <Reveal delay={2}><div className="mt-12 rounded-3xl bg-brand-orange/10 px-6 py-7 text-center sm:px-10"><p className="font-display text-xl font-bold text-navy-800">You built the business. Now enjoy the life it’s meant to give you.</p></div></Reveal>
        </div>
      </section>

      {/* 10 — The invitation */}
      <section className="relative overflow-hidden bg-white pb-24 pt-12 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative min-h-[580px] overflow-hidden rounded-[2.5rem] bg-navy-800 sm:min-h-[680px]">
            <Photo src={photos.beach} alt="A peaceful tropical sunset beside a quiet workspace" className="opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/60 to-transparent" aria-hidden />
            <div className="relative flex min-h-[580px] max-w-2xl flex-col justify-center px-7 py-16 sm:min-h-[680px] sm:px-14 lg:px-20">
              <Reveal><Eyebrow>The invitation</Eyebrow></Reveal>
              <Reveal delay={1}><h2 className="mt-7 font-serif text-5xl leading-[0.98] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">Ready for a fresher way to <strong className="font-display text-[0.88em] font-bold tracking-tightest">run your business?</strong></h2></Reveal>
              <Reveal delay={2}><p className="mt-7 max-w-lg text-lg leading-relaxed text-navy-100">Discover MinchiHQ — your private business headquarters for more clarity, control and time for what matters most.</p></Reveal>
              <Reveal delay={3}><div className="mt-10 flex flex-wrap items-center gap-4"><Link to="/contact" className="group inline-flex items-center gap-3 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-4 hover:shadow-[0_18px_44px_-16px_rgba(255,92,26,0.75)]">Explore MinchiHQ <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></Link><SectionNumber number="10" /></div></Reveal>
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[{ icon: FileText, label: 'Simple to start' }, { icon: Rocket, label: 'Built to grow' }, { icon: Headphones, label: 'A team by your side' }].map((item, i) => <Reveal key={item.label} delay={(i + 1) as 1 | 2 | 3}><div className="flex items-center justify-center gap-3 border-r border-navy-100 py-3 last:border-0"><item.icon className="h-5 w-5 text-brand-orange" /><span className="font-display text-sm font-bold text-navy-800">{item.label}</span></div></Reveal>)}
          </div>
        </div>
      </section>
    </>
  );
}
