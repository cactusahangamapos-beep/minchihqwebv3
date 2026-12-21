import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowDown, Building2, Check, Coffee, Hotel, Shirt, Waves,
  UtensilsCrossed, Clock, FileQuestion, TrendingDown, PhoneMissed,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { ChapterScene, ChaosScene, HeroWorld } from '../components/story/StoryScenes';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

/* Flag drawings in a 36x24 space — emoji flags don't render on all systems */
function FlagShape({ code }: { code: 'EU' | 'US' | 'LK' }) {
  if (code === 'EU') {
    return (
      <>
        <rect width="36" height="24" fill="#003399" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <circle key={i} cx={18 + Math.sin(a) * 6.5} cy={12 - Math.cos(a) * 6.5} r="1.2" fill="#FFCC00" />;
        })}
      </>
    );
  }
  if (code === 'US') {
    return (
      <>
        <rect width="36" height="24" fill="#B22234" />
        {[2, 6, 10, 14, 18, 22].map((y) => (
          <rect key={y} y={y} width="36" height="2" fill="white" />
        ))}
        <rect width="15" height="12" fill="#3C3B6E" />
      </>
    );
  }
  return (
    <>
      <rect width="36" height="24" fill="#FFB700" />
      <rect x="2" y="2" width="8" height="20" fill="#00534E" />
      <rect x="10" y="2" width="6" height="20" fill="#EB7400" />
      <rect x="18" y="2" width="16" height="20" fill="#8D153A" />
      <circle cx="26" cy="12" r="4.5" fill="#FFB700" />
    </>
  );
}

/* The cast — three joint-venture owners, one shared portfolio in Sri Lanka */
const owners = [
  {
    code: 'EU' as const,
    place: 'Europe',
    name: 'Peter',
    time: '2:00 PM',
    line: 'He invested from afar. He wants to know the cafes are healthy without a single phone call.',
  },
  {
    code: 'US' as const,
    place: 'USA',
    name: 'Hannah',
    time: '8:00 AM',
    line: 'Eight time zones away, she used to learn about problems weeks after they happened.',
  },
  {
    code: 'LK' as const,
    place: 'Sri Lanka',
    name: 'Saman',
    time: '7:30 PM',
    line: 'He runs everything on the ground — and drowned in receipts, bills and follow-ups.',
  },
];

const portfolio = [
  { icon: Coffee, label: '3 Cafes' },
  { icon: UtensilsCrossed, label: '2 Restaurants' },
  { icon: Hotel, label: '1 Hostel' },
  { icon: Building2, label: '2 Hotels' },
  { icon: Waves, label: '1 Surf camp' },
  { icon: Shirt, label: '3 Boutique shops' },
];

const painPoints = [
  { icon: FileQuestion, title: 'Papers everywhere', body: 'Receipts in shoeboxes, bills on phones, bookings in inboxes — nothing in one place.' },
  { icon: Clock, title: 'Weeks-old news', body: 'By the time numbers reached Peter and Hannah, the month they described was long gone.' },
  { icon: TrendingDown, title: 'Gut-feel decisions', body: 'Which cafe to expand? Which shop to close? Nobody could say with confidence.' },
  { icon: PhoneMissed, title: 'Chasing people', body: 'Saman spent his days chasing staff for documents instead of running the businesses.' },
];

