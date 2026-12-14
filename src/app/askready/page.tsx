import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/Buttons";
import { Crosshair, Dimension, SheetLabel, TickRule } from "@/components/Drafting";
import { JsonLd } from "@/components/JsonLd";
import { LastUpdated } from "@/components/LastUpdated";
import { Reveal } from "@/components/Reveal";
import { Container } from "@/components/Section";
import { BOOKING_URL, ASKREADY_ORDER_URL, ASKREADY_PRICE_PER_MONTH } from "@/lib/config";
import { webPageSchema } from "@/lib/schema";

const TITLE = `AskReady: a weekly list of grants that fit your nonprofit, ${ASKREADY_PRICE_PER_MONTH}/month`;
const DESCRIPTION = `AskReady searches for grants every week and sends you the ones that fit your organization, each with a one-page summary of why it fits and what to watch for. ${ASKREADY_PRICE_PER_MONTH} a month, month to month, no setup fees.`;

export const metadata: Metadata = {
  title: "AskReady",
  description: DESCRIPTION,
  alternates: { canonical: "/askready" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/askready" },
};

const steps = [
  {
    title: "We learn your organization",
    body: "We build a profile of your work from your website and your public tax filings, so the search starts from what you actually do, not a keyword you picked once.",
  },
  {
    title: "We search wide, every week",
    body: "Funders don't file grants under your exact cause. A veterans group may also fit housing, workforce and family grants, so we look there too.",
  },
  {
    title: "You get a short list, not a pile",
    body: "Each grant that fits comes with a one-page summary: who the funder is, why it fits your work, the deadline, and anything to watch for.",
  },
  {
    title: "You steer the search",
    body: "You can add or remove the topics we search in your account. Changed your programs? Tell us, and the next week's search follows.",
  },
] as const;

const included = [
  "A weekly list of grants that fit, sent to the people you choose",
  "A one-page summary for each grant, in plain words",
  "Flags on grants with strings attached, explained, so you decide",
  "Checks for funder changes that could affect whether you still qualify",
  "A search list you can edit yourself in your account",
  "Everything in the same account as your other KLG tools",
] as const;

const faq = [
  {
    q: "Do we need the AI visibility service to buy AskReady?",
    a: "No. AskReady works on its own. If you have both, they share one account and one sign-in.",
  },
  {
    q: "Do you write the grant applications?",
    a: "Not as part of AskReady. It finds the grants and tells you how each one fits. If you'd like help writing, ask us and we'll talk about it before anything is scheduled.",
  },
  {
    q: "What if a grant has restrictions we can't live with?",
    a: "We don't hide it. We show the grant, say plainly what the restriction is, and leave the choice with you. Grants without those limits rank first.",
  },
  {
    q: "Who gets the weekly list?",
    a: "Whoever you choose: your executive director, your development lead, or both. You can change it any time.",
  },
  {
    q: "Is there a contract?",
    a: `No. It's ${ASKREADY_PRICE_PER_MONTH} a month, month to month, and you can cancel from your account whenever you like. No setup fees, no hidden fees.`,
  },
] as const;

export default function AskReadyPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/askready", name: TITLE, description: DESCRIPTION })} />

      <section className="relative overflow-hidden">
        <div className="blueprint-grid grid-fade pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative pb-16 pt-16 sm:pt-20 lg:pb-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
            <Reveal className="lg:col-span-7">
              <SheetLabel index="G-01">AskReady</SheetLabel>
              <h1 className="mt-8 max-w-[16ch] text-[40px] font-semibold leading-[1.02] sm:text-[54px] lg:text-[64px]">
                The grants that fit you, every week.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-slate">
                Finding grants takes hours your team doesn&rsquo;t have. AskReady does the
                searching and sends you a short list of grants that fit your work, each with a
                one-page summary of why.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <ButtonLink href={ASKREADY_ORDER_URL} size="lg">
                  Start AskReady
                </ButtonLink>
                <ButtonLink href={BOOKING_URL} variant="ghost">
                  Talk it through first
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={120} as="figure" className="lg:col-span-4 lg:col-start-9">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-text">
                <Crosshair size={12} /> AskReady
              </p>
              <p className="mt-3 font-display text-[clamp(5rem,10vw,8.5rem)] font-semibold leading-[0.9] text-navy">
                {ASKREADY_PRICE_PER_MONTH}
              </p>
              <Dimension className="mt-4 text-navy/70" align="left">
                per month, flat
              </Dimension>
              <p className="mt-4 text-[15px] leading-7 text-slate">
                Month to month. No setup fees, no hidden fees. Cancel from your account any time.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <TickRule className="text-navy/40" />
          <div className="grid gap-12 pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-16">
            <Reveal className="lg:col-span-7">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-text">
                <Crosshair size={12} /> How it works
              </p>
              <ol className="mt-6 space-y-8">
                {steps.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[40px_1fr] gap-3">
                    <span className="pt-1 font-display text-lg font-bold tabular-nums text-navy/50" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h2 className="text-[22px] font-semibold leading-tight">{s.title}</h2>
                      <p className="mt-2 text-[15px] leading-7 text-ink">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal as="article" delay={90} className="relative border-t-2 border-gold pt-6 lg:col-span-5">
              <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-text">
                <span>What you get</span>
              </p>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-[44px] font-semibold leading-none text-navy">
                  {ASKREADY_PRICE_PER_MONTH}
                </span>
                <span className="text-sm font-semibold text-slate">/ month</span>
              </p>
              <ol className="mt-7 space-y-3 border-t border-navy/15 pt-6 text-[15px] leading-7 text-ink">
                {included.map((l, i) => (
                  <li key={l} className="grid grid-cols-[28px_1fr] gap-2">
                    <span className="pt-0.5 font-display text-sm font-bold tabular-nums text-navy/50" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {l}
                  </li>
                ))}
              </ol>
              <div className="mt-8">
                <ButtonLink href={ASKREADY_ORDER_URL}>Start AskReady</ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="mt-16 lg:mt-24">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-text">
              <Crosshair size={12} /> Questions people ask
            </p>
            <dl className="mt-6 divide-y divide-navy/15 border-y border-navy/15">
              {faq.map((f) => (
                <div key={f.q} className="grid gap-3 py-6 lg:grid-cols-12 lg:gap-8">
                  <dt className="font-sans text-[17px] font-semibold text-navy lg:col-span-5">{f.q}</dt>
                  <dd className="text-[15px] leading-7 text-ink lg:col-span-7">{f.a}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pb-20 text-sm text-slate lg:pb-28">
            <p>
              Questions about AskReady?{" "}
              <Link href="/contact" className="font-semibold text-navy underline decoration-gold underline-offset-4">
                Ask us directly
              </Link>
              .
            </p>
            <LastUpdated />
          </div>
        </Container>
      </section>
    </>
  );
}
