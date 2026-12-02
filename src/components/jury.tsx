import StretchHeading from "./stretch-heading";
import { LinkedInPost } from "./live-media";
import { juryPosts, juryQuote } from "@/lib/content";

export default function Jury() {
  return (
    <section
      id="jury"
      aria-labelledby="jury-title"
      className="overflow-hidden bg-paper-2 pb-28 pt-20 md:pb-36 md:pt-28"
    >
      <div className="wrap">
        <StretchHeading id="jury-title" lines={["On the", "jury"]} />

        <div className="mt-12 grid items-start gap-12 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-20">
          <p className="max-w-[34rem] text-lg leading-relaxed text-ink-soft">
            I also judge student hackathons for Bulkpe. In August 2026 I sat on the panel
            for two of them: a 24-hour build at St. Joseph&apos;s College of Engineering, and
            FinBehaviour at Shiv Nadar University, where teams worked on fraud, money habits
            and safer fintech.
          </p>

          <figure className="relative rotate-[-1.5deg] rounded-[6px] bg-sun p-7 shadow-[0_26px_40px_-26px_rgba(21,23,61,0.55)] md:p-9">
            <span
              className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-[2deg] bg-white/60"
              aria-hidden="true"
            />
            <blockquote>
              <p className="text-lg leading-relaxed text-ink">{juryQuote.text}</p>
            </blockquote>
            <figcaption className="mt-6 text-sm text-ink">
              <span className="block font-medium">{juryQuote.name}</span>
              <span className="block text-ink/70">{juryQuote.role}</span>
            </figcaption>
          </figure>
        </div>

        <ul
          className="-mx-4 mt-16 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-4 md:mt-20 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0"
          aria-label="LinkedIn posts from the hackathons"
        >
          {juryPosts.map((p) => (
            <li key={p.href} className="w-[86%] shrink-0 snap-start sm:w-[24rem] lg:w-auto">
              <p
                className="font-display text-xl"
                style={{ fontVariationSettings: '"wdth" 105, "wght" 760' }}
              >
                {p.event}
              </p>
              <p className="mt-1 text-sm text-ink-soft">{p.where}</p>
              <div className="mt-4">
                <LinkedInPost src={p.embed} title={`${p.note}, on LinkedIn`} height={600} />
              </div>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-cobalt underline decoration-2 underline-offset-4 hover:decoration-4"
              >
                {p.note}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
