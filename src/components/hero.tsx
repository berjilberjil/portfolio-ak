import StretchWord from "./stretch-word";
import ClockGame from "./clock-game";
import { EMAIL } from "@/lib/content";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col pb-14 pt-24 md:pt-28">
      <div className="wrap">
        <p className="flex items-center gap-2 text-sm text-ink-soft">
          <span className="animate-blink inline-block h-2.5 w-2.5 rounded-full bg-mint" aria-hidden="true" />
          Open to full-time roles and freelance work
        </p>
        <h1
          aria-label="Aakash S"
          className="font-display mt-3 text-[clamp(4.5rem,25vw,21rem)] leading-[0.82] text-ink"
        >
          <StretchWord text="Aakash" />
        </h1>
      </div>

      <div className="wrap mt-8 grid items-start gap-10 md:mt-10 lg:grid-cols-[1.15fr_minmax(0,420px)] lg:gap-16">
        <div className="max-w-[40rem] lg:pt-4">
          <p
            className="font-display text-balance text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.02]"
            style={{ fontVariationSettings: '"wdth" 92, "wght" 720' }}
          >
            I build apps, web products and games, front to back.
          </p>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
            Flutter on mobile and web, Next.js and React for the browser, Node.js behind
            them. Shipped fintech products at Bulkpe, multiplayer games for Telegram
            and a learning app for students.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-ink px-6 py-3 font-medium text-paper transition-transform hover:-translate-y-0.5"
            >
              See my work
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-full border-2 border-ink px-6 py-3 font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              Email me
            </a>
          </div>
        </div>

        <ClockGame />
      </div>
    </section>
  );
}
