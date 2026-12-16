import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Check, Clock, Copy, MapPin, MessageCircle, Play, Wallet } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionHeader';
import { isMasterclassUpcoming, masterclass, masterclassWhatsAppUrl } from '@/data/masterclass';
import { usePageMeta } from '@/lib/usePageMeta';

export function MasterclassVideo({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const start = () => {
    setStarted(true);
    requestAnimationFrame(() => ref.current?.play().catch(() => undefined));
  };
  return (
    <div className={`relative aspect-[9/16] overflow-hidden rounded-3xl bg-black shadow-2xl shadow-black/30 ${className}`}>
      <video
        ref={ref}
        src={masterclass.video}
        poster={masterclass.videoPoster}
        preload="none"
        playsInline
        controls={started}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label="Play the masterclass video"
          className="group absolute inset-0 flex flex-col items-center justify-end gap-3 bg-gradient-to-t from-black/70 via-black/0 to-black/0 pb-10"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-lime text-brand-navy shadow-xl shadow-black/40 transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 h-7 w-7 fill-current" />
          </span>
          <span className="text-sm font-semibold text-white">Play · 1:26</span>
        </button>
      )}
    </div>
  );
}

function CopyAccount() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(masterclass.bank.accountNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the number stays visible to copy by hand.
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-4 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
    >
      {copied ? <Check className="h-4 w-4 text-brand-lime" /> : <Copy className="h-4 w-4" />}
      {copied ? 'Copied' : 'Copy number'}
    </button>
  );
}

export function MasterclassPage() {
  usePageMeta(
    masterclass.title,
    `${masterclass.tagline} With ${masterclass.facilitator}. ${masterclass.date}, ${masterclass.time}. Physical session, ${masterclass.fee}.`
  );
  const upcoming = isMasterclassUpcoming();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-navy-deep text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,223,160,0.18),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-32">
          <div>
            <Reveal>
              <SectionLabel className="!text-brand-lime">{upcoming ? 'Masterclass · Booking open' : 'Masterclass'}</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-5 font-serif text-5xl font-semibold leading-[0.95] tracking-[-0.045em] md:text-7xl text-balance">
                Public Speaking <span className="italic text-brand-lime">&amp; Communication</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{masterclass.tagline}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-8 grid gap-3 text-sm text-white/90 sm:grid-cols-2 sm:text-base">
                <li className="flex items-center gap-3"><Calendar className="h-5 w-5 shrink-0 text-brand-lime" />{masterclass.date}</li>
                <li className="flex items-center gap-3"><Clock className="h-5 w-5 shrink-0 text-brand-lime" />{masterclass.time}</li>
                <li className="flex items-center gap-3"><MapPin className="h-5 w-5 shrink-0 text-brand-lime" />{masterclass.format}</li>
                <li className="flex items-center gap-3"><Wallet className="h-5 w-5 shrink-0 text-brand-lime" />Investment: {masterclass.fee}</li>
              </ul>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                {upcoming && (
                  <a href="#book" className="inline-flex items-center justify-center rounded-full bg-brand-lime px-7 py-3.5 text-sm font-bold text-brand-navy transition-colors hover:bg-white">
                    Book your seat
                  </a>
                )}
                <a href="#learn" className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10">
                  What you will learn
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="mt-8 text-sm text-white/75">
                Facilitated by <span className="font-semibold text-white">{masterclass.facilitator}</span> · Hosted by {masterclass.host}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <img
              src={masterclass.flyer}
              alt={masterclass.flyerAlt}
              className="mx-auto w-full max-w-[460px] rounded-3xl shadow-2xl shadow-black/40 lg:rotate-[1.5deg]"
            />
          </Reveal>
        </div>
      </section>

      {/* A word from the facilitator */}
      <section className="bg-brand-cream-warm py-16 text-brand-navy lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[300px_1fr] lg:grid-cols-[340px_1fr] lg:gap-16 lg:px-8">
          <Reveal>
            <MasterclassVideo className="mx-auto w-full max-w-[320px] md:max-w-none" />
          </Reveal>
          <Reveal delay={0.05}>
            <div>
              <SectionLabel>A word from your facilitator</SectionLabel>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-5xl text-balance">
                Hear it from {masterclass.facilitator}.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-navy/80">
                A short invitation, in his own words, on why your voice matters and what this masterclass is for.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-navy/75">
                He is the founder and convener of Stop The Cycle Initiative, and has carried its message from stages in Port Harcourt to the United Nations Office on Drugs and Crime in Vienna.
              </p>
              <Link to="/travels-and-tours" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-brand-emerald underline-offset-4 hover:underline">
                See the Vienna journey
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Learn + audience */}
      <section id="learn" className="scroll-mt-20 bg-white py-16 text-brand-navy lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:gap-16 lg:px-8">
          <div>
            <Reveal>
              <SectionLabel>You will learn how to</SectionLabel>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-5xl text-balance">Turn your voice into power, presence and profit.</h2>
            </Reveal>
            <ol className="mt-10 grid gap-3 sm:grid-cols-2">
              {masterclass.outcomes.map((item, i) => (
                <Reveal key={item} delay={i * 0.03}>
                  <li className="flex h-full items-center gap-4 rounded-2xl border border-brand-navy/10 bg-brand-cream-warm p-5">
                    <span className="font-serif text-2xl font-semibold text-brand-emerald">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-semibold">{item}</span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-8">
            <Reveal>
              <div className="rounded-3xl bg-brand-navy p-8 text-white">
                <SectionLabel className="!text-brand-lime">Who it's for</SectionLabel>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {masterclass.audience.map((a) => (
                    <li key={a} className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/90">{a}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Book */}
      <section id="book" className="scroll-mt-20 bg-brand-lime py-16 text-brand-navy lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <SectionLabel>{upcoming ? 'Book your seat' : 'This masterclass has taken place'}</SectionLabel>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.0] tracking-[-0.04em] md:text-6xl text-balance">
                {upcoming ? 'Two steps to secure your seat.' : 'Want to hear about the next one?'}
              </h2>
            </div>
          </Reveal>
          {upcoming ? (
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              <Reveal>
                <div className="flex h-full flex-col rounded-3xl bg-brand-navy p-8 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-lime">Step 1 · Pay {masterclass.fee}</p>
                  <p className="mt-5 font-serif text-4xl font-semibold tracking-[-0.02em]">{masterclass.bank.accountNumber}</p>
                  <p className="mt-2 text-white/85">{masterclass.bank.bankName} · {masterclass.bank.accountName}</p>
                  <div className="mt-6"><CopyAccount /></div>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <div className="flex h-full flex-col rounded-3xl bg-white p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-emerald">Step 2 · Send your proof</p>
                  <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
                    Send your proof of payment on WhatsApp to <span className="font-semibold text-brand-navy">{masterclass.whatsapp.display}</span> and your seat is confirmed.
                  </p>
                  <a
                    href={masterclassWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-emerald px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-emerald-light"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send proof on WhatsApp
                  </a>
                </div>
              </Reveal>
            </div>
          ) : (
            <Reveal>
              <div className="mt-8 flex justify-center">
                <Link to="/events" className="inline-flex items-center justify-center rounded-full bg-brand-navy px-7 py-3.5 text-sm font-semibold text-white hover:bg-brand-navy-deep">
                  See upcoming events
                </Link>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </div>
  );
}
