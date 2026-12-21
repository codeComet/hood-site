import {useEffect, useRef} from 'react';
import {hero} from '../content';
import {useReducedMotion} from '../hooks/useReducedMotion';
import {clamp, easeOutCubic, lerp, pinProgress, range} from '../lib/math';
import {onFrame} from '../lib/scroll';

/**
 * The notch wakes up. A Mac desktop, stacked and pinned; one scroll range
 * moves each layer at its own rate:
 *
 *   0.00 – 0.18  a veil of dust drifts off the screen
 *   0.06 – 0.22  HOOD resolves under the menu bar
 *   0.12 – 0.36  the pointer glides up to the notch; music starts, the notch widens
 *   0.28 – 0.58  the camera pulls back and the screen settles into the MacBook's lid
 *   0.36 – 0.60  the notch opens into Hood's panel (a real render, clipped open)
 *   then the pin ends and the page scrolls the MacBook away
 *
 * The panel images are Hood's own UI, rendered by the app on a transparent ground.
 */

const STAGE_VH = 440;
// The pin ends with the MacBook settled (film 0.72), and the page scrolls it
// away with Tools right behind; the old ink exit left a screen of black.
const FILM_END = 0.72;

// Panel renders are 860×360 pt: the notch's black shape spans 40–820 × 0–300.
// The closed notch is 185×38 pt in the middle of that, hence these insets.
const NOTCH = {x: 39.2, bottom: 89.4};

type Mote = {x: number; y: number; r: number; s: number; a: number};

