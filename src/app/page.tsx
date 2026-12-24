import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/Buttons";
import { ContactForm } from "@/components/ContactForm";
import { CountUp } from "@/components/CountUp";
import { ArcSweep, CornerMarks, Crosshair, Dimension, Pivot, SheetLabel, TickRule } from "@/components/Drafting";
import { SampleProfile } from "@/components/SampleProfile";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Cite, Container, SectionHeading } from "@/components/Section";
import {
  AEO_EXTRA_LOCATION_PRICE_PER_MONTH,
  AEO_PRICE_PER_MONTH,
  AI_ENGINES,
  BOOKING_URL,
  CONTACT_EMAIL,
  FREE_REPORT_URL,
} from "@/lib/config";
import { webPageSchema } from "@/lib/schema";
import { STATS } from "@/lib/stats";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const ladder = [
  {
    step: "01",
    name: "RapportRadar",
    kicker: "Piloting now",
    price: "In pilot. Pricing is set with each organization during the pilot.",
    body: "Start with the supporters you already have. RapportRadar shows your development team how each one likes to be contacted, then hands you ready-to-send texts, emails and a call script for every name. It starts with lapsed donors, because they already said yes once. Deep Dossier, a deeper briefing on one major-gift prospect, is part of the same pilot.",
    cta: { label: "Ask about the pilot", href: BOOKING_URL },
    tone: "gold",
  },
  {
    step: "02",
    name: "DonorSpotlight",
    kicker: "Coming soon",
    price: "Not for sale yet. Opens after the RapportRadar pilot.",
    body: "Your next 25 donors, ready to ask. Each month, each location gets a ranked list of new people who fit your mission, with the first message already written. DonorSpotlight does the research so your team can spend the month asking.",
    cta: { label: "Get on the early list", href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("DonorSpotlight early list")}` },
    tone: "teal",
  },
  {
    step: "03",
    name: "AskReady",
    kicker: "Coming soon",
    price: "$199/month, month to month.",
    body: "The grants that fit you, every week. AskReady searches widely for grants that match your work and sends a short list, with a one-page summary of why each one fits and anything to watch for.",
    cta: { label: "Get on the early list", href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("AskReady early list")}` },
    tone: "teal",
  },
  {
    step: "04",
    name: "AI visibility",
    kicker: "Add-on",
    price: `${AEO_PRICE_PER_MONTH}/month for your first location, flat. ${AEO_EXTRA_LOCATION_PRICE_PER_MONTH}/month per additional location.`,
    body: `Every two weeks we ask ${AI_ENGINES.length} AI tools the questions your donors and clients ask, in your city, about your cause. Each month you get a plain-English report of what they said, who they named instead of you, and a short list of fixes. AI answers shift often, so the checks keep running.`,
    cta: { label: "Check your score", href: FREE_REPORT_URL },
    tone: "navy",
  },
  {
    step: "05",
    name: "AI policy, guided",
    kicker: "Add-on",
    price: "Priced per organization",
    body: "A structured course that walks your executive team and board through writing your own AI use policy: what data can go where, who approves which tools, what gets disclosed to donors, and how to say yes safely. You leave with a policy the board voted on, not a template you downloaded.",
    cta: { label: "Ask about the course", href: "/contact" },
    tone: "coral",
  },
  {
    step: "06",
    name: "AI consulting",
    kicker: "Do you even need this?",
    price: "Scoped after a short audit",
    body: "Before you buy anything, you should know what AI could actually do for your organization, and what it can't. We audit your operations, from donor communications to the admin nobody has time for, and hand you a plain-English map of where AI genuinely helps and where it's not worth the risk.",
    cta: { label: "Ask for an audit", href: "/contact" },
    tone: "muted",
  },
] as const;

// Stair-step indents for the plan rail, one static class per stage so Tailwind can see them.
const indent = ["lg:pl-0", "lg:pl-10", "lg:pl-20", "lg:pl-30", "lg:pl-40", "lg:pl-50"] as const;

const friction = [
  {
    title: "Your development director has three jobs.",
    body: "Grants, events, the database, and somehow also donor research. The hours spent looking people up are hours not spent asking them.",
  },
  {
    title: "Half your people already use AI outside the rules.",
    body: `${STATS.shadowAi.figure} of nonprofit staff and executives surveyed said they use AI informally, outside their organization's guidance. Donor lists and case notes may be going into public chat tools today, and nobody decided that.`,
    cite: STATS.shadowAi,
  },
  {
    title: "Every hour of admin is an hour off the mission.",
    body: "The acknowledgment letters, the board packet, the phone that rings at 5:40 p.m. Those hours are paid for with donor dollars. Some of them can be given back.",
  },
] as const;

