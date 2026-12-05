import { useEffect, useMemo, useState } from "react";
import { Icon } from "./ui/Icon";
import { DEFAULT_CHECK, filterJobs, JOBS, TRADEMIGO_CHECKS, type Job, type TradeCategory } from "./lib/jobs";

const SITE = "https://www.trademigo.co.uk";
const RULE_ICON = { law: "alert", regs: "info", none: "check" } as const;

/** TradeMigo's local trade pages, for the "Find ... in Slough" link under an answer. */
const TRADE_PAGE: Partial<Record<TradeCategory, [slug: string, name: string]>> = {
  plumber: ["plumbers", "plumbers"], electrician: ["electricians", "electricians"], handyman: ["handyman", "handymen"],
  cleaner: ["cleaners", "cleaners"], gardener: ["gardeners", "gardeners"], builder: ["builders", "builders"], roofer: ["roofers", "roofers"],
  painter: ["painters-decorators", "painters and decorators"], removals: ["man-with-a-van", "man with a van services"], "mobile-mechanic": ["mobile-mechanics", "mobile mechanics"],
};

/** "Who do I need?" checker. The search box only filters what's shown. Nothing is sent or saved. */
export function WhoDoINeed() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  // Open the job named in the address (e.g. #new-boiler) so answers can be linked and shared.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (JOBS.some((j) => j.id === id)) { setOpen(id); requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" })); }
  }, []);

  const shown = useMemo(() => filterJobs(query), [query]);
  const groups = [...new Set(shown.map((j) => j.group))];

  const toggle = (id: string) => {
    const next = open === id ? null : id;
    setOpen(next);
    history.replaceState(null, "", next ? `#${next}` : window.location.pathname + window.location.search);
  };

  return (
    <div className="wdn stack-lg">
      <div className="glass qc-card">
        <label className="field">
          <span className="label">What&rsquo;s the job?</span>
          <input className="input" type="search" value={query} placeholder="Try boiler, fuse box, windows, loft…" onChange={(e) => setQuery(e.target.value)} />
        </label>
        <p className="help" style={{ margin: 0 }}>Pick a job to see who can legally do it, what to check and the paperwork to keep. Rules are for England.</p>
      </div>

      {shown.length === 0 && (
        <div className="glass qc-card"><p style={{ margin: 0 }}>No match for that. Try a simpler word, or <a href={`${SITE}/get-quotes`} className="link">post your job</a> and the right trades will quote.</p></div>
      )}

      {groups.map((g) => (
        <section key={g} className="stack" aria-label={g}>
          <h2 className="h2" style={{ margin: 0 }}>{g}</h2>
          <div className="glass wdn-list">
            {shown.filter((j) => j.group === g).map((j) => <Answer key={j.id} job={j} open={open === j.id} onToggle={() => toggle(j.id)} />)}
          </div>
        </section>
      ))}
    </div>
  );
}

function Answer({ job: j, open, onToggle }: { job: Job; open: boolean; onToggle: () => void }) {
  const page = TRADE_PAGE[j.category];
  return (
    <div className="wdn-item" id={j.id}>
      <button type="button" className="wdn-head" aria-expanded={open} aria-controls={`${j.id}-a`} onClick={onToggle}>
        <span className="wdn-title">{j.label}</span>
        <span className={`wdn-rule wdn-${j.rule}`}><Icon name={RULE_ICON[j.rule]} size={14} />{j.ruleLabel}</span>
        <Icon name="chevron" size={20} className="wdn-chev" />
      </button>
      <div id={`${j.id}-a`} className="wdn-body" hidden={!open}>
        <p className="wdn-who"><strong>Who you need:</strong> {j.who}.</p>
        <h3>What the rules say</h3>
        <ul>{j.law.map((x) => <li key={x}>{x}</li>)}</ul>
        <h3>Check before they start</h3>
        <ul>{j.check.map((x) => <li key={x}>{x}</li>)}</ul>
        <h3>Paperwork to keep</h3>
        <ul>{j.paperwork.map((x) => <li key={x}>{x}</li>)}</ul>
        <p className="wdn-tm"><Icon name="shield" size={16} /><span>{TRADEMIGO_CHECKS[j.category] ?? DEFAULT_CHECK}</span></p>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <span className="row" style={{ gap: 12, flexWrap: "wrap" }}>
            <a href={`${SITE}/get-quotes?category=${j.category}`} className="btn btn-primary btn-sm">Get quotes for this job<Icon name="arrow" size={16} /></a>
            {page && <a href={`${SITE}/tradespeople/slough/${page[0]}`} className="link">Find {page[1]} in Slough</a>}
          </span>
          {j.sources.length > 0 && (
            <span className="help wdn-sources">Sources: {j.sources.map((s, i) => <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noopener noreferrer" className="link">{s.label}</a></span>)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
