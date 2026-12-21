import type {MouseEvent} from 'react';
import {plans} from '../content';
import {useReveals} from '../hooks/useReveals';
import {scrollToHash} from '../lib/scroll';

const onCta = (e: MouseEvent<HTMLAnchorElement>) => {
  const href = e.currentTarget.getAttribute('href')!;
  if (!href.startsWith('#')) return;
  e.preventDefault();
  scrollToHash(href);
};

const Check = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0">
    <circle cx="8" cy="8" r="8" className="fill-earth/15" />
    <path d="M4.8 8.3l2 2 4.4-4.6" fill="none" stroke="#ff9a3c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** A closed notch cropped out of the app's own render. */
const Notch = ({src}: {src: string}) => (
  <img src={src} alt="" aria-hidden="true" width={1720} height={244} className="w-[460px] max-w-none" style={{clipPath: 'inset(0 31% 0 31%)', margin: '0 -142px'}} />
);

/** Two plans. The trial counts its days out under the notch; the license wakes the notch up. */
export function Plans() {
  const ref = useReveals<HTMLElement>();
  return (
    <section ref={ref} id="plans" aria-labelledby="plans-title" className="relative overflow-hidden bg-void px-4 py-28 sm:px-6 md:px-[6vw] md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute top-[30%] left-1/2 h-[40rem] w-[70rem] max-w-[140vw] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,154,60,0.13),transparent)]" />

      <div className="relative text-center" data-reveal>
        <p className="font-mono text-label text-earth uppercase">{plans.eyebrow}</p>
        <h2 id="plans-title" className="mt-4 font-display text-display text-white">
          Try everything. Pay <span className="font-serif font-normal tracking-normal italic">once</span>.
        </h2>
      </div>

      <ol className="relative mx-auto mt-14 grid max-w-[60rem] gap-5 md:mt-20 md:grid-cols-2">
        {plans.items.map((m, i) => (
          <li
            key={m.name}
            data-reveal
            style={{transitionDelay: `${i * 110}ms`}}
            className={`group rounded-[30px] p-px transition-transform duration-500 hover:-translate-y-1.5 ${
              m.featured ? 'bg-[linear-gradient(160deg,#ff9a3c,rgba(255,154,60,0.15)_45%,rgba(255,255,255,0.08))] shadow-[0_40px_100px_-40px_rgb(255_154_60/0.55)]' : 'bg-white/10'
            }`}
          >
            <div className={`relative flex h-full flex-col overflow-hidden rounded-[29px] p-7 md:p-9 ${m.featured ? 'bg-[#0f1117]' : 'bg-[#0b0d12]'}`}>
              {/* The notch, glowing from above. */}
              <div aria-hidden="true" className="absolute inset-x-0 top-0 flex justify-center">
                <div className={`absolute -top-24 h-48 w-80 rounded-full blur-3xl transition-opacity duration-700 ${m.featured ? 'bg-earth/30' : 'bg-white/8 group-hover:bg-white/12'}`} />
                <Notch src={m.featured ? '/media/hood/strip-music.webp' : '/media/hood/strip-closed.webp'} />
              </div>

              <div className="mt-14 flex items-center justify-between gap-3">
                <h3 className="text-[1.0625rem] font-semibold text-white">{m.name}</h3>
                {m.featured ? (
                  <span className="rounded-full bg-earth/15 px-3 py-1 text-[0.75rem] font-semibold text-earth ring-1 ring-earth/40">Pay once</span>
                ) : (
                  <span className="rounded-full bg-white/5 px-3 py-1 text-[0.75rem] font-semibold text-regolith ring-1 ring-white/10">No card</span>
                )}
              </div>
              <p className="mt-1 text-[0.9375rem] text-regolith/60">{m.blurb}</p>

              <p className="mt-7 flex items-baseline gap-2.5">
                <span className="font-display text-[4.5rem] leading-none font-semibold tracking-[-0.04em] text-white">{m.value}</span>
                <span className="text-[0.9375rem] text-regolith/60">{m.unit}</span>
              </p>

              {/* Fourteen pips for the trial; for the license, the key that arrives by email. */}
              <div aria-hidden="true" className="mt-6 flex h-6 items-center">
                {m.featured ? (
                  <span className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[0.75rem] tracking-[0.1em] text-regolith/70 ring-1 ring-white/10">HOOD-••••-••••-••••</span>
                ) : (
                  <span className="flex gap-1">
                    {Array.from({length: 14}, (_, k) => (
                      <span key={k} className="h-5 w-1.5 rounded-full bg-white/15 transition-colors duration-300 group-hover:bg-earth" style={{transitionDelay: `${k * 35}ms`}} />
                    ))}
                  </span>
                )}
              </div>

              <ul className="mt-7 mb-9 space-y-3 border-t border-white/10 pt-7">
                {m.lines.map((l) => (
                  <li key={l} className="flex gap-3 text-[0.9375rem] text-regolith/85">
                    <Check />
                    {l}
                  </li>
                ))}
              </ul>

              <a
                href={m.href}
                onClick={onCta}
                className={`mt-auto flex h-13 items-center justify-center gap-2 rounded-full text-[1rem] font-semibold transition-[background-color,color,transform] active:scale-[0.98] ${
                  m.featured ? 'bg-earth text-[#1a0d00] hover:bg-[#ffb060]' : 'bg-white text-void hover:bg-regolith'
                }`}
              >
                {m.cta}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </a>
            </div>
          </li>
        ))}
      </ol>

      <p className="relative mt-8 text-center text-[0.8125rem] text-regolith/50">{plans.note}</p>
    </section>
  );
}