const chapters = [
  {
    num: 'Chapter 1',
    label: 'The meeting',
    title: 'Three strangers, one leap of faith.',
    body: 'Peter, Hannah and Saman had never been in the same room. What they shared was a portfolio of twelve small businesses across Sri Lanka — and the fear that none of them could really see how they were doing. On day one, the Minchi team sat down with all three and mapped every business: what it sells, who runs it, what it already produces.',
    quote: { text: 'For the first time, all three saw the whole portfolio on one page.', who: 'Day one' },
  },
  {
    num: 'Chapter 2',
    label: 'The flow begins',
    title: 'Every till, booking and bill starts speaking.',
    body: 'Each cafe sale, restaurant bill, hostel booking, hotel invoice, surf lesson and boutique purchase now runs through Minchi Apps. A coffee sold in Weligama and a room booked in Galle land in the same live system within seconds — recorded at the source, by the staff doing the work, with nothing extra to remember.',
    quote: { text: 'A coffee in Weligama. A room in Galle. Same system, seconds apart.', who: 'Minchi Apps' },
  },
  {
    num: 'Chapter 3',
    label: 'The invisible team',
    title: 'The owners never chase a receipt again.',
    body: 'Behind the scenes, the Minchi Business team gathers every document, extracts the details, verifies them and processes them. Saman stops being a courier for paperwork. Peter and Hannah stop waiting for someone to send files. It simply happens, continuously, while everyone gets on with their day.',
    quote: { text: 'No shoeboxes. No follow-ups. No chasing.', who: 'Minchi Business' },
  },
  {
    num: 'Chapter 4',
    label: 'The picture clears',
    title: 'One truth reaches all three time zones.',
    body: 'Structured reports show the whole portfolio at a glance: which cafe is trending, when the hotels peak, what the boutiques sell best. Hannah reads hers with morning coffee in the USA. Peter reviews his after lunch in Europe. Saman sees it live, on the ground. The numbers are the same for all of them — at the same moment.',
    quote: { text: 'Europe, USA, Sri Lanka — the same truth, at the same time.', who: 'MinchiHQ' },
  },
  {
    num: 'Chapter 5',
    label: 'The professionals',
    title: 'Year-end stops being a scramble.',
    body: 'Accountants, auditors and tax consultants connect through Minchi Pro and work straight from the same organised records. No March shoebox. No clarifying emails. Filings become routine, advice arrives earlier, and the owners hear about opportunities before they hear about problems.',
    quote: { text: 'The accountant already knew. Before the first call.', who: 'Minchi Pro' },
  },
  {
    num: 'Chapter 6',
    label: 'The questions',
    title: 'They ask in plain words. Minchi answers.',
    body: '"Which cafe grew fastest this quarter?" "How did the surf camp do in monsoon season?" "What should we open next?" The owners ask Minchi AI in plain language and get answers grounded in their real records — then decide their next investment with confidence instead of guesswork.',
    quote: { text: '"Up 14% — best season yet."', who: 'Minchi AI' },
  },
  {
    num: 'Chapter 7',
    label: 'The world connects',
    title: 'The headquarters keeps growing.',
    body: 'Where a relevant integration has been developed and supported, Minchi APIs let information and documents flow from external business systems into the same MinchiHQ headquarters. The story does not end here — every connection makes the picture richer, and the next chapter belongs to the owner who joins.',
    quote: { text: 'Your systems, your partners — one headquarters.', who: 'Minchi APIs' },
  },
];