export function NotchStage() {
  const rootRef = useRef<HTMLElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLImageElement>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const cursorRef = useRef<SVGSVGElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const groundRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const dustRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLParagraphElement>(null);
  const openRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  // Dust canvas size.
  useEffect(() => {
    const c = dustRef.current!;
    const sync = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(c.clientWidth * dpr);
      c.height = Math.round(c.clientHeight * dpr);
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = dustRef.current!;
    const ctx = canvas.getContext('2d')!;
    let seed = 11;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const motes: Mote[] = Array.from({length: 140}, () => ({x: rand(), y: rand(), r: 0.4 + rand() * 1.6, s: 0.3 + rand(), a: 0.2 + rand() * 0.6}));
    let lastP = -1;
    let lastTime = 0;

    return onFrame((time) => {
      const dt = lastTime ? Math.min(0.1, (time - lastTime) / 1000) : 1 / 60;
      lastTime = time;
      const root = rootRef.current;
      if (!root) return;
      const {p: raw, rect} = pinProgress(root);
      const p = clamp(raw * FILM_END);
      if (rect.bottom < 0) return;

      // Dust drifts every frame while it's visible.
      const veil = 1 - range(p, 0, 0.18);
      if (veil > 0.001) {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        const dpr = canvas.width / Math.max(1, w);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#e8eaf2';
        for (const m of motes) {
          if (!reducedRef.current) {
            m.x += 0.006 * m.s * dt;
            m.y -= 0.004 * m.s * dt;
            if (m.x > 1) m.x -= 1;
            if (m.y < 0) m.y += 1;
          }
          ctx.globalAlpha = m.a * veil;
          ctx.beginPath();
          ctx.arc(m.x * w, (m.y - p * 0.6) * h, m.r * (1 + p * 4), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      if (Math.abs(p - lastP) < 0.00005) return;
      lastP = p;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const settle = easeOutCubic(range(p, 0, 0.5));

      // Veil clears upward.
      veilRef.current!.style.opacity = String(veil);
      veilRef.current!.style.transform = `translate3d(0, ${-range(p, 0, 0.18) * 24}vh, 0) scale(${1 + range(p, 0, 0.18) * 0.25})`;
      canvas.style.opacity = String(veil);

      // Wallpaper: far layer, slowest.
      skyRef.current!.style.transform = `translate3d(0, ${lerp(0, -6, p)}vh, 0) scale(${lerp(1.14, 1, settle)})`;

      // Camera pulls back: the screen shrinks inside the lid, top bezel thinnest.
      const lid = easeOutCubic(range(p, 0.28, 0.58));
      const side = lid * vw * (vw < 768 ? 0.025 : 0.05);
      const top = lid * vh * 0.025;
      const bottom = lid * vh * 0.09;
      const screen = screenRef.current!;
      screen.style.clipPath = `inset(${top}px ${side}px ${bottom}px ${side}px round ${lid * 22}px)`;
            barRef.current!.style.transform = `translate3d(0, ${top}px, 0)`;

      // The notch: a clipped window onto the full panel render, opened by scroll.
      const open = easeOutCubic(range(p, 0.36, 0.6));
      const panel = panelRef.current!;
      panel.style.transform = `translate3d(-50%, ${top}px, 0)`;
      panel.style.clipPath = `inset(0 ${lerp(NOTCH.x, 4.6, open)}% ${lerp(NOTCH.bottom, 16.6, open)}% ${lerp(NOTCH.x, 4.6, open)}% round 0 0 ${lerp(10, 34, open)}px ${lerp(10, 34, open)}px)`;
      // Music starts and the closed notch widens into its live strip (outside the panel's clip,
      // so it can be wider than the notch), then yields to the open panel.
      const strip = stripRef.current!;
      strip.style.opacity = String(range(p, 0.18, 0.26) * (1 - range(p, 0.36, 0.42)));
      strip.style.transform = `translate3d(-50%, ${top}px, 0)`;

      // The site header steps aside while the Mac's own menu bar is on screen.
      headerRef.current ??= document.getElementById('site-header');
      const header = headerRef.current;
      if (header) {
        // Back once the MacBook has mostly scrolled away, so it never sits on the Mac's menu bar or panel.
        const show = clamp(1 - range(p, 0.03, 0.07) + range(vh - rect.bottom, vh * 0.55, vh * 0.75));
        header.style.opacity = String(show);
        header.style.pointerEvents = show < 0.5 ? 'none' : '';
      }

      // The pointer glides to the notch and rests there while it opens.
      const glide = easeOutCubic(range(p, 0.12, 0.36));
      const notchY = top + Math.min(vw, 1060) * 0.035;
      cursorRef.current!.style.transform = `translate3d(${lerp(vw * 0.72, vw * 0.5 + 8, glide)}px, ${lerp(vh * 0.78, notchY, glide)}px, 0)`;
      cursorRef.current!.style.opacity = String(range(p, 0.1, 0.16) * (1 - range(p, 0.62, 0.7)));

      // Title: resolves (tracking closes in), then yields to the open panel.
      const tIn = easeOutCubic(range(p, 0.06, 0.22));
      const tOut = range(p, 0.4, 0.5);
      const title = titleRef.current!;
      title.style.opacity = String(tIn * (1 - tOut));
      title.style.letterSpacing = `${lerp(0.6, 0.24, tIn)}em`;
      title.style.transform = `translate3d(0, ${-p * 6}vh, 0)`;
      title.style.filter = tIn < 0.99 ? `blur(${(1 - tIn) * 10}px)` : '';

      const caption = captionRef.current!;
      caption.style.opacity = String(range(p, 0.58, 0.64) * (1 - range(p, 0.72, 0.78)));
      caption.style.transform = `translate3d(0, ${(1 - range(p, 0.58, 0.66)) * 12}px, 0)`;

      // The MacBook's base rises with an ink apron and hands over to the page.
      groundRef.current!.style.transform = `translate3d(0, ${lerp(30, 0, lid)}vh, 0)`;

      // Readouts.
      hudRef.current!.style.opacity = String(range(p, 0.02, 0.1) * (1 - range(p, 0.62, 0.72)));
      const secs = 9 * 3600 + 41 * 60 + p * 5400;
      clockRef.current!.textContent = `${String(Math.floor(secs / 3600)).padStart(2, '0')}:${String(Math.floor((secs % 3600) / 60)).padStart(2, '0')}:${String(Math.floor(secs % 60)).padStart(2, '0')}`;
      openRef.current!.textContent = `${Math.round(clamp(open) * 100)}%`;
    });
  }, []);

  return (
    <section id="top" ref={rootRef} aria-label="Hood opens out of the notch" className="relative" style={{height: `${STAGE_VH}svh`}}>
      <div className="sticky top-0 h-screen-s overflow-hidden bg-lid">
        {/* The screen: wallpaper, menu bar, notch and pointer, clipped into the lid as the camera pulls back. */}
        <div ref={screenRef} className="absolute inset-0 overflow-hidden will-change-transform">
          <div ref={skyRef} aria-hidden="true" className="wallpaper absolute -inset-[8%] will-change-transform" />

          <div ref={barRef} aria-hidden="true" className="absolute inset-x-0 top-0 flex h-[30px] items-center gap-5 bg-black/20 px-4 text-[13px] font-medium text-white backdrop-blur-md md:px-5">
            <svg viewBox="0 0 17 20" className="h-3.5 fill-white"><path d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9C3.5 4.8 1.9 5.8 1 7.4c-1.8 3.2-.5 7.9 1.3 10.5.9 1.3 1.9 2.7 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.6 1-1.5 1.4-2.9 1.4-3-.1 0-2.6-1-2.6-4.3zM11.6 3c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z" /></svg>
            <span className="font-semibold">Finder</span>
            <span className="max-sm:hidden">File</span>
            <span className="max-sm:hidden">Edit</span>
            <span className="max-md:hidden">View</span>
            <span className="ml-auto tabular-nums">Mon 21 Dec&nbsp;&nbsp;9:41</span>
          </div>

          {/* Title sits between the wallpaper and the notch. */}
          <div ref={titleRef} className="pointer-events-none absolute inset-x-0 top-[50%] text-center md:top-[54%]" style={{opacity: 0}}>
            {/* The kicker sits inside the h1 so the page's main heading says what Hood is, not just its name. */}
            <h1 className="font-display text-hero text-white [text-shadow:0_4px_40px_rgb(0_0_0/0.35)]">
              <span className="block" style={{marginRight: '-0.24em'}}>
                {hero.title}
              </span>
              <span className="mt-4 block font-mono text-label text-white/85 uppercase [text-shadow:none]">{hero.kicker}</span>
            </h1>
          </div>

          {/* The notch, and the panel it opens into. */}
          <div ref={panelRef} className="absolute top-0 left-1/2 w-[min(98vw,1060px)] will-change-transform md:w-[min(66vw,1060px)]" style={{transform: 'translate3d(-50%,0,0)'}}>
            <img src="/media/hood/panel-home.webp" alt="Hood's dashboard open beneath the notch: now playing, up next, weather and quick toggles" width={1720} height={720} className="block w-full" fetchPriority="high" />
          </div>
          <img
            ref={stripRef}
            src="/media/hood/strip-music.webp"
            alt=""
            aria-hidden="true"
            className="absolute top-0 left-1/2 w-[min(98vw,1060px)] will-change-transform md:w-[min(66vw,1060px)]"
            style={{opacity: 0, transform: 'translate3d(-50%,0,0)'}}
          />

          <p ref={captionRef} className="pointer-events-none absolute inset-x-0 top-[60%] text-center font-display text-lead text-white [text-shadow:0_2px_24px_rgb(0_0_0/0.4)] md:top-[58%]" style={{opacity: 0}}>
            Hover the notch. <span className="font-serif text-[1.15em] italic">Nineteen</span> tools fold out.
          </p>

          {/* The pointer. */}
          <svg ref={cursorRef} aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute top-0 left-0 size-7 drop-shadow-[0_2px_6px_rgb(0_0_0/0.5)]" style={{opacity: 0}}>
            <path d="M5 2.5v17.2l4.3-4.1 2.7 6.2 2.6-1.1-2.7-6.1 6-.2z" fill="#fff" stroke="#000" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
        </div>

        {/* The MacBook's base. Its ink apron below hands straight over to the page. */}
        <div ref={groundRef} aria-hidden="true" className="absolute inset-x-0 top-[93%] will-change-transform">
          <div className="mx-auto h-[3vh] w-[104%] -translate-x-[2%] rounded-b-[40px] bg-[linear-gradient(180deg,#3a3d46,#17181d)] shadow-[0_-1px_0_rgb(255_255_255/0.18)_inset]" />
          <div className="h-[110vh] bg-void" />
        </div>

        {/* Dust on the screen. */}
        <div
          ref={veilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 50% at 30% 40%, rgba(150,160,190,0.45), transparent 70%), radial-gradient(50% 60% at 75% 60%, rgba(120,110,160,0.4), transparent 70%), radial-gradient(80% 80% at 50% 50%, rgba(18,20,30,0.88), rgba(5,7,12,0.96))',
          }}
        >
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 text-center">
            <p className="font-mono text-label text-regolith/80 uppercase">{hero.veil}</p>
            <p className="mt-3 font-display text-[0.8125rem] tracking-[0.5em] text-white/90 uppercase" style={{marginRight: '-0.5em'}}>
              {hero.scroll}
            </p>
            <span aria-hidden="true" className="mt-6 inline-block animate-bounce text-regolith/70 motion-reduce:animate-none">
              ↓
            </span>
          </div>
        </div>
        <canvas ref={dustRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />

        {/* Readouts. */}
        <div ref={hudRef} aria-hidden="true" className="pointer-events-none absolute inset-4 font-mono text-[0.625rem] tracking-[0.14em] text-white/80 uppercase sm:inset-6 md:text-label" style={{opacity: 0}}>
          {/* Top readouts only where there's room beside the panel. */}
          <div className="absolute top-16 left-3 space-y-1 max-md:hidden md:top-20 md:left-4">
            <p ref={clockRef} className="tabular-nums">09:41:00</p>
            <p className="text-white/50">Local time</p>
          </div>
          <div className="absolute top-16 right-3 space-y-1 text-right max-md:hidden md:top-20 md:right-4">
            <p>
              Notch <span ref={openRef} className="text-earth tabular-nums">0%</span>
            </p>
            <p className="text-white/50">Open</p>
          </div>
          <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4">{hero.site}</div>
          <div className="absolute right-3 bottom-3 flex items-center gap-2 md:right-4 md:bottom-4">
            Scroll <span className="inline-block animate-bounce motion-reduce:animate-none">↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
