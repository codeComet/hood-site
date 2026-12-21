import {useEffect, useRef, useState} from 'react';
import {day} from '../content';
import {easeOutCubic, lerp, pinProgress, range} from '../lib/math';
import {onFrame} from '../lib/scroll';

/**
 * A working day on a Mac screen. The section pins; scroll runs the clock from
 * 09:00 to 18:00. The sun crosses the wallpaper, the light turns to dusk, the
 * timeline below inks itself, and at each moment the notch opens into the
 * real Hood panel for it, then folds back to the closed notch.
 */

const SECTION_VH = 520;
const WINDOW = [0.04, 0.96] as const;
const DAY_MINUTES = 9 * 60; // 09:00 → 18:00
const ARRIVE_MIN = 10; // the pointer reaches the notch, then it opens
const OPEN_MIN = 25; // minutes a panel takes to unfold
const CLOSE_MIN = 20; // and to fold back before the next moment

// Stand-in app tiles for the Dock; Hood's own icon sits at the end.
const DOCK = [
  ['linear-gradient(180deg,#6cc7ff,#1e7bf0)', '◎', '#fff'],
  ['linear-gradient(180deg,#fff,#e4e4ea)', '☰', '#f5a623'],
  ['linear-gradient(180deg,#7ee07a,#25a244)', '✓', '#fff'],
  ['linear-gradient(180deg,#ffd86b,#f5a623)', '★', '#fff'],
  ['linear-gradient(180deg,#3d3f4a,#16171c)', '>_', '#7ee07a'],
  ['linear-gradient(180deg,#ff7a8a,#e8354f)', '♪', '#fff'],
];

const clock = (mins: number) => `${String(9 + Math.floor(mins / 60)).padStart(2, '0')}:${String(Math.floor(mins % 60)).padStart(2, '0')}`;

