import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/Buttons";
import { ArcSweep, CornerMarks, Crosshair, SheetLabel, TickRule } from "@/components/Drafting";
import { JsonLd } from "@/components/JsonLd";
import { LastUpdated } from "@/components/LastUpdated";
import { Reveal } from "@/components/Reveal";
import { Cite, Container, SectionHeading } from "@/components/Section";
import {
  AUDIENCE,
  BOOKING_URL,
  BRAND_NAME,
  FREE_REPORT_URL,
  HOME_CITY,
  HOME_STATE,
  SERVICE_AREA,
} from "@/lib/config";
import { webPageSchema } from "@/lib/schema";
import { STATS } from "@/lib/stats";

const TITLE = `About ${BRAND_NAME}: AI consulting for nonprofits, based in Longmont, Colorado`;
const DESCRIPTION = `Kind Logic Group is a consulting firm in Longmont, Colorado, founded by Veterans Community Project co-founder Mark Solomon, that helps ${AUDIENCE} use AI so more of every donor dollar reaches the mission. Serving the Front Range in person and the United States remotely.`;

const VCP_URL = "https://vcp.org/about-vcp/";
const AWARD_URL = "https://kcrar.com/mark-solomon-selected-as-national-good-neighbor-award-winner";

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/about" },
};

const checks = [
  ["AI search tools can reach the site", "robots.txt allows every major AI search crawler"],
  ["One clear web address", "every page declares one canonical URL"],
  ["Homepage title says what we do", "it does not start with “Home”"],
  ["Key pages updated in the last year", "a visible last-updated date, mirrored in the page metadata"],
  ["About page states mission and service area", "this page, in plain text"],
  ["City or service area written on the site", `${HOME_CITY}, ${HOME_STATE}, in the footer of every page`],
  ["Nonprofit status shown", "not applicable: we are a for-profit firm that serves nonprofits"],
  ["AI models may learn from the site", "training crawlers are allowed; we would like to be found"],
  ["Who is behind it", "the founder, his record and links you can check, on this page"],
  ["Machine-readable labels are clean", "Organization schema with its founder named, validated"],
] as const;

