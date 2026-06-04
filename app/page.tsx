import type { CSSProperties } from "react";

type Track = {
  n: string;
  name: string;
  line: string;
  body: string;
  accent: "red" | "navy";
};

const tracks: Track[] = [
  {
    n: "01",
    name: "Actor’s Hope",
    line: "For those who become.",
    body: "Workshops, audition prep and on-camera training — and roles that find the right faces.",
    accent: "red",
  },
  {
    n: "02",
    name: "Director’s Hope",
    line: "For those who envision.",
    body: "Mentorship, set experience, and the craft of leading a story from the page to the screen.",
    accent: "navy",
  },
  {
    n: "03",
    name: "Producer’s Hope",
    line: "For those who build.",
    body: "From green-light to delivery — funding, scheduling, and the business of cinema.",
    accent: "red",
  },
  {
    n: "04",
    name: "Writer Hope",
    line: "For those who imagine.",
    body: "Story labs, script consults, and a room where the page comes first.",
    accent: "navy",
  },
];

const colorBars = [
  "#bcbcbc",
  "#d8c84d",
  "#4ec8c8",
  "#4eb74e",
  "#c54bb8",
  "#cc1f2d",
  "#3b5bc9",
];

export default function Page() {
  return (
    <main className="relative">
      {/* TOP BAR */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-3 overflow-hidden rounded-[2px] ring-1 ring-navy/15">
            {colorBars.map((c) => (
              <span
                key={c}
                className="block h-3 w-2.5"
                style={{ background: c }}
              />
            ))}
          </div>
          <span className="mono text-[10.5px] text-ink/70">
            Hope Universal — India · Est. MMXXVI
          </span>
        </div>
        <div className="mono flex items-center gap-2 text-[10.5px] text-ink/70">
          <span className="blink inline-block h-1.5 w-1.5 rounded-full bg-red" />
          <span>Now in Pre-Production</span>
        </div>
      </header>

      {/* HERO */}
      <section className="relative mx-auto w-full max-w-[1440px] px-6 pb-20 pt-10 sm:px-10 sm:pt-14">
        <div className="mono mb-10 flex items-center gap-3 text-[11px] text-ink/60 rise">
          <span className="h-px w-10 bg-ink/40" />
          <span>Reel 01 — A Films Company</span>
        </div>

        {/* Big wordmark */}
        <div className="rise rise-100" aria-label="Hope Universal">
          <h1
            className="display text-navy"
            style={
              {
                fontSize: "clamp(5.5rem, 22vw, 19rem)",
                letterSpacing: "-0.045em",
                lineHeight: 0.86,
              } as CSSProperties
            }
            aria-hidden
          >
            H
            <span
              className="play-o"
              style={
                {
                  width: "0.78em",
                  height: "0.78em",
                } as CSSProperties
              }
            >
              <svg
                viewBox="0 0 100 100"
                className="block h-full w-full"
                role="presentation"
              >
                <circle cx="50" cy="50" r="48" fill="var(--color-red)" />
                <polygon
                  className="play-tri"
                  points="40,26 40,74 74,50"
                  fill="var(--color-paper)"
                />
              </svg>
            </span>
            PE
          </h1>

          <div
            className="display text-red"
            style={
              {
                fontSize: "clamp(2rem, 7.5vw, 5.7rem)",
                letterSpacing: "0.045em",
                lineHeight: 1,
                marginTop: "0.1em",
              } as CSSProperties
            }
            aria-hidden
          >
            UNIVERSAL
          </div>
          <span className="sr-only">Hope Universal</span>
        </div>

        {/* Tagline */}
        <p
          className="mt-12 max-w-2xl text-navy/95 rise rise-300"
          style={{
            fontSize: "clamp(1.2rem, 1.8vw, 1.6rem)",
            lineHeight: 1.35,
          }}
        >
          <span className="script text-red">Make ur Dreams</span>
          <span className="font-light text-ink/85">
            {" "}with us — a home for the four crafts of cinema, and the people brave enough to make it.
          </span>
        </p>

        {/* Meta row */}
        <div className="mono mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-ink/65 rise rise-500">
          <span>Empowering Futures</span>
          <span className="text-ink/30">│</span>
          <span>Start Your Journey</span>
          <span className="text-ink/30">│</span>
          <span>Mumbai · IN</span>
        </div>
      </section>

      {/* MARQUEE */}
      <section
        className="relative overflow-hidden border-y border-navy/15 bg-navy py-5 text-paper"
        aria-hidden
      >
        <div
          className="marquee-track mono"
          style={{ fontSize: "clamp(1rem, 2.1vw, 1.55rem)" }}
        >
          {[0, 1].map((i) => (
            <div
              key={i}
              className="flex shrink-0 items-center gap-8 whitespace-nowrap pr-8"
            >
              <span>Actor&rsquo;s Hope</span>
              <span className="text-red">✦</span>
              <span>Director&rsquo;s Hope</span>
              <span className="text-red">✦</span>
              <span>Producer&rsquo;s Hope</span>
              <span className="text-red">✦</span>
              <span>Writer Hope</span>
              <span className="text-red">✦</span>
              <span>Make ur Dreams with us</span>
              <span className="text-red">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* THE FOUR HOPES */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-10 sm:py-28">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="rise">
            <div className="mono text-[11px] text-ink/60">— Section 02</div>
            <h2
              className="display mt-3 text-navy"
              style={{
                fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)",
                letterSpacing: "-0.025em",
              }}
            >
              The Four Hopes.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-ink/70 rise rise-200 sm:text-right">
            Four crafts. One reel. Choose the role that calls you — we&rsquo;ll help you find your light.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[2px] border border-navy/15 bg-navy/15 sm:grid-cols-2 lg:grid-cols-4">
          {tracks.map((t, i) => (
            <article
              key={t.n}
              className="group relative flex flex-col gap-5 bg-paper p-7 transition-colors duration-700 hover:bg-paper-2 rise"
              style={{ animationDelay: `${300 + i * 110}ms` }}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`mono text-xs ${
                    t.accent === "red" ? "text-red" : "text-navy"
                  }`}
                >
                  {t.n}
                </span>
                <span className="mono text-[10px] text-ink/40">On Reel</span>
              </div>

              <h3
                className={`display ${
                  t.accent === "red" ? "text-red" : "text-navy"
                }`}
                style={{
                  fontSize: "clamp(1.7rem, 2.2vw, 2.1rem)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                }}
              >
                {t.name}
              </h3>

              <p className="script text-lg text-ink/85">{t.line}</p>
              <p className="text-[14px] leading-relaxed text-ink/70">
                {t.body}
              </p>

              <div className="mt-auto flex items-center justify-between border-t border-ink/10 pt-4">
                <span className="mono text-[10px] text-ink/50">
                  Coming Soon
                </span>
                <span
                  className={`mono text-[11px] ${
                    t.accent === "red" ? "text-red" : "text-navy"
                  } transition-transform duration-500 group-hover:translate-x-1.5`}
                >
                  →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* HOPING CONTINUED */}
      <section className="relative border-t border-navy/15">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-6 py-24 sm:px-10 sm:py-28 lg:flex-row lg:items-end lg:justify-between">
          <div className="rise">
            <div className="mono text-[11px] text-ink/60">— Section 03</div>
            <h2
              className="script mt-4 text-red"
              style={{
                fontSize: "clamp(3rem, 9vw, 7.5rem)",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
              }}
            >
              hoping <span className="text-navy">continued…</span>
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink/75">
              The full platform is in pre-production. Auditions open, story rooms running, and producer
              decks polished — the rest of the reel is on the way.
            </p>
          </div>

          {/* Faux clapperboard meta */}
          <div className="mono flex w-full max-w-xs flex-col gap-2 border border-navy/20 bg-paper/60 p-5 text-[10.5px] text-ink/65 rise rise-300">
            <div className="flex items-center justify-between">
              <span>Slate</span>
              <span className="text-navy">001 / 04</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Scene</span>
              <span className="text-navy">Landing · A1</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Take</span>
              <span className="text-navy">01</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Status</span>
              <span className="text-red">In Post</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Release</span>
              <span className="text-navy">2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FOOTER */}
      <footer className="relative bg-navy text-paper">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-14 px-6 py-20 sm:px-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="rise">
            <div className="mono text-[11px] text-paper/55">— Talk to us</div>
            <h2
              className="display mt-4"
              style={{
                fontSize: "clamp(2.4rem, 5vw, 4.25rem)",
                letterSpacing: "-0.025em",
              }}
            >
              Bring us your dream.
              <br />
              <span className="script text-red">
                We&rsquo;ll help you frame it.
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-5 lg:items-end rise rise-200">
            <a
              href="mailto:universalhope17@gmail.com"
              className="group flex items-center gap-3 text-lg"
            >
              <span className="uline">universalhope17@gmail.com</span>
              <span className="transition-transform duration-500 group-hover:translate-x-1.5">
                →
              </span>
            </a>
            <a
              href="tel:+919820244411"
              className="group flex items-center gap-3 text-lg"
            >
              <span className="uline">+91 98202 44411</span>
              <span className="transition-transform duration-500 group-hover:translate-x-1.5">
                →
              </span>
            </a>
            <div className="mono mt-2 text-[10.5px] text-paper/55">
              Mumbai · Maharashtra · India
            </div>
          </div>
        </div>

        <div className="border-t border-paper/15">
          <div className="mono mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-2 px-6 py-5 text-[10px] text-paper/55 sm:flex-row sm:items-center sm:px-10">
            <div className="flex items-center gap-3">
              <span className="flex h-2.5 overflow-hidden rounded-[1.5px]">
                {colorBars.map((c) => (
                  <span
                    key={c}
                    className="block h-2.5 w-2"
                    style={{ background: c }}
                  />
                ))}
              </span>
              <span>© MMXXVI · Hope Universal</span>
            </div>
            <span>hopeuniversal.in · all rights reserved</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
