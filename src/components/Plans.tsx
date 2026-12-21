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

/** Fourteen day pips under a closed notch: the trial, counted out. */
function TrialArt() {
  return (
    <div aria-hidden="true" className="flex flex-col items-center gap-4">
      <img src="/media/hood/strip-closed.webp" alt="" width={1720} height={244} className="w-[420px] max-w-none" style={{clipPath: 'inset(0 30% 0 30%)', margin: '0 -126px'}} />
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({length: 14}, (_, i) => (
          <span key={i} className="size-2.5 rounded-full bg-white/15 transition-colors duration-500 group-hover:bg-earth" style={{transitionDelay: `${i * 40}ms`}} />
        ))}
      </div>
    </div>
  );
}

/** The music strip, unlocked, and the key that did it. */
function LicenseArt() {
  return (
    <div aria-hidden="true" className="flex flex-col items-center gap-4">
      <img src="/media/hood/strip-music.webp" alt="" width={1720} height={244} className="w-[420px] max-w-none" style={{clipPath: 'inset(0 30% 0 30%)', margin: '0 -126px'}} />
      <span className="rounded-md bg-white/5 px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.12em] text-regolith/70 ring-1 ring-white/10 transition-colors group-hover:text-earth">
        HOOD-••••-••••-••••
      </span>
    </div>
  );
}

/** Two plans: the trial and the license. */
export function Plans() {
  const ref = useReveals<HTMLElement>();
  return (
    <section ref={ref} id="plans" aria-labelledby="plans-title" className="relative bg-void px-4 py-28 sm:px-6 md:px-[6vw] md:py-40">
      <div data-reveal>
        <p className="font-mono text-label text-earth uppercase">{plans.eyebrow}</p>
        <h2 id="plans-title" className="mt-4 font-display text-display text-white">
          {plans.heading}
        </h2>
      </div>

      <ol className="mt-14 grid max-w-[64rem] gap-4 md:mt-20 md:grid-cols-2 md:gap-5">
        {plans.items.map((m, i) => (
          <li
            key={m.name}
            data-reveal
            style={{transitionDelay: `${i * 110}ms`}}
            className={`group relative flex flex-col overflow-hidden rounded-[28px] p-6 ring-1 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 md:p-8 ${
              m.featured ? 'bg-void-2 ring-earth/60 hover:shadow-[0_30px_80px_-30px_rgb(255_154_60/0.4)]' : 'bg-void-2/60 ring-white/10 hover:ring-white/25'
            }`}
          >
            <div className="-mx-6 -mt-6 mb-8 flex h-36 items-center justify-center border-b border-white/10 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(255,154,60,0.12),transparent_70%)] md:-mx-8 md:-mt-8">
              {m.featured ? <LicenseArt /> : <TrialArt />}
            </div>

            <div className="flex items-center gap-3">
              <h3 className="font-display text-[1.25rem] tracking-[0.08em] text-white uppercase">{m.name}</h3>
              {m.featured && <span className="rounded-[3px] bg-earth px-2 py-1 font-mono text-[0.625rem] tracking-[0.14em] text-void uppercase">One-time</span>}
            </div>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-[3.5rem] leading-none tracking-[-0.03em] text-white">{m.value}</span>
              <span className="font-mono text-label text-regolith/60 uppercase">{m.unit}</span>
            </p>
            <ul className="mt-8 mb-10 space-y-2.5 border-t border-white/10 pt-6">
              {m.lines.map((l) => (
                <li key={l} className="flex gap-3 text-[0.9375rem] text-regolith/80">
                  <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-earth" />
                  {l}
                </li>
              ))}
            </ul>
            <a
              href={m.href}
              onClick={onCta}
              className={`mt-auto rounded-full px-5 py-3.5 text-center font-mono text-label uppercase transition-colors ${
                m.featured ? 'bg-earth text-void hover:bg-white' : 'text-white ring-1 ring-white/25 hover:bg-white hover:text-void'
              }`}
            >
              {m.cta}
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
