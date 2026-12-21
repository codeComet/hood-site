import {brand, why} from '../content';
import {useReveals} from '../hooks/useReveals';

/** Why Hood: what it does that free notch apps don't, and an open door for feature ideas. */
export function Why() {
  const ref = useReveals<HTMLElement>();
  return (
    <section ref={ref} id="why" aria-labelledby="why-title" className="relative bg-void px-4 pt-28 sm:px-6 md:px-[6vw] md:pt-40">
      <div className="max-w-[46rem]" data-reveal>
        <p className="font-mono text-label text-earth uppercase">{why.eyebrow}</p>
        <h2 id="why-title" className="mt-4 font-display text-display text-white">
          {why.heading}
        </h2>
      </div>

      <ul className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 md:gap-5">
        {why.reasons.map((r, i) => (
          <li key={r.title} data-reveal style={{transitionDelay: `${(i % 2) * 110}ms`}} className="group rounded-[24px] bg-white/[0.035] p-7 ring-1 ring-white/10 transition-[box-shadow,background-color] duration-500 hover:bg-white/[0.05] hover:ring-white/20 md:p-8">
            <span aria-hidden="true" className="grid size-11 place-items-center rounded-[14px] bg-earth/12 text-[1.125rem] text-earth ring-1 ring-earth/30 transition-transform duration-500 group-hover:-translate-y-0.5">
              {r.icon}
            </span>
            <h3 className="mt-6 text-[1.1875rem] font-semibold text-white">{r.title}</h3>
            <p className="mt-2.5 max-w-[34rem] text-body text-regolith/70">{r.body}</p>
          </li>
        ))}
      </ul>

      {/* Feedback: the notch glows; ideas come in. */}
      <div data-reveal className="relative mt-5 overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#1c215c_0%,#612e85_55%,#ed7361_130%)] p-8 ring-1 ring-white/15 md:mt-6 md:flex md:items-center md:justify-between md:gap-10 md:p-12">
        <img src="/media/hood/strip-music.webp" alt="" aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 w-[600px] max-w-none -translate-x-1/2 opacity-90 md:w-[900px]" style={{clipPath: 'inset(0 31% 0 31%)'}} />
        <div className="relative mt-6 md:mt-4">
          <h3 className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05] tracking-[-0.03em] text-white">{why.feedback.heading}</h3>
          <p className="mt-3 max-w-[34rem] text-body text-white/80">{why.feedback.body}</p>
        </div>
        <a
          href={`mailto:${brand.email}?subject=${encodeURIComponent(why.feedback.subject)}`}
          className="relative mt-7 inline-flex h-13 shrink-0 items-center gap-2 rounded-full bg-white px-7 text-[1rem] font-semibold text-void transition-colors hover:bg-earth md:mt-4"
        >
          {why.feedback.cta}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
