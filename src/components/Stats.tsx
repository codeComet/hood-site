import {useEffect, useState, type FormEvent} from 'react';
import {brand} from '../content';

type Stats = {total: number; days: {date: string; count: number}[]; versions: Record<string, number>};

const STORE = 'hood-stats-key';
const read = () => {
  try {
    return localStorage.getItem(STORE) ?? '';
  } catch {
    return '';
  }
};

/** /stats: private download counts. The key is STATS_KEY, kept in this browser once entered. */
export function Stats() {
  const [key, setKey] = useState(read);
  const [draft, setDraft] = useState('');
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!key) return;
    fetch('/api/stats', {headers: {Authorization: `Bearer ${key}`}})
      .then(async (r) => {
        if (r.status === 401) throw new Error('That key isn’t right.');
        if (!r.ok) throw new Error(`The counter didn’t answer (${r.status}).`);
        setStats(await r.json());
        setError('');
        try {
          localStorage.setItem(STORE, key);
        } catch {
          /* private window: ask again next time */
        }
      })
      .catch((e: Error) => {
        setError(e.message);
        setStats(null);
        if (e.message.includes('key')) setKey('');
      });
  }, [key]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setKey(draft.trim());
  };

  const today = stats?.days[stats.days.length - 1]?.count ?? 0;
  const week = stats?.days.slice(-7).reduce((n, d) => n + d.count, 0) ?? 0;
  const month = stats?.days.reduce((n, d) => n + d.count, 0) ?? 0;
  const peak = Math.max(1, ...(stats?.days.map((d) => d.count) ?? [0]));

  return (
    <div className="min-h-screen bg-void px-4 pt-6 pb-20 sm:px-6 md:px-[6vw]">
      <header className="flex items-center justify-between">
        <a href="/" className="flex items-center gap-2.5 text-white">
          <img src="/icon.png" alt="" aria-hidden="true" className="size-7" />
          <span className="font-display text-[0.9375rem] tracking-[0.36em]">{brand.wordmark}</span>
        </a>
        {stats && (
          <button
            type="button"
            onClick={() => {
              try {
                localStorage.removeItem(STORE);
              } catch {
                /* nothing stored */
              }
              setKey('');
              setStats(null);
            }}
            className="font-mono text-label text-regolith/60 uppercase hover:text-white"
          >
            Sign out
          </button>
        )}
      </header>

      <h1 className="mt-14 font-display text-display text-white">Downloads</h1>

      {!stats ? (
        <form onSubmit={submit} className="mt-10 flex max-w-[28rem] flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="stats-key">
            Dashboard key
          </label>
          <input
            id="stats-key"
            type="password"
            autoComplete="current-password"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Dashboard key"
            className="h-12 flex-1 rounded-full bg-white/5 px-5 text-white ring-1 ring-white/15 outline-none placeholder:text-regolith/40 focus:ring-earth/60"
          />
          <button type="submit" className="h-12 rounded-full bg-earth px-6 font-semibold text-[#1a0d00] hover:bg-[#ffb060]">
            {key && !error ? 'Loading…' : 'Open'}
          </button>
          {error && <p className="text-[0.875rem] text-[#ff8a7a] sm:basis-full">{error}</p>}
        </form>
      ) : (
        <>
          <dl className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ['All time', stats.total],
              ['Today', today],
              ['Last 7 days', week],
              ['Last 30 days', month],
            ].map(([label, n]) => (
              <div key={label} className="rounded-[20px] bg-white/[0.04] p-5 ring-1 ring-white/10">
                <dt className="font-mono text-label text-regolith/60 uppercase">{label}</dt>
                <dd className="mt-3 font-display text-[2.5rem] leading-none text-white tabular-nums">{n.toLocaleString()}</dd>
              </div>
            ))}
          </dl>

          <section className="mt-6 rounded-[20px] bg-white/[0.04] p-5 ring-1 ring-white/10" aria-label="Downloads per day, last 30 days">
            <p className="font-mono text-label text-regolith/60 uppercase">Per day · last 30 days</p>
            <ol className="mt-6 flex h-48 items-end gap-[3px]">
              {stats.days.map((d) => (
                <li key={d.date} className="group relative flex h-full flex-1 items-end" title={`${d.date}: ${d.count}`}>
                  <span className="w-full rounded-t-[3px] bg-earth/80 transition-colors group-hover:bg-earth" style={{height: `${Math.max(d.count ? 4 : 1, (d.count / peak) * 100)}%`, opacity: d.count ? 1 : 0.25}} />
                  <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-md bg-void-2 px-2 py-1 font-mono text-[0.6875rem] whitespace-nowrap text-white opacity-0 ring-1 ring-white/15 group-hover:opacity-100">
                    {d.date.slice(5)} · {d.count}
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-2 flex justify-between font-mono text-[0.625rem] text-regolith/50">
              <span>{stats.days[0].date.slice(5)}</span>
              <span>today</span>
            </div>
          </section>

          {Object.keys(stats.versions).length > 0 && (
            <section className="mt-6 rounded-[20px] bg-white/[0.04] p-5 ring-1 ring-white/10">
              <p className="font-mono text-label text-regolith/60 uppercase">By version</p>
              <ul className="mt-4 space-y-2">
                {Object.entries(stats.versions)
                  .sort(([a], [b]) => b.localeCompare(a, undefined, {numeric: true}))
                  .map(([v, n]) => (
                    <li key={v} className="flex justify-between text-[0.9375rem] text-regolith/85">
                      <span>Hood {v}</span>
                      <span className="tabular-nums text-white">{n.toLocaleString()}</span>
                    </li>
                  ))}
              </ul>
            </section>
          )}

          <p className="mt-6 text-[0.8125rem] text-regolith/45">Counted when someone clicks a download button. Counting started 21 Dec 2026; earlier downloads aren’t included.</p>
        </>
      )}
    </div>
  );
}
