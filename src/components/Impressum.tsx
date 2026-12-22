import type {ReactNode} from 'react';
import {brand, impressum, privacy} from '../content';

/** Plain standalone page for /impressum and /privacy, like /thanks. */
function Legal({title, children}: {title: string; children: ReactNode}) {
  return (
    <div className="min-h-screen bg-void">
      <header className="flex items-center justify-between px-4 pt-4 sm:px-6 sm:pt-5 md:px-[3vw]">
        <a href="/" className="flex items-center gap-2.5 text-white" aria-label={`${brand.name} — home`}>
          <img src="/icon.png" alt="" aria-hidden="true" className="size-7" />
          <span className="font-display text-[0.9375rem] tracking-[0.36em]">{brand.wordmark}</span>
        </a>
      </header>

      <main className="mx-auto max-w-[40rem] px-4 pt-14 pb-24 sm:px-6">
        <h1 className="font-display text-display text-white">{title}</h1>
        {children}
      </main>
    </div>
  );
}

export function Impressum() {
  return (
    <Legal title="Impressum">
        <dl className="mt-10 space-y-5">
          {impressum.rows.map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-label text-earth uppercase">{k}</dt>
              <dd className="mt-1 text-[1rem] text-regolith/80">{k === 'Email' ? <a href={`mailto:${v}`} className="underline hover:text-white">{v}</a> : v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 border-t border-white/10 pt-8 text-[0.9375rem] leading-relaxed text-regolith/65">{impressum.purpose}</p>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-regolith/65">{impressum.payments}</p>
    </Legal>
  );
}

export function Privacy() {
  return (
    <Legal title="Privacy">
      <p className="mt-4 font-mono text-label text-regolith/50 uppercase">Updated {privacy.updated}</p>
      {privacy.sections.map((sec) => (
        <section key={sec.title} className="mt-10">
          <h2 className="text-[1.0625rem] font-semibold text-white">{sec.title}</h2>
          {sec.body.map((t) => (
            <p key={t} className="mt-3 text-[0.9375rem] leading-relaxed text-regolith/70">{t}</p>
          ))}
        </section>
      ))}
    </Legal>
  );
}
