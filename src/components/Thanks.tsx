import {brand, thanks} from '../content';

/**
 * /thanks: Polar's checkout success page. A standalone page (no scroll
 * stages): the notch, now playing, over a short how-to-activate.
 */
export function Thanks() {
  const ref = new URLSearchParams(location.search).get('checkout_id');

  return (
    <div className="relative min-h-screen overflow-hidden bg-void">
      <div aria-hidden="true" className="wallpaper pointer-events-none absolute inset-x-0 top-0 h-[70vh] opacity-60 [mask-image:linear-gradient(180deg,#000_30%,transparent)]" />

      <header className="relative flex items-center justify-between px-4 pt-4 sm:px-6 sm:pt-5 md:px-[3vw]">
        <a href="/" className="flex items-center gap-2.5 text-white" aria-label={`${brand.name} — home`}>
          <img src="/icon.png" alt="" aria-hidden="true" className="size-7" />
          <span className="font-display text-[0.9375rem] tracking-[0.36em]">{brand.wordmark}</span>
        </a>
      </header>

      <main className="relative mx-auto max-w-[56rem] px-4 pt-10 pb-24 sm:px-6 md:pt-14">
        {/* The notch, playing: Hood is awake. */}
        <div aria-hidden="true" className="flex justify-center">
          <img src="/media/hood/strip-music.webp" alt="" width={1720} height={244} className="w-[min(140vw,900px)] max-w-none" style={{clipPath: 'inset(0 31% 0 31%)'}} />
        </div>

        <div className="mt-2 text-center">
          <p className="font-mono text-label text-earth uppercase">{thanks.eyebrow}</p>
          <h1 className="mt-4 font-display text-display text-white">
            Thanks for buying <span className="font-serif font-normal tracking-normal italic">Hood</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-[36rem] text-lead text-regolith/75">{thanks.body}</p>
        </div>

        <ol className="mt-14 grid gap-4 md:grid-cols-3">
          {thanks.steps.map((s, i) => (
            <li key={s.title} className="rounded-[24px] bg-white/[0.04] p-6 ring-1 ring-white/10">
              <span className="grid size-8 place-items-center rounded-full bg-earth/15 font-mono text-[0.8125rem] text-earth ring-1 ring-earth/40">{i + 1}</span>
              <h2 className="mt-5 text-[1.0625rem] font-semibold text-white">{s.title}</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-regolith/70">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a href={brand.download} download className="flex h-13 items-center gap-2 rounded-full bg-white px-7 text-[1rem] font-semibold text-void transition-colors hover:bg-earth">
            Download Hood {brand.version}
            <span className="text-[0.875rem] font-normal text-void/60">· {brand.downloadSize}</span>
          </a>
          <a href="/" className="flex h-13 items-center rounded-full px-7 text-[1rem] font-semibold text-white ring-1 ring-white/25 transition-colors hover:bg-white/10">
            Back to the site
          </a>
        </div>

        <ul className="mx-auto mt-14 max-w-[36rem] space-y-3 border-t border-white/10 pt-8 text-[0.9375rem] text-regolith/65">
          {thanks.notes.map((n) => (
            <li key={n} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-earth" />
              {n}
            </li>
          ))}
        </ul>
        {ref && <p className="mt-8 text-center font-mono text-[0.6875rem] tracking-[0.1em] text-regolith/40">Order ref {ref}</p>}
      </main>
    </div>
  );
}
