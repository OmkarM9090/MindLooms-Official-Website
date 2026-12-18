const STRANDS = [
  { y: 36, color: "#101828", phase: 0 },
  { y: 100, color: "#1746D1", phase: (Math.PI * 2) / 3 },
  { y: 164, color: "#4A78FF", phase: (Math.PI * 4) / 3 },
] as const;

/** Three strands converge, then braid into a single woven line. */
function strandPath(y0: number, phase: number) {
  const pts: string[] = [];
  for (let x = 214; x <= 400; x += 6) {
    const amp = 13 * Math.min(1, (x - 210) / 40);
    pts.push(`L${x} ${(100 + amp * Math.sin((x - 210) / 20 + phase)).toFixed(2)}`);
  }
  return `M0 ${y0} C 110 ${y0}, 120 100, 210 100 ${pts.join(" ")}`;
}

const PILLARS = [
  {
    title: "Engineering",
    color: "bg-obsidian",
    text: "Reliable systems, clear architecture and software that is built to be maintained for years, not demos.",
  },
  {
    title: "Intelligence",
    color: "bg-cobalt",
    text: "Automation and data used where they remove real friction for real people, never as decoration.",
  },
  {
    title: "Design",
    color: "bg-azure",
    text: "Interfaces and experiences that are understood quickly, felt deliberately and trusted immediately.",
  },
];

export function Philosophy() {
  return (
    <section id="philosophy" data-theme="white" aria-labelledby="philosophy-title" className="section">
      <div className="wrap">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow">Philosophy</p>
              <h2 id="philosophy-title" data-fx="lines" className="mt-6 text-h1 font-semibold">
                Good technology connects more than systems.
              </h2>
              <svg
                data-fx="draw"
                aria-hidden="true"
                viewBox="0 0 400 200"
                fill="none"
                className="mt-12 hidden h-auto w-full max-w-[26rem] overflow-visible md:block"
              >
                {STRANDS.map((s) => (
                  <path
                    key={s.color}
                    className="draw"
                    pathLength={1}
                    d={strandPath(s.y, s.phase)}
                    stroke={s.color}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
              </svg>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p data-fx="lines-scrub" className="font-display text-h3 font-medium text-fg">
              We believe the most valuable technology is not just built to work. It is built to make businesses work
              better.
            </p>
            <p className="lead mt-10">
              Mindlooms brings engineering, intelligence and creative design together to solve meaningful business
              problems — through products we build ourselves and experiences we craft for ambitious businesses.
            </p>

            <div className="mt-14">
              {PILLARS.map((p) => (
                <div key={p.title}>
                  <div data-fx="rule" className="hairline" />
                  <div className="grid gap-3 py-7 sm:grid-cols-[10rem_1fr] sm:gap-8">
                    <h3 className="flex items-center gap-3 font-display text-h4 font-semibold">
                      <span aria-hidden="true" className={`h-2 w-2 ${p.color}`} />
                      {p.title}
                    </h3>
                    <p className="text-muted">{p.text}</p>
                  </div>
                </div>
              ))}
              <div data-fx="rule" className="hairline" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
