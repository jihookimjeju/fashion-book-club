import { ACTIVITIES, COPY, STEPS } from "@/lib/brand";

const CARD_COLORS = ["bg-white", "bg-coral", "bg-blue text-white", "bg-ink text-lime"];

/** 패독모의 네 가지 놀이 + 모임 순서 */
export default function Activities() {
  return (
    <section id="about" className="border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-4xl">{COPY.activityTitle}</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACTIVITIES.map((a, i) => (
            <li key={a.key} className={`rounded-[var(--radius)] border-2 border-ink p-5 ${CARD_COLORS[i % CARD_COLORS.length]}`}>
              <span className="text-4xl" aria-hidden>
                {a.emoji}
              </span>
              <h3 className="mt-3 font-display text-2xl">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{a.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 rounded-[var(--radius)] border-2 border-ink bg-blue p-6 text-white md:p-8">
          <h3 className="font-display text-3xl">{COPY.howTitle}</h3>
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-[var(--radius)] bg-white/10 p-4">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime font-display text-ink">{i + 1}</span>
                <p className="mt-3 font-bold">{s.title}</p>
                <p className="mt-1 text-sm text-white/85">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
