import {brand, download} from '../content';
import {useReveals} from '../hooks/useReveals';

/**
 * The close. Four readouts in HUD brackets on one side, the download and the
 * first-open steps on the other. No form: the button is the DMG itself.
 */
export function Download() {
  const ref = useReveals<HTMLElement>();

  return (
    <section ref={ref} id="download" aria-labelledby="download-title" className="relative overflow-hidden bg-void px-4 pb-28 sm:px-6 md:px-[6vw] md:pb-40">
      {/* The notch's glow at the bottom edge: the hero, bookended. */}
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[62vw] left-1/2 size-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_30%,rgba(255,154,60,0.28),rgba(255,154,60,0.05)_55%,transparent_70%)]" />

      <div className="relative grid gap-12 border-t border-white/10 pt-20 md:grid-cols-2 md:gap-16 md:pt-28">
        <div data-reveal>
          <p className="font-mono text-label text-earth uppercase">{download.eyebrow}</p>
          <h2 id="download-title" className="mt-4 font-display text-display text-white">
            Wake up your <span className="font-serif font-normal italic tracking-normal">notch</span>.
          </h2>
          <p className="mt-5 max-w-[28rem] text-body text-regolith/70">{download.body}</p>

          <div className="mt-10 flex flex-wrap gap-2 md:gap-3">
            {download.stats.map(([label, v]) => (
              <div key={label} className="brackets min-w-[4.75rem] px-3 py-3 text-center text-white/25 md:min-w-[5.5rem]">
                <span className="block font-display text-[1.5rem] text-white tabular-nums md:text-[2.25rem]">{v}</span>
                <span className="mt-1 block font-mono text-[0.625rem] tracking-[0.14em] text-regolith/60 uppercase">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal className="flex flex-col gap-6">
          <a
            href={brand.download}
            download
            className="group flex items-center justify-between gap-4 rounded-full bg-white py-3 pr-3 pl-7 text-void transition-colors hover:bg-earth"
          >
            <span>
              <span className="block font-display text-[1.25rem] tracking-[-0.02em]">Download Hood {brand.version}</span>
              <span className="block font-mono text-[0.625rem] tracking-[0.14em] text-void/60 uppercase">
                Universal · Apple Silicon &amp; Intel · {brand.downloadSize}
              </span>
            </span>
            <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-void text-white transition-transform duration-300 group-hover:translate-y-0.5">
              ↓
            </span>
          </a>

          <div className="rounded-[28px] bg-void-2/70 p-6 ring-1 ring-white/10 md:p-8">
            <p className="font-mono text-label text-regolith/60 uppercase">First open</p>
            <ol className="mt-5 space-y-4">
              {download.firstOpen.map((step, i) => (
                <li key={step} className="flex gap-4 text-[0.9375rem] text-regolith/80">
                  <span className="font-mono text-label text-earth">{String(i + 1).padStart(2, '0')}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <p className="text-[0.875rem] text-regolith/60">
            Questions or feedback?{' '}
            <a href={`mailto:${brand.email}`} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-earth">
              {brand.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