export function DayPath() {
  const rootRef = useRef<HTMLElement>(null);
  const panelRefs = useRef<HTMLImageElement[]>([]);
  const morningRef = useRef<HTMLDivElement>(null);
  const duskRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const barClockRef = useRef<HTMLSpanElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const notchRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const clickRef = useRef<HTMLSpanElement>(null);
  const [leg, setLeg] = useState(0);

  useEffect(() => {
    let lastP = -1;
    const legs = day.legs;
    return onFrame(() => {
      const root = rootRef.current;
      if (!root) return;
      const {p, rect, vh} = pinProgress(root);
      if (rect.bottom < 0 || rect.top > vh) return;
      if (Math.abs(p - lastP) < 0.00005) return;
      lastP = p;

      const t = range(p, ...WINDOW);
      const mins = t * DAY_MINUTES;

      let s = 0;
      legs.forEach((l, i) => mins >= l.minute && (s = i));
      setLeg(s); // React skips the render when it hasn't changed

      // Each panel unfolds from the notch, then folds back before the next moment (the last stays open).
      legs.forEach((l, i) => {
        const next = legs[i + 1]?.minute;
        const close = next === undefined ? 0 : range(mins, next - CLOSE_MIN, next);
        const k = easeOutCubic(range(mins, l.minute + ARRIVE_MIN, l.minute + ARRIVE_MIN + OPEN_MIN)) * (1 - close);
        const img = panelRefs.current[i];
        img.style.clipPath = `inset(0 0 ${(1 - k) * 100}% 0)`;
        img.style.opacity = k > 0.001 ? '1' : '0';
      });

      // The pointer: from the open window up to the notch, down to the button, a click, and back.
      const sw = screenRef.current!.clientWidth;
      const sh = screenRef.current!.clientHeight;
      const pw = notchRef.current!.clientWidth;
      const l = legs[s];
      const m = mins - l.minute;
      const span = (legs[s + 1]?.minute ?? DAY_MINUTES + 60) - l.minute;
      const home = [sw * 0.3, sh * 0.52];
      const notch = [sw * 0.5, pw * 0.02];
      const target = [(sw - pw) / 2 + l.target[0] * pw, (l.target[1] / 1720) * pw];
      const up = easeOutCubic(range(m, 0, ARRIVE_MIN));
      const down = easeOutCubic(range(m, 35, 48));
      const back = easeOutCubic(range(m, span - 22, span - 4));
      const ax = lerp(lerp(home[0], notch[0], up), target[0], down);
      const ay = lerp(lerp(home[1], notch[1], up), target[1], down);
      pointerRef.current!.style.transform = `translate3d(${lerp(ax, home[0], back)}px, ${lerp(ay, home[1], back)}px, 0)`;
      const click = range(m, 50, 60);
      clickRef.current!.style.opacity = String(click > 0 && click < 1 ? 1 - click : 0);
      clickRef.current!.style.transform = `translate(-50%, -50%) scale(${0.4 + click * 1.6})`;

      // Light: morning fades out, dusk comes in, the sun arcs across.
      morningRef.current!.style.opacity = String(1 - range(t, 0.1, 0.6));
      duskRef.current!.style.opacity = String(range(t, 0.65, 1) * 0.55);
      sunRef.current!.style.transform = `translate3d(${lerp(-10, 110, t)}cqw, ${78 - Math.sin(Math.PI * t) * 58}cqh, 0) translate(-50%, -50%)`;

      fillRef.current!.style.transform = `scaleX(${t})`;
      markerRef.current!.style.left = `${t * 100}%`;
      const c = clock(mins);
      clockRef.current!.textContent = c;
      barClockRef.current!.textContent = c;
    });
  }, []);

  const current = day.legs[leg];

  return (
    <section ref={rootRef} id="day" aria-labelledby="day-title" className="relative bg-void" style={{height: `${SECTION_VH}svh`}}>
      <div className="sticky top-0 flex h-screen-s flex-col overflow-hidden px-4 pt-20 pb-6 sm:px-6 md:px-[6vw] md:pt-24 [@media(max-height:760px)]:pt-16 [@media(max-height:760px)]:pb-3">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-label text-earth uppercase">{day.eyebrow}</p>
            <h2 id="day-title" className="mt-3 max-w-[22ch] font-display text-display text-white [@media(max-height:760px)]:mt-1 [@media(max-height:760px)]:text-[clamp(1.5rem,3vw,2.25rem)]">
              {day.heading}
            </h2>
          </div>
          <p className="font-mono text-label text-regolith/60 uppercase max-md:hidden" aria-hidden="true">
            Clock <span ref={clockRef} className="text-white tabular-nums">09:00</span>
          </p>
        </div>

        {/* The screen, as large as the space allows at 16:10. */}
        <div className="relative my-5 min-h-0 flex-1 [container-type:size] md:my-7">
          <div className="absolute top-1/2 left-1/2 aspect-[16/10] w-[min(100cqw,160cqh)] -translate-x-1/2 -translate-y-1/2 rounded-[14px] bg-black p-[0.6%] shadow-[0_40px_120px_-40px_rgb(255_154_60/0.35)] ring-1 ring-white/15 md:rounded-[22px]">
            <div ref={screenRef} className="relative size-full overflow-hidden rounded-[10px] [container-type:size] md:rounded-[16px]">
              <div aria-hidden="true" className="wallpaper absolute inset-0" />
              <div ref={morningRef} aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_60%_at_20%_100%,rgba(255,214,150,0.7),transparent_70%),linear-gradient(180deg,#5a8fe0_0%,#9ab8ef_55%,#f3c79a_100%)]" />
              <div ref={sunRef} aria-hidden="true" className="absolute top-0 left-0 size-[9cqw] rounded-full bg-[radial-gradient(circle,#fff3dc_0%,#ffc27a_40%,rgba(255,154,60,0)_70%)] will-change-transform" />
              <div ref={duskRef} aria-hidden="true" className="absolute inset-0 bg-[#0a0b24]" style={{opacity: 0}} />

              {/* The app you're working in, changing through the day. */}
              <div aria-hidden="true" className={`absolute top-[26cqh] left-[7cqw] h-[44cqh] w-[40cqw] overflow-hidden rounded-[1.2cqw] shadow-[0_2cqw_5cqw_-1cqw_rgb(0_0_0/0.5)] ring-1 transition-colors duration-500 max-md:hidden ${current.dark ? 'bg-[#15161b] ring-white/10' : 'bg-white/85 ring-black/10'}`}>
                <div className={`flex h-[3.6cqw] items-center gap-[0.6cqw] px-[1.1cqw] ${current.dark ? 'bg-white/5' : 'bg-black/5'}`}>
                  <span className="size-[0.9cqw] rounded-full bg-[#ff5f57]" />
                  <span className="size-[0.9cqw] rounded-full bg-[#febc2e]" />
                  <span className="size-[0.9cqw] rounded-full bg-[#28c840]" />
                  <span className={`ml-auto mr-auto -translate-x-[2cqw] text-[1.1cqw] font-semibold ${current.dark ? 'text-white/70' : 'text-black/60'}`}>{current.app}</span>
                </div>
                <div key={leg} className="animate-[leg-in_0.6s_cubic-bezier(0.2,0.7,0.1,1)] space-y-[1.1cqw] p-[1.8cqw]">
                  {[78, 92, 64, 85, 40, 70].map((w, i) => (
                    <span key={i} className={`block h-[0.9cqw] rounded-full ${current.dark ? (i % 3 === 0 ? 'bg-[#7ee07a]/60' : 'bg-white/15') : i === 0 ? 'bg-black/30' : 'bg-black/10'}`} style={{width: `${w}%`}} />
                  ))}
                </div>
              </div>

              {/* Menu bar. */}
              <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-[4.2cqh] min-h-[14px] items-center gap-[2cqw] bg-black/25 px-[2cqw] text-[max(7px,1.3cqw)] font-medium text-white backdrop-blur-md">
                <span className="font-semibold">Finder</span>
                <span className="max-sm:hidden">File</span>
                <span className="max-sm:hidden">Edit</span>
                <span ref={barClockRef} className="ml-auto tabular-nums">09:00</span>
              </div>

              {/* The notch: closed underneath, each moment's panel unfolding over it. */}
              <div ref={notchRef} className="absolute top-0 left-1/2 w-[94%] -translate-x-1/2 md:w-[72%]">
                <img src="/media/hood/strip-music.webp" alt="" aria-hidden="true" width={1720} height={244} className="absolute top-0 left-0 w-full" />
                {day.legs.map((l, i) => (
                  <img
                    key={l.image}
                    ref={(el) => {
                      if (el) panelRefs.current[i] = el;
                    }}
                    src={l.image}
                    alt={i === leg ? l.alt : ''}
                    aria-hidden={i !== leg}
                    width={1720}
                    height={l.h}
                    decoding="async"
                    className="absolute top-0 left-0 w-full will-change-[clip-path]"
                    style={{opacity: 0, clipPath: 'inset(0 0 100% 0)'}}
                  />
                ))}
              </div>

              {/* What this moment does, as glass chips on the desktop. */}
              <ul key={leg} aria-hidden="true" className="absolute inset-x-0 bottom-[17cqh] flex justify-center gap-[1.4cqw] max-md:hidden">
                {current.points.map((pt, i) => (
                  <li
                    key={pt}
                    className="flex animate-[leg-in_0.7s_cubic-bezier(0.2,0.7,0.1,1)_both] items-center gap-[0.8cqw] rounded-full bg-black/40 px-[1.6cqw] py-[0.9cqw] text-[1.35cqw] font-medium text-white ring-1 ring-white/15 backdrop-blur-md"
                    style={{animationDelay: `${120 + i * 110}ms`}}
                  >
                    <span className="size-[0.7cqw] rounded-full bg-earth shadow-[0_0_10px_#ff9a3c]" />
                    {pt}
                  </li>
                ))}
              </ul>

              {/* The pointer, and the ripple when it clicks. */}
              <div ref={pointerRef} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-10 will-change-transform">
                <span ref={clickRef} className="absolute top-0 left-0 size-[4cqw] rounded-full border-2 border-white/80" style={{opacity: 0}} />
                <svg viewBox="0 0 24 24" className="size-[max(14px,2.2cqw)] drop-shadow-[0_2px_4px_rgb(0_0_0/0.5)]">
                  <path d="M5 2.5v17.2l4.3-4.1 2.7 6.2 2.6-1.1-2.7-6.1 6-.2z" fill="#fff" stroke="#000" strokeWidth="1.2" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Dock. */}
              <div aria-hidden="true" className="absolute bottom-[2.2cqh] left-1/2 flex -translate-x-1/2 items-end gap-[0.9cqw] rounded-[1.6cqw] bg-white/15 p-[0.8cqw] ring-1 ring-white/20 backdrop-blur-md">
                {DOCK.map(([bg, glyph, color]) => (
                  <span key={glyph} className="grid size-[4.4cqw] place-items-center rounded-[1.1cqw] font-mono text-[2cqw] font-bold shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]" style={{background: bg, color}}>
                    {glyph}
                  </span>
                ))}
                <span className="relative block size-[4.4cqw]">
                  <img src="/icon.png" alt="" className="size-full" />
                  <span className="absolute -bottom-[0.6cqw] left-1/2 size-[0.45cqw] -translate-x-1/2 rounded-full bg-white/80" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline: inks itself from 09:00 to 18:00, a stop for each moment. */}
        <div aria-hidden="true" className="relative mx-auto mb-8 h-px w-full max-w-[60rem] bg-white/12">
          <div ref={fillRef} className="absolute inset-0 origin-left bg-earth" style={{transform: 'scaleX(0)'}} />
          {day.legs.map((l, i) => (
            <div key={l.time} className="absolute top-0" style={{left: `${(l.minute / DAY_MINUTES) * 100}%`}}>
              <span className={`absolute -top-[4px] -left-[4px] size-[9px] rounded-full ring-2 ring-void transition-colors duration-500 ${i <= leg ? 'bg-earth' : 'bg-white/25'}`} />
              <span className={`absolute top-3 font-mono text-[0.625rem] tracking-[0.14em] transition-colors duration-500 ${i === 0 ? '-left-[4px]' : '-translate-x-1/2'} ${i % 2 ? 'max-sm:hidden' : ''} ${i <= leg ? 'text-white' : 'text-dust'}`}>
                {l.time}
              </span>
            </div>
          ))}
          <span className="absolute top-3 right-0 font-mono max-sm:hidden text-[0.625rem] tracking-[0.14em] text-dust">18:00</span>
          <div ref={markerRef} className="absolute top-0 left-0">
            <span className="absolute -top-[9px] -left-[9px] size-[19px] rounded-full bg-earth/25" />
            <span className="absolute -top-[4px] -left-[4px] size-[9px] rounded-full bg-white" />
          </div>
        </div>

        {/* Current moment. */}
        <div className="grid gap-3 border-t border-white/10 pt-4 md:grid-cols-[auto_1fr_auto] md:items-end md:gap-10 md:pt-5">
          <p className="font-mono text-label text-earth uppercase">
            {current.time} · {leg + 1}/{day.legs.length}
          </p>
          <div key={leg} className="animate-[leg-in_0.6s_cubic-bezier(0.2,0.7,0.1,1)]" aria-live="polite">
            <h3 className="font-display text-[1.125rem] tracking-[0.08em] text-white uppercase md:text-[1.375rem]">{current.title}</h3>
            <p className="mt-1.5 max-w-[40rem] text-body text-regolith/70">{current.body}</p>
            <p className="mt-2 font-mono text-[0.625rem] tracking-[0.12em] text-earth/90 uppercase md:hidden">{current.points.join(' · ')}</p>
          </div>
          <div className="flex gap-1.5 max-md:hidden" aria-hidden="true">
            {day.legs.map((_, i) => (
              <span key={i} className={`h-1 w-8 rounded-full transition-colors duration-500 ${i <= leg ? 'bg-earth' : 'bg-white/15'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