const principles = [
  {
    t: "We try it at Mark's own nonprofit first.",
    b: "Before KLG offers a tool to anyone, it runs at Veterans Community Project, with real donors and a real board paying attention. If it isn't good enough for them, you never see it.",
  },
  {
    t: "Your donor list is not our product.",
    b: "We never sell your data. Contact lists for our donor tools are deleted within 24 hours of processing, unless you choose to keep the results for 30, 45 or 60 days. The details are in our privacy policy.",
  },
  {
    t: "Plain English, always.",
    b: "If a sentence needs a glossary, we rewrite the sentence. Reports and policies are written for an executive director on a Tuesday afternoon, not for a technologist.",
  },
  {
    t: "Honest about what nobody controls.",
    b: "AI answers change weekly and nobody controls them fully, including us. We tell you what we can move, what we can't, and how we'll both know the difference.",
  },
  {
    t: "Nonprofits only.",
    b: "We don't split attention between sectors. The questions a food bank's donors ask an AI are different from the questions a dentist's patients ask, and we only study the first kind.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/about", name: TITLE, description: DESCRIPTION, type: "AboutPage" })} />

      {/* Mission and service area, in crawlable text, first. The logo is pinned to the sheet. */}
      <section className="relative overflow-hidden">
        <div className="blueprint-grid grid-fade pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative grid gap-14 pb-20 pt-16 sm:pt-20 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-24">
          <Reveal className="lg:col-span-7">
            <SheetLabel index="A-01">About Kind Logic Group</SheetLabel>
            <h1 className="mt-8 max-w-[16ch] text-[40px] font-semibold leading-[1.02] sm:text-[54px] lg:text-[66px]">
              We didn&rsquo;t discover nonprofits last Tuesday.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate sm:text-xl sm:leading-9">
              {BRAND_NAME} was started by Mark Solomon, who co-founded a nonprofit, helped raise more
              than $1.5 million for it, and still remembers every budget meeting. We build donor tools
              for {AUDIENCE} and help them use AI in ways they can explain to a board, defend to a
              funder, and run without us. More of every donor dollar should reach the mission.
              That&rsquo;s the whole company. We are based in {HOME_CITY},{" "}
              {HOME_STATE}. We work with nonprofits along {SERVICE_AREA} in person and across the
              United States remotely.
            </p>
          </Reveal>
          <Reveal delay={150} as="figure" className="justify-self-center lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            <div className="relative p-6">
              <CornerMarks className="text-navy/60" />
              <Image
                src="/brand/klg-logo.png"
                alt="Kind Logic Group logo: a drafting compass over the words Kind Logic Group, AI for mission-driven organizations"
                width={320}
                height={320}
                sizes="(max-width: 640px) 70vw, 320px"
                className="h-auto w-[240px] mix-blend-multiply sm:w-[300px]"
              />
            </div>
            <figcaption className="mt-3 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-slate">
              Fig. 1 &mdash; the mark
            </figcaption>
          </Reveal>
        </Container>
      </section>

      {/* Founder: asymmetric, the heading column narrow and the text wide. */}
      <section id="founder" className="scroll-mt-24">
        <Container>
          <TickRule className="text-navy/40" />
          <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
            <Reveal className="lg:col-span-4">
              <SectionHeading index="A-02" eyebrow="Meet the founder" title="Mark Solomon has sat on your side of the table." />
            </Reveal>
            <Reveal delay={120} className="lg:col-span-7 lg:col-start-6">
              <div className="space-y-6 text-[17px] leading-8 text-ink">
                <p>
                  In 2016, Mark and a group of fellow Veterans started{" "}
                  <a href={VCP_URL} target="_blank" rel="noopener" className="font-semibold text-navy underline decoration-gold underline-offset-4">
                    Veterans Community Project
                  </a>{" "}
                  in Kansas City to get homeless Veterans off the street and into homes of their own.
                  Today VCP serves Veterans in seven cities across six states. Mark helped raise more
                  than $1.5 million along the way, and the National Association of REALTORS&reg; named
                  him a{" "}
                  <a href={AWARD_URL} target="_blank" rel="noopener" className="font-semibold text-navy underline decoration-gold underline-offset-4">
                    2019 national Good Neighbor Award winner
                  </a>{" "}
                  for that work.
                </p>
                <p>
                  So when we talk about donor lists, grant deadlines, a board that wants answers and a
                  staff that is already stretched thin, it isn&rsquo;t theory. He has sat in those
                  meetings. A few of them could have been an email.
                </p>
                <p>
                  He has also served more than twenty years in the U.S. military, including a combat
                  deployment to Iraq, and is still serving in the Navy. Most of what carries over is
                  not dramatic. Checklists beat heroics. And a plan only counts if the newest person
                  can run it at 2 a.m. without the person who wrote it.
                </p>
                <p>
                  Add more than twenty years as a licensed real estate agent, which is mostly the art
                  of asking people for a big decision kindly. Development directors will recognize the
                  skill. Through his small-business practice, Solo Business Dude, he also builds the
                  AI automation and AI phone agents he now brings to nonprofits.
                </p>
              </div>
              <p className="mt-6 text-xs leading-5 text-slate">
                Mention of military service does not mean the Department of the Navy or the
                Department of Defense endorses Kind Logic Group.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Why KLG exists: the reason, with the measured gap. */}
      <section id="why-we-exist" className="scroll-mt-24">
        <Container>
          <TickRule className="text-navy/40" />
          <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
            <Reveal className="lg:col-span-4">
              <SectionHeading index="A-03" eyebrow="Why KLG exists" title="Your donors are already asking AI about you. Nobody told the AI your side." />
            </Reveal>
            <Reveal delay={120} className="lg:col-span-7 lg:col-start-6">
              <div className="space-y-6 text-[17px] leading-8 text-ink">
                <p>
                  Across the nonprofit world, Mark kept seeing the same two things at once. Staff were
                  quietly using AI to get through the day, sometimes with donor information in tools
                  nobody had approved. And donors had started asking AI which charities to support,
                  while the answers often named someone else.
                </p>
              </div>
              {/* Three measurements in a row, annotated, not boxed. */}
              <ul className="mt-10 grid grid-cols-3 gap-4 border-t border-navy/25 pt-6 sm:gap-8">
                {[
                  [STATS.aiUse.figure, "of nonprofit staff and executives surveyed use AI"],
                  [STATS.shadowAi.figure, "use it outside their organization's guidance"],
                  [STATS.riskPlan.figure, "of executives have a plan for the risk"],
                ].map(([n, l]) => (
                  <li key={l}>
                    <p className="font-display text-[40px] font-semibold leading-none text-navy sm:text-[52px]">{n}</p>
                    <p className="mt-2 text-[13px] leading-5 text-slate">{l}</p>
                  </li>
                ))}
              </ul>
              <Cite source={STATS.aiUse.source} url={STATS.aiUse.url} />
              <Cite source={STATS.riskPlan.source} url={STATS.riskPlan.url} />
              <div className="mt-8 space-y-6 text-[17px] leading-8 text-ink">
                <p>
                  The big AI companies are now building real tools for nonprofits. That&rsquo;s good
                  news. But somebody still has to set them up, write the rules, train the staff and
                  make sure donors can actually find you. Big consulting firms charge big-company
                  prices for that, and most nonprofits can&rsquo;t, and shouldn&rsquo;t, spend donor
                  money that way.
                </p>
                <p>
                  Every dollar that goes to a process that could have been simpler is a dollar that did
                  not reach the person the organization exists for. Kind Logic Group closes that gap one
                  organization at a time, in plain English, at a price a development budget can live
                  with.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* How we work: navy, numbered ledger with hairlines. */}
      <section className="relative bg-navy text-white">
        <div className="blueprint-grid-light grid-fade pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                tone="light"
                index="A-04"
                eyebrow="Why you can trust us with this"
                title="Trust is earned in small, boring ways. Here are ours."
                lede="We are not a technology company. We are a consulting firm that happens to know how the technology works, and we handle your donors the way we handle our own."
              />
            </Reveal>
            <ol className="border-t border-white/15 lg:col-span-6 lg:col-start-7">
              {principles.map((p, i) => (
                <Reveal as="li" key={p.t} delay={i * 90} className="grid grid-cols-[52px_1fr] border-b border-white/15 py-7">
                  <span className="font-display text-xl font-bold tabular-nums text-gold" aria-hidden>
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-[22px] font-semibold leading-snug text-white">{p.t}</h3>
                    <p className="mt-2 text-[15px] leading-7 text-white/70">{p.b}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Held to our own standard: an inspection sheet. */}
      <section id="our-own-checks" className="scroll-mt-24">
        <Container className="py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <SectionHeading
                index="A-05"
                eyebrow="Our own homework"
                title="This site is held to the same checks we score clients on."
                lede="It would be odd to sell AI visibility from a website that AI tools couldn't read. Here is how this site does against the readiness list in our own reports."
              />
              <LastUpdated className="mt-6" />
            </Reveal>
            <Reveal delay={120} className="lg:col-span-8">
              <div className="relative border border-navy/20 bg-white">
                <CornerMarks className="text-navy/50" inset={6} />
                <div className="flex items-center justify-between border-b border-navy/20 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-navy sm:px-6">
                  <span className="flex items-center gap-2">
                    <Crosshair size={12} className="text-gold-text" /> Readiness inspection
                  </span>
                  <span className="text-slate">{checks.length} items</span>
                </div>
                <ol>
                  {checks.map(([label, note], i) => {
                    const na = note.startsWith("not applicable");
                    return (
                      <li key={label} className="grid grid-cols-[40px_1fr_auto] items-start gap-4 border-b border-navy/10 px-5 py-4 last:border-b-0 sm:px-6">
                        <span className="pt-0.5 font-display text-sm font-bold tabular-nums text-slate" aria-hidden>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <p className="font-semibold text-navy">{label}</p>
                          <p className="text-sm leading-6 text-slate">{note}</p>
                        </div>
                        <span
                          className={`mt-0.5 border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] ${
                            na ? "border-slate/40 text-slate" : "border-teal text-teal"
                          }`}
                        >
                          {na ? "N/A" : "Pass"}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-t border-navy/15 bg-cream-2">
        <ArcSweep className="pointer-events-none absolute -bottom-16 -right-16 h-[120%] w-auto max-w-none text-navy" strokeOpacity={0.14} />
        <Container className="relative py-16 lg:py-24">
          <Reveal>
            <h2 className="max-w-[18ch] text-[36px] font-semibold leading-[1.05] sm:text-[48px]">Find out what AI tells your donors before they do.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate">
              The AI visibility check runs these same checks on your site, plus what the AI tools
              actually say about you. It&rsquo;s no obligation, and it takes less nerve than a board
              meeting.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={FREE_REPORT_URL} size="lg">
                Check your AI visibility
              </ButtonLink>
              <ButtonLink href={BOOKING_URL} variant="secondary" size="lg">
                Book a 30-minute call
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