/* Scroll-driven storytelling page — three owners, one ecosystem */
export default function How() {
  return (
    <>
      <Seo
        title="How Minchi Works | Business Management Ecosystem"
        description="Follow the story of three owners across three countries who solved their business pain points with the Minchi ecosystem — Business, Apps, Pro, AI and APIs — working together step by step."
        path="/how-it-works"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'How Minchi Works | Business Management Ecosystem',
            '/how-it-works',
            'The story of three owners across three countries, and how the Minchi ecosystem solved their pain points, step by step.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'How It Works', path: '/how-it-works' },
          ]),
        ]}
      />

      {/* ===== Prologue — cinematic dark hero ===== */}
      <section className="relative overflow-hidden bg-navy-800 pt-32 lg:pt-44 pb-20 lg:pb-28">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-white" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">
                  <span className="h-px w-8 gradient-brand" />
                  A true-to-life story
                </span>
              </Reveal>
              <Reveal delay={1}>
                <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tightest text-white">
                  Three owners. Three countries.
                  <span className="gradient-brand-text"> One Minchi.</span>
                </h1>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-200">
                  This is the story of Peter, Hannah and Saman — three joint-venture owners
                  who met at Minchi and turned twelve scattered businesses into one clear picture.
                  Scroll to follow their journey, and see how the whole ecosystem works for them.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
                  >
                    Start your own story
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <span className="inline-flex items-center gap-2 text-sm text-navy-300">
                    Scroll to begin
                    <ArrowDown className="h-4 w-4 animate-bounce text-brand-yellow" />
                  </span>
                </div>
              </Reveal>
            </div>
            <Reveal delay={3}>
              <HeroWorld uid="how-hero" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Meet the cast ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Meet the cast</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Three owners. Three time zones. One portfolio.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {owners.map((o, i) => (
              <Reveal key={o.place} delay={(i + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl border border-navy-100 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-brand-orange/30 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.2)]">
                  <div className="flex items-start justify-between">
                    <svg viewBox="0 0 36 24" className="h-8 w-12 rounded shadow-sm" aria-hidden>
                      <FlagShape code={o.code} />
                    </svg>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-500">
                      <Clock className="h-3 w-3 text-brand-orange" />
                      {o.time}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-navy-800">
                    {o.name} <span className="text-navy-400">· {o.place}</span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{o.line}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="mt-12 rounded-3xl border border-navy-100 bg-navy-50/50 p-8 lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">Together they own, in Sri Lanka</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {portfolio.map((p) => (
                  <div key={p.label} className="rounded-2xl bg-white px-4 py-5 text-center transition-transform duration-300 hover:-translate-y-0.5">
                    <p.icon className="mx-auto h-5 w-5 text-navy-800" />
                    <p className="mt-3 text-sm font-semibold text-navy-800">{p.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== The pain, before Minchi ===== */}
      <section className="relative overflow-hidden py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Before Minchi</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Every owner felt the same pain.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg leading-relaxed text-navy-500">
                  Different countries, same frustration. Twelve businesses producing
                  information that nobody could see whole — until the day they met Minchi.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {painPoints.map((p) => (
                    <div key={p.title} className="rounded-2xl border border-navy-100 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-orange/30">
                      <p.icon className="h-5 w-5 text-brand-orange" />
                      <h3 className="mt-3 text-sm font-semibold text-navy-800">{p.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-navy-500">{p.body}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="rounded-3xl border border-navy-100 bg-white p-6 lg:p-10">
                <ChaosScene uid="how-chaos" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== The story, chapter by chapter ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The story</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                The day everything changed.
              </h2>
            </Reveal>
          </div>

          <div className="relative mt-20">
            {/* connecting story line */}
            <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-brand-orange via-navy-100 to-brand-yellow lg:left-1/2" aria-hidden />

            {chapters.map((c, i) => (
              <div key={c.num} className={`relative mb-16 grid items-center gap-8 last:mb-0 lg:grid-cols-2 lg:gap-16 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                {/* node on the story line */}
                <div className="absolute left-6 top-2 z-10 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-brand-orange bg-white lg:left-1/2 lg:block" aria-hidden />

                <div className={`pl-14 lg:pl-0 ${i % 2 === 1 ? 'lg:pr-16' : 'lg:pl-16'}`}>
                  <Reveal>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-orange">
                      {c.num} · {c.label}
                    </span>
                  </Reveal>
                  <Reveal delay={1}>
                    <h3 className="mt-3 font-display text-2xl lg:text-3xl font-bold tracking-tightest text-navy-800">
                      {c.title}
                    </h3>
                  </Reveal>
                  <Reveal delay={2}>
                    <p className="mt-4 leading-relaxed text-navy-500">{c.body}</p>
                  </Reveal>
                  <Reveal delay={3}>
                    <div className="mt-6 rounded-2xl border-l-2 gradient-brand-border bg-navy-50/60 px-5 py-4">
                      <p className="font-display text-sm font-semibold italic text-navy-700">“{c.quote.text}”</p>
                      <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-400">{c.quote.who}</p>
                    </div>
                  </Reveal>
                </div>

                <Reveal delay={1} className={i % 2 === 1 ? 'lg:pl-16' : 'lg:pr-16'}>
                  <div className="rounded-3xl border border-navy-100 bg-navy-50/40 p-6 lg:p-8">
                    <ChapterScene uid={`how-ch-${i}`} index={i} />
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Epilogue — dark closing ===== */}
      <section className="relative overflow-hidden bg-navy-800 py-24 lg:py-32">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">The epilogue</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-white">
                And the next chapter could be yours.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg leading-relaxed text-navy-200">
                Peter, Hannah and Saman did not learn any new software. They gained a team, a
                picture and a voice that answers. The same story works for one business or many.
              </p>
            </Reveal>
          </div>

          <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
            {[
              'Monthly reports for every business, readable in minutes',
              'Live numbers for today — not last month’s guesses',
              'Professionals who already know your records before the first call',
              'One place to ask any question and get a grounded answer',
            ].map((item, i) => (
              <Reveal key={item} delay={((i % 2) + 1) as 1 | 2}>
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-5 transition-colors duration-300 hover:border-white/25">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full gradient-brand">
                    <Check className="h-3 w-3 text-white" />
                  </span>
                  <span className="text-sm text-navy-100">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="mt-14 text-center">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Put Minchi to work for your story
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <p className="mt-6 flex items-center justify-center gap-2 text-sm text-navy-300">
                Europe · USA · Sri Lanka — one ecosystem, working around the clock.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