const principles = [
  {
    t: "Plain English or it doesn't ship.",
    b: "Every report, every policy draft, every email is written for a busy executive director, not for the IT person you don't have.",
  },
  {
    t: "Built for the in-between.",
    b: "Big enough to have a development director. Not big enough to have a technology department. That's the organization we design for, and the only one.",
  },
  {
    t: "One flat price on the thing we've priced.",
    b: `The visibility service is ${AEO_PRICE_PER_MONTH} a month for your first location, and ${AEO_EXTRA_LOCATION_PRICE_PER_MONTH} a month for each additional location. No setup fees, no hidden fees, no surprise line items. The rest is scoped with you, in writing, before any work starts.`,
  },
  {
    t: "A plan people actually follow.",
    b: "Twenty-two years in the Navy teaches you that the best plan is the one the crew can run at 2 a.m. without the person who wrote it. That is the standard for everything we hand you.",
  },
] as const;

const audience = [
  {
    role: "Development directors",
    body: "You need fewer hours researching supporters and more hours talking to them, with a first message that already sounds like your organization.",
  },
  {
    role: "Executive directors",
    body: "You need more gifts without more staff, and a straight answer on what AI should and shouldn't touch, in words you can repeat to the board.",
  },
  {
    role: "Board members",
    body: "You need a policy you can vote on with a clear conscience, and confidence that the organization isn't one screenshot away from a bad headline.",
  },
] as const;

