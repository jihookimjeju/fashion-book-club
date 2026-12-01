import { ACTIVITIES, COPY, STEPS } from "@/lib/brand";

/** 패독모의 네 가지 놀이 + 모임 순서 (노트의 MISSION 페이지 느낌) */
export default function Activities() {
  return (
    <section id="about" className="border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-4xl">{COPY.activityTitle}</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACTIVITIES.map((a, i) => (
            <li key={a.key} className="sketch bg-white p-5">
              <span className="badge text-xs">MISSION {String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-display text-3xl">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">{a.body}</p>
            </li>
          ))}
        </ul>

        {/* 노트 속 노란 페이지(웃는 책들) 위에 모임 순서를 */}
        <div className="books-bg sketch mt-12 p-4 md:p-8">
          <div className="sketch bg-white p-6 md:p-8">
            <h3 className="font-display text-3xl">{COPY.howTitle}</h3>
            <ol className="mt-6 grid gap-5 md:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-yellow font-display text-lg">{i + 1}</span>
                  <p className="mt-3 font-bold">{s.title}</p>
                  <p className="mt-1 text-sm text-ink/70">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
