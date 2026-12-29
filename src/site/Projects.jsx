import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "./content";
import Icon from "./Icon";

const poses = { "0": "is-center", "-1": "is-left", "1": "is-right" };

export default function Projects() {
  const [active, setActive] = useState(0);
  const n = projects.length;
  const step = (d) => setActive((i) => (i + d + n) % n);
  const offsetOf = (i) => {
    const d = (i - active + n) % n;
    return d > n / 2 ? d - n : d;
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Projects">
      <div className="deck h-[19rem] pt-3 sm:h-[17rem]">
        {projects.map((p, i) => {
          const offset = offsetOf(i);
          const front = offset === 0;
          return (
            <article
              key={p.title}
              aria-hidden={!front}
              onClick={() => !front && setActive(i)}
              className={`deck-card ${poses[offset] ?? "is-back"} flex min-h-[229px] w-[288px] flex-col rounded-2xl border bg-paper p-5 sm:w-[328px]`}
            >
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[9px] uppercase leading-[13.5px] tracking-wider">
                {p.badges.map((b, j) => (
                  <span key={b} className={`rounded-full px-2 ${j ? "border border-gray-300 py-0.5 text-gray-500" : "bg-ink py-[3.75px] text-paper"}`}>{b}</span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3.5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border bg-gray-50">
                  <Icon name={p.icon} size={22} />
                </span>
                <h3 className="font-mono text-[16px] leading-5">{p.title}</h3>
              </div>
              <p className="mt-3 text-[13px] leading-[1.625] text-gray-600">{p.body}</p>
              <div className="mt-auto pt-4 font-mono text-[10px] uppercase tracking-wider text-gray-500">
                {p.link ? (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" tabIndex={front ? 0 : -1} className="py-2 hover:text-ink">code ↗</a>
                ) : (
                  <span className="text-gray-400">private research</span>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-center gap-3 text-gray-500">
        <button type="button" aria-label="Previous project" onClick={() => step(-1)} className="grid h-8 w-8 place-items-center rounded-full border hover:text-ink"><ChevronLeft size={14} /></button>
        <span aria-live="polite" className="font-mono text-[11px]">{active + 1} / {n}</span>
        <button type="button" aria-label="Next project" onClick={() => step(1)} className="grid h-8 w-8 place-items-center rounded-full border hover:text-ink"><ChevronRight size={14} /></button>
      </div>
    </div>
  );
}