const today = [
  {
    step: "Ask an AI about yourself.",
    body: "Open ChatGPT or Google and type \"[your cause] nonprofit in [your city].\" Read the answer. Notice who got named.",
  },
  {
    step: "Ask your staff one question.",
    body: "\"Which AI tools did you use this week?\" Don't scold. Just count. The number is probably higher than you think.",
  },
  {
    step: "Count your lapsed donors.",
    body: "Pull everyone who gave once and then stopped. That list is where RapportRadar starts, and it's usually longer than people expect.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: "/",
          name: "Kind Logic Group: donor tools and AI help for nonprofits",
          description:
            "RapportRadar, DonorSpotlight and AskReady donor and grant tools, plus AI-answer visibility and AI use policy, for mission-driven nonprofits.",
        })}
      />

      {/* ── Hero: full-bleed navy sheet, headline as the graphic, stat as an annotated figure ── */}
      <section className="relative bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="blueprint-grid-light grid-fade absolute inset-0" />
          <div className="absolute inset-y-0 right-0 w-2/3 bg-[radial-gradient(ellipse_at_100%_100%,rgba(212,154,61,0.16),transparent_60%)]" />
          {/* Traced on like a pen drawing the protractor, not faded in whole — the one place on
              the page where the compass motif gets to be the animation, not just the texture. */}
          <ArcSweep className="reveal-draw absolute -bottom-10 -right-10 h-[115%] w-auto max-w-none text-gold" strokeOpacity={0.32} />
        </div>

        <Container className="relative pb-24 pt-14 sm:pt-20 lg:pb-32 lg:pt-24">
          <Reveal>
            <SheetLabel index="01" tone="light">
              For nonprofit development teams
            </SheetLabel>
          </Reveal>

          {/* The one headline on the site that gets the sheet-wipe treatment — reserved for the
              actual first-impression moment, not applied uniformly everywhere. */}
          <Reveal delay={80} variant="reveal-wipe">
            <h1 className="mt-10 max-w-[13.5ch] text-[clamp(2.9rem,7.6vw,6.6rem)] font-semibold leading-[0.98] text-white">
              Spend the month <em className="italic text-gold">asking</em> donors, not researching them.
            </h1>
          </Reveal>

          <div className="mt-12 grid items-center gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-8">
            <Reveal delay={160} className="lg:col-span-6">
              <p className="max-w-xl text-lg leading-8 text-white/75 sm:text-xl sm:leading-9">
                Kind Logic Group builds donor and grant tools for nonprofits. RapportRadar works
                the supporters you already have and is piloting now. DonorSpotlight, coming soon,
                brings new likely donors every month, and AskReady finds grants that fit you every
                week. AI visibility and an AI policy course are there when you want them.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href={BOOKING_URL} size="lg">
                  Ask about the pilot
                </ButtonLink>
                <ButtonLink href={FREE_REPORT_URL} variant="outline-light" size="lg">
                  Check your AI visibility
                </ButtonLink>
              </div>
              <p className="mt-4 text-sm text-white/55">
                The visibility check is no obligation, and you can read it without talking to
                anyone first.
              </p>
            </Reveal>

            {/* A sample RapportRadar profile card. The supporter is made up, and says so. */}
            <Reveal delay={240} className="lg:col-span-6">
              <SampleProfile />
            </Reveal>
          </div>

          {/* Ruler strip: straddles the hero/next-section boundary. */}
          <div className="absolute inset-x-5 bottom-0 z-10 translate-y-1/2 sm:inset-x-8">
            <Reveal delay={320}>
              <div className="border border-vellum bg-white text-navy shadow-sheet">
                <TickRule className="text-navy/30" />
                {/* Each chip steps in on its own short beat instead of the whole strip fading in
                    as one block — cheap, fast (40ms apart), the kind of motion you feel more
                    than see. */}
                <ul
                  className="reveal-stagger flex flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4 text-[14px] font-semibold"
                  aria-label="What RapportRadar gives you"
                >
                  <li className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-text">
                    <Crosshair size={12} /> For every name
                  </li>
                  {["Best way to reach them", "Ready-to-send texts", "Ready-to-send emails", "A call script"].map((e) => (
                    <li key={e} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-navy" aria-hidden />
                      {e}
                    </li>
                  ))}
                  <li className="text-xs font-medium text-slate sm:ml-auto">your team decides what goes out</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── What changed: asymmetric split, the figure bleeds to the viewport edge ─────────── */}
      <section id="problem" className="pt-32 sm:pt-32 lg:pt-36">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-6 lg:pr-8">
              <SectionHeading
                index="02"
                eyebrow="What changed"
                title="The way people find you changed, and nobody sent a memo."
                lede={
                  <>
                    A retired teacher in Fort Collins types &ldquo;best local charities helping kids
                    read&rdquo; into Google. An AI summary appears at the top with three names in it.
                    She doesn&rsquo;t scroll. If you aren&rsquo;t one of the three, that gift goes
                    somewhere else, and you never find out it was on the table.
                  </>
                }
              />
            </Reveal>

            <Reveal delay={120} as="figure" variant="reveal-measure" className="lg:col-span-6">
              <div className="bleed-right relative border-y border-l border-vellum bg-white py-10 pl-7 pr-5 sm:pl-10 lg:py-14 lg:pl-14 lg:pr-20">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-text">
                  <Crosshair size={12} /> Measured
                </p>
                <p className="mt-4 font-display text-[clamp(5rem,10vw,9rem)] font-semibold leading-[0.9] text-navy">
                  <CountUp value={37} prefix="~" />
                  <span className="align-top text-[0.5em] text-gold-deep">%</span>
                </p>
                <Dimension className="mt-4 max-w-md text-navy/70" align="left">
                  fewer clicks to any website
                </Dimension>
                <p className="mt-4 max-w-md text-base leading-7 text-ink">
                  on Google searches where an AI Overview appears (2.4% vs. 3.8% click-through, Feb
                  2026).
                </p>
                <Cite source={STATS.aiOverviewClicks.source} url={STATS.aiOverviewClicks.url} />
                <p className="mt-6 max-w-md border-t border-vellum pt-5 text-[15px] leading-7 text-slate">
                  Put plainly: the people who reach your website are increasingly the ones an AI
                  decided to send. The rest never see a link.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Friction: three columns divided by hairlines, no boxes. */}
          <ol className="mt-20 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-navy/15">
            {friction.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 90} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-text">
                  <Crosshair size={12} /> Friction 0{i + 1}
                </p>
                <h3 className="mt-4 text-[24px] font-semibold leading-tight">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-ink">{f.body}</p>
                {"cite" in f && <Cite source={f.cite.sourceShort} url={f.cite.url} />}
              </Reveal>
            ))}
          </ol>

          {/* A second CTA, a short trip down from the hero: the AI visibility check answers the
              question this section raises. */}
          <Reveal delay={100}>
            <div className="mt-16 flex flex-col items-start gap-5 border-t border-navy/15 pt-10 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-[15px] leading-7 text-slate">
                You don&rsquo;t have to guess whether AI tools name you. The AI visibility check
                shows what {AI_ENGINES.length} of them say about your organization right now, with
                no obligation.
              </p>
              <ButtonLink href={FREE_REPORT_URL} size="lg" className="shrink-0">
                Check your AI visibility
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── Three things you can do today: moved up so the first useful step comes early ──── */}
      <section id="today" className="scroll-mt-24 pt-20 lg:pt-28">
        <Container>
          <TickRule className="text-navy/40" />
          <div className="grid gap-12 pt-14 lg:grid-cols-12 lg:gap-8 lg:pt-20">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                index="03"
                eyebrow="Three things you can do today"
                title="Before you spend a dime with anyone, try these."
                lede="Each one takes less time than your next staff meeting. If the answers make you a little uneasy, that is the point, and we can help with the rest."
              />
            </Reveal>
            <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
              <ol className="border-t border-navy/25 pt-8">
                {today.map((t, i) => (
                  <li key={t.step} className="relative grid grid-cols-[44px_1fr] gap-5 pb-9 last:pb-0">
                    {i < today.length - 1 && <span className="absolute bottom-0 left-[17px] top-9 w-px bg-navy/20" aria-hidden />}
                    <Pivot size={36} tone={i === 2 ? "gold" : "navy"}>{i + 1}</Pivot>
                    <div className="pt-1">
                      <h3 className="font-sans text-lg font-semibold text-navy">{t.step}</h3>
                      <p className="mt-1 text-[15px] leading-7 text-ink">{t.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── Service ladder: a plan drawn on a sheet, stages stepped down a rail ───────────── */}
      <section id="how-we-help" className="scroll-mt-24 pb-8 pt-24 lg:pt-32">
        <Container>
          <Reveal>
            <div className="bleed-left relative border border-navy/15 bg-white shadow-sheet">
              <div className="blueprint-grid grid-fade pointer-events-none absolute inset-0" aria-hidden />
              <CornerMarks className="text-navy/50" inset={10} />

              <div className="relative px-6 py-14 sm:px-12 lg:px-20 lg:py-20">
                {/* Title block, as on a drawing. */}
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                  <SectionHeading
                    index="04"
                    eyebrow="How we help"
                    title="Three ways to raise more first. Three add-ons when you're ready."
                    lede="Start where the money already is: the supporters who gave before. Add AI visibility, an AI policy or an audit when they'd help."
                    className="max-w-3xl"
                  />
                  <dl className="hidden shrink-0 grid-cols-3 gap-px border border-navy/20 bg-navy/20 text-[11px] font-bold uppercase tracking-[0.16em] sm:grid lg:grid-cols-1">
                    {[
                      ["Sheet", "03 of 07"],
                      ["Scale", "1 : 1"],
                      ["Drawn for", "Nonprofits"],
                    ].map(([k, v]) => (
                      <div key={k} className="bg-white px-3 py-2">
                        <dt className="text-slate">{k}</dt>
                        <dd className="mt-0.5 text-navy">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <ol className="mt-14 lg:mt-20">
                  {ladder.map((item, i) => {
                    const first = i === 0;
                    const last = i === ladder.length - 1;
                    const muted = item.tone === "muted";
                    return (
                      <li key={item.step} className={`relative grid gap-5 py-10 lg:grid-cols-[56px_1fr] lg:gap-8 lg:py-12 ${indent[i]}`}>
                        <div className="relative hidden lg:block" aria-hidden>
                          {i > 0 && <span className="absolute -left-16 top-0 h-px w-16 bg-navy/25" />}
                          {i > 0 && <span className="absolute left-[22px] top-0 h-3 w-px bg-navy/25" />}
                          <Pivot tone={item.tone} dashed={muted} className={i > 0 ? "mt-3" : ""}>
                            {item.step}
                          </Pivot>
                          {!last && <span className={`absolute left-[22px] w-px bg-navy/25 ${i > 0 ? "top-[56px]" : "top-11"} -bottom-24`} />}
                        </div>
                        <span
                          className="outline-numeral pointer-events-none absolute right-0 top-6 hidden select-none font-display text-[150px] font-semibold leading-none xl:block"
                          aria-hidden
                        >
                          {item.step}
                        </span>
                        <div className="relative max-w-2xl">
                          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-text">
                            <span className="lg:hidden">
                              <Pivot size={28} tone={item.tone} dashed={muted} className="text-[11px]">
                                {item.step}
                              </Pivot>
                            </span>
                            <span className="whitespace-nowrap">Stage {item.step}</span>
                            <span className="h-px w-5 bg-navy/25" aria-hidden />
                            <span
                              className={
                                muted
                                  ? "text-slate"
                                  : item.tone === "teal"
                                    ? "text-teal"
                                    : item.tone === "coral"
                                      ? "text-coral-text"
                                      : ""
                              }
                            >
                              {item.kicker}
                            </span>
                          </p>
                          <h3 className="mt-4 text-[30px] font-semibold leading-tight sm:text-[36px]">{item.name}</h3>
                          <p className="mt-1.5 text-sm font-semibold tabular-nums text-slate">{item.price}</p>
                          <p className="mt-5 text-[16px] leading-8 text-ink">{item.body}</p>
                          <div className="mt-6">
                            {first ? (
                              <ButtonLink href={item.cta.href}>{item.cta.label}</ButtonLink>
                            ) : (
                              <ButtonLink href={item.cta.href} variant="ghost" external={/^(https?:|mailto:)/.test(item.cta.href)}>
                                {item.cta.label}
                              </ButtonLink>
                            )}
                          </div>
                        </div>
                        {!last && <span className="absolute inset-x-0 bottom-0 h-px bg-navy/10 lg:hidden" aria-hidden />}
                      </li>
                    );
                  })}
                </ol>

                <p className="mt-6 max-w-2xl text-sm text-slate">
                  Details, what you get, and who each one is for:{" "}
                  <Link href="/services" className="font-semibold text-navy underline decoration-gold underline-offset-4">
                    How we help
                  </Link>
                  . The one set price is on the{" "}
                  <Link href="/pricing" className="font-semibold text-navy underline decoration-gold underline-offset-4">
                    pricing page
                  </Link>
                  . AI assistants for staff are on the roadmap too.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── Why KLG: navy panel; the 7% figure hangs over its bottom edge ─────────────────── */}
      <section id="why-klg" className="mt-20 lg:mt-28">
        <div className="relative bg-navy text-white">
          <div className="blueprint-grid-light grid-fade pointer-events-none absolute inset-0" aria-hidden />
          <Container className="relative pt-20 lg:pb-px lg:pt-28">
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
              <Reveal className="lg:col-span-6">
                <SectionHeading
                  tone="light"
                  index="05"
                  eyebrow="Why Kind Logic Group"
                  title="You don't need another deck."
                  lede={
                    <>
                      Plenty of consultants will study your organization, present findings, and
                      leave you a PDF. The PDF goes in a folder. The folder goes in a drawer. We
                      built the firm around a different rule: everything we sell is something you
                      run. A donor list your team can work the same day. A report that shows up
                      every month. A policy your board votes on. If it can&rsquo;t be used on a
                      Tuesday, we
                      don&rsquo;t offer it.
                    </>
                  }
                />
              </Reveal>

              <ol className="border-t border-white/15 lg:col-span-5 lg:col-start-8">
                {principles.map((p, i) => (
                  <Reveal as="li" key={p.t} delay={i * 80} className="grid grid-cols-[44px_1fr] border-b border-white/15 py-6">
                    <span className="font-display text-lg font-bold tabular-nums text-gold" aria-hidden>
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-[20px] font-semibold leading-snug text-white">{p.t}</h3>
                      <p className="mt-2 text-[15px] leading-7 text-white/70">{p.b}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>

            {/* Overhanging figure: white sheet that crosses into the next section. */}
            <Reveal delay={120} as="figure" className="relative z-10 mt-16 lg:-mb-24 lg:mt-20 lg:max-w-3xl">
              <div className="relative border-t-2 border-gold bg-white p-7 text-navy shadow-sheet sm:p-10">
                <CornerMarks className="text-navy/30" inset={8} />
                <div className="grid items-end gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
                  <p className="font-display text-[7rem] font-semibold leading-[0.9] sm:text-[8.5rem]">
                    7<span className="align-top text-[0.5em] text-gold-deep">%</span>
                  </p>
                  <div>
                    <Dimension className="text-navy/70" align="left">
                      report major gains toward their mission from AI
                    </Dimension>
                    <p className="mt-3 text-base leading-7 text-ink">
                      even though 92% use it. A tool is not a strategy. The gap between those two
                      numbers is where most of the money goes.
                    </p>
                    <Cite source={STATS.adoptionVsImpact.source} url={STATS.adoptionVsImpact.url} />
                  </div>
                </div>
              </div>
            </Reveal>
            <div className="h-16 lg:hidden" aria-hidden />
          </Container>
        </div>
      </section>

      {/* ── Who we serve: by role, not by a revenue bracket ─────────────────────────────────── */}
      <section id="who-we-serve" className="pt-20 lg:pt-44">
        <Container>
          <Reveal>
            <SectionHeading
              index="06"
              eyebrow="Who we serve"
              title="Nonprofits in the in-between."
              lede="Big enough to have a donor list worth working. Not so large you already have a research team and a technology department of your own. In between is where a small firm can change the most with the least."
            />
          </Reveal>

          <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {audience.map((a, i) => (
              <Reveal as="li" key={a.role} delay={i * 90} className="border-t border-navy/25 pt-5">
                <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.18em] text-navy">{a.role}</h3>
                <p className="mt-3 text-[15px] leading-7 text-ink">{a.body}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={200}>
            <p className="mt-12 max-w-3xl text-[15px] leading-7 text-slate">
              Not sure you fit? A short call is enough to tell you honestly. If
              we&rsquo;re not the right help, we&rsquo;ll say so and point you somewhere useful.{" "}
              <a href={BOOKING_URL} target="_blank" rel="noopener" className="font-semibold text-navy underline decoration-gold underline-offset-4">
                Book a call
              </a>
              .
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ── Why now: a tick rule separates it, not a colour change ─────────────────────────── */}
      <section id="why-now" className="mt-20 lg:mt-28">
        <Container>
          <TickRule className="text-navy/40" />
          <div className="grid gap-14 pt-14 lg:grid-cols-12 lg:gap-8 lg:pt-20">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                index="07"
                eyebrow="Why now"
                title="The cost of waiting is quiet."
                lede="Nothing breaks. No error message. A lapsed donor just stays lapsed, and a new one gives somewhere else. Meanwhile funders have started asking about AI governance in the application itself."
              />
            </Reveal>
            <Reveal delay={120} className="lg:col-span-6 lg:col-start-7 lg:pt-16">
              <blockquote className="border-l-2 border-coral pl-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-coral-text">Already in the fine print</p>
                <p className="mt-3 text-[15px] leading-7 text-ink">{STATS.gatesRequirement.claim}</p>
                <Cite source={STATS.gatesRequirement.source} url={STATS.gatesRequirement.url} />
              </blockquote>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href={BOOKING_URL}>Ask about the pilot</ButtonLink>
                <ButtonLink href="/services" variant="ghost">
                  Or read how it works first
                </ButtonLink>
              </div>
            </Reveal>

          </div>
        </Container>
      </section>

      {/* ── Closing CTA: the arc returns, type does the work ────────────────────────────────── */}
      <section className="relative mt-24 overflow-hidden border-t border-navy/15 bg-cream-2 lg:mt-32">
        <ArcSweep className="pointer-events-none absolute -bottom-16 -right-16 h-[120%] w-auto max-w-none text-navy" strokeOpacity={0.14} />
        <Container className="relative py-20 lg:py-28">
          <Reveal>
            <SheetLabel index="08">Start small, start today</SheetLabel>
            <h2 className="mt-8 max-w-[16ch] text-[40px] font-semibold leading-[1.02] sm:text-[52px] lg:text-[68px]">
              Start with the donors who <em className="italic text-gold-deep">already</em> said yes.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate">
              RapportRadar is piloting now. Book a 30-minute call and we&rsquo;ll walk through
              how it would work on your list. If you&rsquo;d rather start smaller, the AI
              visibility check is no obligation and you can read it on your own.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={BOOKING_URL} size="lg">
                Book a 30-minute call
              </ButtonLink>
              <ButtonLink href={FREE_REPORT_URL} variant="secondary" size="lg">
                Check your AI visibility
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="contact" className="scroll-mt-24 pb-24 pt-20 lg:pt-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <SectionHeading
                index="09"
                eyebrow="Or skip the call"
                title="Write to us directly."
                lede="Name, email, what's on your mind. We reply by email within one business day, or by text if you'd rather hear it there."
              />
            </Reveal>
            <Reveal delay={100} className="lg:col-span-8">
              <div className="rounded-[3px] border border-navy/15 bg-vellum/40 p-6 sm:p-9">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
