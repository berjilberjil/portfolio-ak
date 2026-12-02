import { apiPost, bulkpeDemos } from "@/lib/content";
import { LinkedInPost, LoopVideo, YouTubeLoop } from "./live-media";

export default function Proof() {
  return (
    <section
      id="proof"
      aria-labelledby="proof-title"
      className="py-24 md:py-32"
    >
      <div className="wrap">
        <h2 id="proof-title" className="sr-only">
          Work at Bulkpe
        </h2>

        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,504px)] lg:gap-20">
          <figure>
            <blockquote
              className="font-display text-[clamp(2rem,4.6vw,4.25rem)] leading-[1]"
              style={{ fontVariationSettings: '"wdth" 85, "wght" 760' }}
            >
              <p>
                <span className="text-cobalt">&ldquo;</span>Integrating
                Bulkpe&apos;s APIs just became simple. No, not just simple.
                Deadly simple.
                <span className="text-cobalt">&rdquo;</span>
              </p>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mint font-display text-ink"
                style={{ fontVariationSettings: '"wght" 800' }}
                aria-hidden="true"
              >
                SN
              </span>
              <span>
                <span className="block font-medium">Sathya Narayanan</span>
                <span className="block text-ink-soft">Co-founder, Bulkpe</span>
              </span>
            </figcaption>
            <p className="mt-8 max-w-[30rem] leading-relaxed text-ink-soft">
              `` That&apos;s his post, live from LinkedIn. It&apos;s about the
              API playground I built: developers try Bulkpe&apos;s APIs in the
              browser and copy client code in 40+ languages.
            </p>
          </figure>

          <LinkedInPost
            src={apiPost.embed}
            title="Sathya Narayanan's LinkedIn post about the Bulkpe API playground"
          />
        </div>

        <div className="mt-24 md:mt-32">
          <h3
            className="font-display text-2xl md:text-3xl"
            style={{ fontVariationSettings: '"wdth" 110, "wght" 760' }}
          >
            Also shipped at Bulkpe
          </h3>
          <ul className="mt-8 grid gap-x-10 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
            {bulkpeDemos.map((d) => (
              <li key={d.title}>
                {d.media.kind === "youtube" ? (
                  <YouTubeLoop id={d.media.id} title={`${d.title} demo`} />
                ) : (
                  <LoopVideo
                    src={d.media.src}
                    poster={d.media.poster}
                    fallbackEmbed={d.media.fallbackEmbed}
                    title={`${d.title} demo`}
                  />
                )}
                <h4
                  className="font-display mt-6 text-2xl"
                  style={{ fontVariationSettings: '"wdth" 100, "wght" 760' }}
                >
                  {d.title}
                </h4>
                <p className="mt-2 max-w-[34rem] leading-relaxed text-ink-soft">
                  {d.text}
                </p>
                {d.credit && (
                  <p className="mt-2 text-sm text-ink-soft">{d.credit}</p>
                )}
                <a
                  href={d.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block font-medium text-cobalt underline decoration-2 underline-offset-4 hover:decoration-4"
                >
                  {d.linkLabel}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
