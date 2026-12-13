import { CornerMarks, Crosshair } from "@/components/Drafting";

// A sample RapportRadar supporter profile for the hero. The supporter is made up, and the card
// says so: the homepage must not show a real donor or claim a result before the pilot has one.
const rows = [
  ["Best way to reach", "Text, weekday evenings"],
  ["Tone", "Warm and brief"],
  ["Last gift", "Spring appeal, two years ago"],
  ["Ready for you", "2 texts, 2 emails, 1 call script"],
] as const;

export function SampleProfile() {
  return (
    <figure className="relative mx-auto w-full max-w-md">
      <div className="relative border border-white/20 bg-white p-6 text-navy shadow-sheet sm:p-8">
        <CornerMarks className="text-navy/30" inset={8} />
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-text">
          <Crosshair size={12} /> RapportRadar profile
        </p>
        <p className="mt-4 font-display text-[32px] font-semibold leading-tight">Jordan Example</p>
        <p className="text-sm text-slate">Lapsed supporter</p>
        <dl className="mt-6 divide-y divide-navy/10 border-y border-navy/15">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[1fr_1.2fr] gap-4 py-3 text-[14px]">
              <dt className="font-semibold text-slate">{k}</dt>
              <dd className="text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 border-l-2 border-gold pl-4 text-[15px] italic leading-7 text-ink">
          &ldquo;Hi Jordan, it&rsquo;s been a while. I wanted you to hear first what your spring
          gift helped make possible&hellip;&rdquo;
        </p>
      </div>
      <figcaption className="mt-3 text-center text-xs text-white/55">
        Sample only. Jordan is made up.
      </figcaption>
    </figure>
  );
}
