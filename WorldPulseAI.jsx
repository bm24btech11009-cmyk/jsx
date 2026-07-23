import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Radio, Globe2, Landmark, Briefcase, Cpu, FlaskConical, HeartPulse, CloudSun,
  Trophy, Clapperboard, Palette, Search, Bookmark, BookmarkCheck, Sun, Moon,
  MessageCircle, X, ChevronRight, ChevronDown, Sparkles, Layers, ArrowLeft,
  Clock, Share2, MapPin, Send, Filter, TrendingUp, ExternalLink, Menu, Info,
  ChevronLeft, RefreshCw
} from "lucide-react";

/* =========================================================================
   DESIGN TOKENS (see <style> block below for the full custom CSS)
   ink        #05070B  page background (dark)
   navy       #0E1420  card / panel background (dark)
   navy2      #161D2E  elevated card (dark)
   paper      #F3F1EA  page background (light)
   card-lt    #FFFFFF  card background (light)
   signal-blue #2E6FF2 primary accent / links / live
   signal-red  #E9364B breaking news / danger
   signal-green #22C55E positive sentiment
   signal-amber #F5A623 neutral / mixed sentiment
   ========================================================================= */

/* -------------------------------------------------------------------------
   CATEGORY CONFIG
------------------------------------------------------------------------- */
const CATEGORIES = [
  { id: "breaking", label: "Breaking News", icon: Radio },
  { id: "world", label: "World", icon: Globe2 },
  { id: "politics", label: "Politics", icon: Landmark },
  { id: "business", label: "Business", icon: Briefcase },
  { id: "technology", label: "Technology", icon: Cpu },
  { id: "science", label: "Science", icon: FlaskConical },
  { id: "health", label: "Health", icon: HeartPulse },
  { id: "climate", label: "Climate", icon: CloudSun },
  { id: "sports", label: "Sports", icon: Trophy },
  { id: "entertainment", label: "Entertainment", icon: Clapperboard },
  { id: "culture", label: "Culture", icon: Palette },
];
const catMeta = (id) => CATEGORIES.find((c) => c.id === id) || CATEGORIES[1];

const CAT_GRADIENT = {
  breaking: "linear-gradient(135deg,#3a0d14,#e9364b)",
  world: "linear-gradient(135deg,#0b2140,#2e6ff2)",
  politics: "linear-gradient(135deg,#1c1330,#6a4bd6)",
  business: "linear-gradient(135deg,#0e2a22,#1fae7c)",
  technology: "linear-gradient(135deg,#0d1b33,#3aa0e0)",
  science: "linear-gradient(135deg,#111b2e,#7d5fe0)",
  health: "linear-gradient(135deg,#2a0f18,#e0527e)",
  climate: "linear-gradient(135deg,#08251f,#2fbf8f)",
  sports: "linear-gradient(135deg,#2a1706,#f0932b)",
  entertainment: "linear-gradient(135deg,#25102f,#c04bd6)",
  culture: "linear-gradient(135deg,#231506,#d6a24b)",
};

/* -------------------------------------------------------------------------
   MOCK ARTICLES  (all clearly demo / simulated content, generic entities)
------------------------------------------------------------------------- */
const RAW_ARTICLES = [
  { id: "a1", category: "breaking", title: "Emergency Session Called After Cross-Border Grid Outage Ripples Through Three Nations", summary: "Simulated wire report: officials from three neighbouring countries convened an emergency call after a cascading power failure disrupted transit and hospitals overnight.", source: "Meridian Wire", country: "Germany", time: "12m ago", sentiment: "negative", trending: true, breaking: true, readTime: "3 min" },
  { id: "a2", category: "breaking", title: "Coastal Evacuation Lifted as Storm System Weakens Ahead of Schedule", summary: "Demo bulletin: forecasters downgraded the coastal warning after the simulated storm system lost strength faster than initial models predicted.", source: "Harbor Signal", country: "Philippines", time: "38m ago", sentiment: "positive", trending: true, breaking: true, readTime: "2 min" },
  { id: "a3", category: "world", title: "Regional Leaders Sign Framework to Ease Cross-Border Trade Delays", summary: "A fictional trade bloc of five nations agreed on a simplified customs framework meant to cut average clearance time at land borders.", source: "Continental Post", country: "Brazil", time: "1h ago", sentiment: "positive", trending: false, readTime: "4 min" },
  { id: "a4", category: "world", title: "Refugee Resettlement Program Expands Capacity in Second Phase", summary: "Demo coverage of a simulated resettlement initiative adding processing centres across four cities to reduce backlog times.", source: "Global Ledger", country: "Kenya", time: "3h ago", sentiment: "neutral", trending: false, readTime: "5 min" },
  { id: "a5", category: "world", title: "Island Nations Coalition Pushes for Faster Climate Adaptation Fund Access", summary: "A simulated coalition of Pacific island states called for streamlined disbursement rules ahead of a planned funding summit.", source: "Pacific Dispatch", country: "Fiji", time: "6h ago", sentiment: "neutral", trending: false, readTime: "3 min" },
  { id: "a6", category: "politics", title: "Coalition Government Survives Confidence Vote by Narrow Margin", summary: "Demo scenario: a fictional ruling coalition held on after a tense confidence vote centred on a stalled budget bill.", source: "Statehouse Daily", country: "United Kingdom", time: "2h ago", sentiment: "neutral", trending: true, readTime: "4 min" },
  { id: "a7", category: "politics", title: "Electoral Commission Proposes New Rules for Campaign Finance Disclosure", summary: "Simulated policy brief: an independent electoral body recommended tighter reporting windows for campaign donations above a set threshold.", source: "Statehouse Daily", country: "Canada", time: "5h ago", sentiment: "neutral", trending: false, readTime: "3 min" },
  { id: "a8", category: "politics", title: "Opposition Bloc Unveils Shadow Budget Ahead of Autumn Session", summary: "Demo article describing a fictional opposition alliance's counter-budget proposal focused on infrastructure spending.", source: "Continental Post", country: "Australia", time: "9h ago", sentiment: "neutral", trending: false, readTime: "5 min" },
  { id: "a9", category: "business", title: "Regional Bank Merger Cleared With Conditions on Branch Closures", summary: "Simulated regulator approval of a mid-size bank merger, contingent on maintaining branches in under-served districts for two years.", source: "Meridian Bank Wire", country: "United States", time: "1h ago", sentiment: "neutral", trending: true, readTime: "4 min" },
  { id: "a10", category: "business", title: "Shipping Rates Ease as Port Congestion Clears Faster Than Expected", summary: "Demo market note: simulated freight indices dropped for a third straight week as backlog at major container ports eased.", source: "Cargo Ledger", country: "Singapore", time: "4h ago", sentiment: "positive", trending: false, readTime: "3 min" },
  { id: "a11", category: "business", title: "Retail Chain Announces Restructuring Plan Affecting Regional Warehouses", summary: "Simulated corporate filing describes a fictional retailer's plan to consolidate three regional distribution hubs into one.", source: "Market Ledger", country: "France", time: "7h ago", sentiment: "negative", trending: false, readTime: "4 min" },
  { id: "a12", category: "technology", title: "Open-Source Model Release Focuses on On-Device Efficiency Gains", summary: "Demo tech brief: a simulated research lab published benchmarks for a compact model tuned to run on consumer hardware.", source: "Circuit Daily", country: "South Korea", time: "45m ago", sentiment: "positive", trending: true, readTime: "5 min" },
  { id: "a13", category: "technology", title: "Regulators Open Inquiry Into App Store Payment Practices", summary: "Simulated inquiry announcement: a fictional regulator is examining whether in-app payment rules disadvantage smaller developers.", source: "Circuit Daily", country: "Japan", time: "3h ago", sentiment: "negative", trending: false, readTime: "3 min" },
  { id: "a14", category: "technology", title: "Undersea Cable Repair Restores Full Regional Internet Capacity", summary: "Demo infrastructure update: crews completed repairs on a simulated undersea cable, restoring bandwidth across the affected region.", source: "Network Signal", country: "Egypt", time: "10h ago", sentiment: "positive", trending: false, readTime: "2 min" },
  { id: "a15", category: "science", title: "Deep-Sea Expedition Catalogues Dozens of Previously Unrecorded Species", summary: "Simulated research summary: a fictional marine institute's submersible survey recorded new specimens along a volcanic ridge.", source: "Field Notes Journal", country: "New Zealand", time: "2h ago", sentiment: "positive", trending: false, readTime: "6 min" },
  { id: "a16", category: "science", title: "Telescope Array Detects Faint Signal From Distant Star Cluster", summary: "Demo astronomy note: researchers flagged a faint repeating signal for follow-up observation, cautioning it is likely a natural phenomenon.", source: "Orbital Review", country: "Chile", time: "8h ago", sentiment: "neutral", trending: true, readTime: "4 min" },
  { id: "a17", category: "health", title: "Simulated Trial Shows Promising Early Results for Seasonal Antiviral", summary: "Demo health report: an early-phase simulated trial reported reduced symptom duration, with researchers urging caution pending larger studies.", source: "Clinic Wire", country: "Switzerland", time: "1h ago", sentiment: "positive", trending: true, readTime: "5 min" },
  { id: "a18", category: "health", title: "Health Ministry Expands Rural Telemedicine Access Program", summary: "Simulated policy update describing an expanded telemedicine rollout aimed at under-served rural districts.", source: "Public Health Ledger", country: "India", time: "5h ago", sentiment: "positive", trending: false, readTime: "3 min" },
  { id: "a19", category: "climate", title: "Coral Restoration Project Reports Higher Survival Rates in Second Year", summary: "Demo environmental update: a simulated restoration program recorded improved coral survival using a revised transplanting method.", source: "Earth Signal", country: "Australia", time: "3h ago", sentiment: "positive", trending: false, readTime: "4 min" },
  { id: "a20", category: "climate", title: "Drought Monitor Flags Expanding Dry Zone Across Farming Belt", summary: "Simulated agricultural bulletin: monitoring data shows an expanding dry zone, prompting water-use advisories for the season.", source: "Earth Signal", country: "Argentina", time: "6h ago", sentiment: "negative", trending: true, readTime: "3 min" },
  { id: "a21", category: "sports", title: "Underdog Squad Advances to Final After Penalty Shootout Thriller", summary: "Demo sports recap: a simulated lower-seeded team advanced on penalties after a scoreless draw through extra time.", source: "Pitchside Daily", country: "Argentina", time: "50m ago", sentiment: "positive", trending: true, readTime: "3 min" },
  { id: "a22", category: "sports", title: "Veteran Athlete Announces Retirement After Record-Setting Season", summary: "Simulated sports feature marking a fictional athlete's decision to retire following a career-best year.", source: "Pitchside Daily", country: "Kenya", time: "9h ago", sentiment: "neutral", trending: false, readTime: "4 min" },
  { id: "a23", category: "entertainment", title: "Streaming Series Finale Breaks Simulated Platform Viewership Record", summary: "Demo entertainment note: a fictional streaming platform reported record simulated viewership for a series finale.", source: "Marquee Wire", country: "United States", time: "2h ago", sentiment: "positive", trending: true, readTime: "2 min" },
  { id: "a24", category: "entertainment", title: "Independent Film Wins Top Prize at Regional Festival", summary: "Simulated festival recap: a low-budget independent film took the top jury prize at a fictional regional festival.", source: "Marquee Wire", country: "South Korea", time: "11h ago", sentiment: "positive", trending: false, readTime: "3 min" },
  { id: "a25", category: "culture", title: "Museum Reopens After Restoration With Expanded Textile Wing", summary: "Demo culture piece: a simulated national museum reopened with a newly expanded wing dedicated to regional textile traditions.", source: "Heritage Ledger", country: "Egypt", time: "4h ago", sentiment: "positive", trending: false, readTime: "4 min" },
  { id: "a26", category: "culture", title: "City Council Approves Funding for Public Mural Restoration Project", summary: "Simulated local report: council members approved funds to restore a set of decades-old public murals downtown.", source: "Heritage Ledger", country: "Mexico", time: "7h ago", sentiment: "positive", trending: false, readTime: "2 min" },
];

// Long-form demo body copy shared across articles (kept generic + clearly simulated)
const bodyFor = (a) => [
  `${a.summary} This report is simulated demo content generated for the WorldPulse AI preview and does not describe a real event.`,
  `In a production deployment, this section would be populated by a licensed news API, with full attribution, original reporting, and verified sourcing pulled in real time. For now, WorldPulse AI is illustrating how aggregated coverage, layout, and AI tools would come together around a single story.`,
  `Editors on the simulated ${a.source} desk noted that follow-up coverage would typically track official statements, on-the-ground reporting, and expert reaction as the story develops. Readers in a live deployment would see this section update automatically.`,
  `This demo article is tagged under ${catMeta(a.category).label} and associated with ${a.country} for the purposes of the map and filter demonstrations elsewhere on this site.`,
];

const ARTICLES = RAW_ARTICLES.map((a) => ({
  ...a,
  gradient: CAT_GRADIENT[a.category],
  body: bodyFor(a),
}));

const SOURCES = [...new Set(ARTICLES.map((a) => a.source))];
const COUNTRIES = [...new Set(ARTICLES.map((a) => a.country))];
const LANGUAGES = ["English", "Spanish", "French", "German", "Arabic", "Hindi", "Japanese"];

/* -------------------------------------------------------------------------
   COMPARE PERSPECTIVES — mock alternate takes per article (demo only)
------------------------------------------------------------------------- */
const perspectivesFor = (a) => [
  { outlet: a.source, angle: "Original framing", stance: "Reports the core facts with a measured, wire-service tone.", lean: "neutral" },
  { outlet: SOURCES[(SOURCES.indexOf(a.source) + 1) % SOURCES.length], angle: "Economic angle", stance: "Emphasises cost, budget, and market implications of the same simulated event.", lean: a.sentiment === "negative" ? "cautious" : "optimistic" },
  { outlet: SOURCES[(SOURCES.indexOf(a.source) + 2) % SOURCES.length], angle: "Local impact angle", stance: "Focuses on how residents and local officials in the simulated report might be affected day to day.", lean: "human-interest" },
];

/* -------------------------------------------------------------------------
   TRENDING TOPICS (demo)
------------------------------------------------------------------------- */
const TRENDING_TOPICS = [
  { tag: "Grid Resilience", count: 812 },
  { tag: "Trade Framework", count: 640 },
  { tag: "On-Device AI", count: 588 },
  { tag: "Coral Restoration", count: 411 },
  { tag: "Confidence Vote", count: 372 },
  { tag: "Antiviral Trial", count: 305 },
];

/* -------------------------------------------------------------------------
   WORLD HOTSPOT MAP — programmatic dot-matrix continents + hotspot markers
------------------------------------------------------------------------- */
const GRID_COLS = 46;
const GRID_ROWS = 22;
const LANDMASSES = [
  { rows: [2, 8], cols: [4, 16] },
  { rows: [9, 10], cols: [7, 12] },
  { rows: [11, 19], cols: [10, 17], taper: true },
  { rows: [1, 3], cols: [15, 18] },
  { rows: [2, 7], cols: [19, 27] },
  { rows: [8, 17], cols: [19, 29], taper: true },
  { rows: [1, 5], cols: [27, 44] },
  { rows: [6, 10], cols: [27, 36] },
  { rows: [5, 10], cols: [34, 42] },
  { rows: [10, 13], cols: [35, 41] },
  { rows: [5, 7], cols: [43, 45] },
  { rows: [14, 18], cols: [38, 45], taper: true },
];
function buildGrid() {
  const grid = Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(0));
  LANDMASSES.forEach(({ rows: [r0, r1], cols: [c0, c1], taper }) => {
    for (let r = r0; r <= r1; r++) {
      let cs = c0, ce = c1;
      if (taper) {
        const t = (r - r0) / (r1 - r0);
        const shrink = Math.round(t * (c1 - c0) * 0.32);
        cs = c0 + shrink;
        ce = c1 - shrink;
      }
      for (let c = cs; c <= ce; c++) if (c >= 0 && c < GRID_COLS) grid[r][c] = 1;
    }
  });
  return grid;
}

const HOTSPOTS = [
  { id: "h1", country: "United States", x: 9, y: 6, count: 14, sentiment: "neutral" },
  { id: "h2", country: "Brazil", x: 13.5, y: 15, count: 7, sentiment: "positive" },
  { id: "h3", country: "United Kingdom", x: 20.5, y: 4, count: 9, sentiment: "neutral" },
  { id: "h4", country: "Germany", x: 23, y: 4.5, count: 11, sentiment: "negative" },
  { id: "h5", country: "Egypt", x: 24, y: 10, count: 6, sentiment: "positive" },
  { id: "h6", country: "Kenya", x: 25, y: 13, count: 5, sentiment: "neutral" },
  { id: "h7", country: "India", x: 33, y: 9, count: 10, sentiment: "positive" },
  { id: "h8", country: "Japan", x: 44, y: 6.5, count: 8, sentiment: "negative" },
  { id: "h9", country: "South Korea", x: 41, y: 7, count: 6, sentiment: "positive" },
  { id: "h10", country: "Australia", x: 41.5, y: 16, count: 9, sentiment: "positive" },
  { id: "h11", country: "Argentina", x: 12, y: 18, count: 7, sentiment: "negative" },
  { id: "h12", country: "Philippines", x: 40, y: 11, count: 8, sentiment: "positive" },
];

/* -------------------------------------------------------------------------
   TIME AGO helper for chat timestamps
------------------------------------------------------------------------- */
function nowStamp() {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/* =========================================================================
   SMALL SHARED UI PIECES
========================================================================= */
function SentimentBadge({ sentiment }) {
  const map = {
    positive: { label: "Positive", color: "var(--signal-green)" },
    neutral: { label: "Neutral", color: "var(--signal-amber)" },
    negative: { label: "Negative", color: "var(--signal-red)" },
  };
  const s = map[sentiment] || map.neutral;
  return (
    <span className="wp-badge" style={{ "--dot": s.color }}>
      <span className="wp-badge-dot" />
      {s.label}
    </span>
  );
}

function CategoryBadge({ category, compact }) {
  const meta = catMeta(category);
  const Icon = meta.icon;
  return (
    <span className="wp-cat-badge" data-cat={category}>
      <Icon size={compact ? 11 : 12} aria-hidden="true" />
      {!compact && meta.label}
    </span>
  );
}

function ArticleThumb({ article, height = 160 }) {
  const meta = catMeta(article.category);
  const Icon = meta.icon;
  return (
    <div className="wp-thumb" style={{ background: article.gradient, height }}>
      <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
      <span className="wp-thumb-demo">DEMO IMAGE</span>
    </div>
  );
}

function Skeleton({ height = 160 }) {
  return <div className="wp-skel" style={{ height }} />;
}

/* =========================================================================
   ARTICLE CARD
========================================================================= */
function ArticleCard({ article, bookmarked, onToggleBookmark, onOpen, onCompare, size = "md" }) {
  const [showSummary, setShowSummary] = useState(false);
  return (
    <article className={`wp-card wp-card-${size}`}>
      <button className="wp-card-media" onClick={() => onOpen(article.id)} aria-label={`Open article: ${article.title}`}>
        <ArticleThumb article={article} height={size === "lg" ? 240 : size === "sm" ? 120 : 160} />
        {article.breaking && <span className="wp-live-chip">LIVE</span>}
      </button>
      <div className="wp-card-body">
        <div className="wp-card-meta-row">
          <CategoryBadge category={article.category} compact={size === "sm"} />
          <SentimentBadge sentiment={article.sentiment} />
        </div>
        <button className="wp-card-title" onClick={() => onOpen(article.id)}>
          {article.title}
        </button>
        {size !== "sm" && <p className="wp-card-summary">{article.summary}</p>}
        <div className="wp-card-footer">
          <span className="wp-source">{article.source}</span>
          <span className="wp-dot-sep">•</span>
          <span className="wp-time"><Clock size={11} aria-hidden="true" /> {article.time}</span>
          <span className="wp-dot-sep">•</span>
          <span className="wp-country"><MapPin size={11} aria-hidden="true" /> {article.country}</span>
        </div>
        <div className="wp-card-actions">
          <button
            className="wp-chip-btn"
            onClick={() => setShowSummary((s) => !s)}
            aria-expanded={showSummary}
            aria-label="Generate AI summary of this article"
          >
            <Sparkles size={13} aria-hidden="true" /> AI summary
          </button>
          <button className="wp-chip-btn" onClick={() => onCompare(article.id)} aria-label="Compare perspectives across sources">
            <Layers size={13} aria-hidden="true" /> Compare
          </button>
          <button
            className="wp-icon-btn wp-bookmark-btn"
            onClick={() => onToggleBookmark(article.id)}
            aria-label={bookmarked ? "Remove bookmark" : "Save article"}
            aria-pressed={bookmarked}
          >
            {bookmarked ? <BookmarkCheck size={15} aria-hidden="true" /> : <Bookmark size={15} aria-hidden="true" />}
          </button>
        </div>
        {showSummary && (
          <div className="wp-ai-summary" role="status">
            <div className="wp-ai-summary-head"><Sparkles size={12} aria-hidden="true" /> AI summary <span className="wp-demo-tag">DEMO</span></div>
            <p>
              In brief: {article.title.split(":")[0]}. Reported by {article.source} in {article.country}, sentiment reads {article.sentiment}.
              This neutral recap is generated for preview purposes only.
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

/* =========================================================================
   COMPARE PERSPECTIVES MODAL
========================================================================= */
function ComparePanel({ article, onClose }) {
  if (!article) return null;
  const persp = perspectivesFor(article);
  return (
    <div className="wp-overlay" role="dialog" aria-modal="true" aria-label="Compare perspectives">
      <div className="wp-overlay-backdrop" onClick={onClose} />
      <div className="wp-modal">
        <div className="wp-modal-head">
          <div>
            <h3>Compare perspectives</h3>
            <p className="wp-modal-sub">{article.title}</p>
          </div>
          <button className="wp-icon-btn" onClick={onClose} aria-label="Close compare perspectives"><X size={18} aria-hidden="true" /></button>
        </div>
        <p className="wp-demo-note"><Info size={13} aria-hidden="true" /> Demo content — these are simulated outlet takes for illustration, not real reporting.</p>
        <div className="wp-persp-grid">
          {persp.map((p, i) => (
            <div className="wp-persp-card" key={i}>
              <div className="wp-persp-outlet">{p.outlet}</div>
              <div className="wp-persp-angle">{p.angle}</div>
              <p className="wp-persp-stance">{p.stance}</p>
              <span className="wp-persp-lean">{p.lean}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   BREAKING TICKER
========================================================================= */
function BreakingTicker({ items, onOpen }) {
  const loop = [...items, ...items];
  return (
    <div className="wp-ticker" role="marquee" aria-label="Breaking news ticker">
      <span className="wp-ticker-tag"><Radio size={12} aria-hidden="true" /> LIVE</span>
      <div className="wp-ticker-track">
        <div className="wp-ticker-inner">
          {loop.map((a, i) => (
            <button key={i} className="wp-ticker-item" onClick={() => onOpen(a.id)}>
              {a.title}
              <span className="wp-ticker-sep">///</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   WORLD HOTSPOT MAP
========================================================================= */
function WorldMap({ onSelectCountry, selectedCountry }) {
  const grid = useMemo(buildGrid, []);
  const [hover, setHover] = useState(null);
  const maxCount = Math.max(...HOTSPOTS.map((h) => h.count));

  return (
    <div className="wp-map-wrap">
      <div className="wp-map-grid" style={{ gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)` }} aria-hidden="true">
        {grid.map((row, r) =>
          row.map((land, c) => (
            <span key={`${r}-${c}`} className={land ? "wp-map-dot wp-map-dot-land" : "wp-map-dot"} />
          ))
        )}
      </div>
      <div className="wp-map-markers">
        {HOTSPOTS.map((h) => {
          const size = 10 + (h.count / maxCount) * 16;
          const active = selectedCountry === h.country;
          const color =
            h.sentiment === "positive" ? "var(--signal-green)" : h.sentiment === "negative" ? "var(--signal-red)" : "var(--signal-amber)";
          return (
            <button
              key={h.id}
              className={`wp-hotspot ${active ? "wp-hotspot-active" : ""}`}
              style={{ left: `${(h.x / GRID_COLS) * 100}%`, top: `${(h.y / GRID_ROWS) * 100}%`, "--hs": color, "--hsize": `${size}px` }}
              onMouseEnter={() => setHover(h.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(h.id)}
              onBlur={() => setHover(null)}
              onClick={() => onSelectCountry(active ? null : h.country)}
              aria-pressed={active}
              aria-label={`${h.country}: ${h.count} stories, ${h.sentiment} sentiment`}
            >
              <span className="wp-hotspot-ring" />
              <span className="wp-hotspot-core" />
              {hover === h.id && (
                <span className="wp-hotspot-tip">
                  <strong>{h.country}</strong>
                  <span>{h.count} stories · {h.sentiment}</span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   TRENDING PANEL
========================================================================= */
function TrendingPanel({ onSearch }) {
  const max = Math.max(...TRENDING_TOPICS.map((t) => t.count));
  return (
    <div className="wp-panel">
      <div className="wp-panel-head">
        <h3><TrendingUp size={16} aria-hidden="true" /> Trending topics</h3>
        <span className="wp-demo-tag">DEMO</span>
      </div>
      <ol className="wp-trend-list">
        {TRENDING_TOPICS.map((t, i) => (
          <li key={t.tag}>
            <button className="wp-trend-item" onClick={() => onSearch(t.tag)}>
              <span className="wp-trend-rank">{String(i + 1).padStart(2, "0")}</span>
              <span className="wp-trend-name">{t.tag}</span>
              <span className="wp-trend-bar-track"><span className="wp-trend-bar" style={{ width: `${(t.count / max) * 100}%` }} /></span>
              <span className="wp-trend-count">{t.count}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* =========================================================================
   HEADER / NAV
========================================================================= */
function Header({
  theme, toggleTheme, query, setQuery, onSearchSubmit, activeCategory, onCategory,
  onOpenChat, onOpenBookmarks, bookmarkCount, onLogoClick, mobileNavOpen, setMobileNavOpen,
}) {
  return (
    <header className="wp-header">
      <div className="wp-header-top">
        <div className="wp-header-left">
          <button className="wp-icon-btn wp-only-mobile" onClick={() => setMobileNavOpen((o) => !o)} aria-label="Toggle category menu" aria-expanded={mobileNavOpen}>
            <Menu size={20} aria-hidden="true" />
          </button>
          <button className="wp-logo" onClick={onLogoClick} aria-label="WorldPulse AI home">
            <span className="wp-logo-pulse" aria-hidden="true">
              <svg viewBox="0 0 40 20" width="26" height="14"><polyline points="0,10 9,10 12,2 16,18 20,6 23,10 40,10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <span className="wp-logo-text">WorldPulse <span className="wp-logo-ai">AI</span></span>
          </button>
        </div>

        <form className="wp-search" onSubmit={(e) => { e.preventDefault(); onSearchSubmit(); }} role="search">
          <Search size={16} aria-hidden="true" />
          <input
            type="text"
            placeholder="Search articles, countries, topics, sources"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search articles, countries, topics, and sources"
          />
        </form>

        <div className="wp-header-right">
          <span className="wp-live-indicator" title="Simulated live indicator — demo data only">
            <span className="wp-live-dot" /> LIVE <span className="wp-demo-tag">DEMO</span>
          </span>
          <button className="wp-icon-btn" onClick={onOpenBookmarks} aria-label={`Saved articles (${bookmarkCount})`}>
            <Bookmark size={18} aria-hidden="true" />
            {bookmarkCount > 0 && <span className="wp-badge-count">{bookmarkCount}</span>}
          </button>
          <button className="wp-icon-btn" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
            {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button className="wp-chat-btn" onClick={onOpenChat} aria-label="Open Ask WorldPulse AI chat">
            <MessageCircle size={16} aria-hidden="true" /> <span className="wp-only-desktop">Ask AI</span>
          </button>
        </div>
      </div>

      <nav className={`wp-cat-nav ${mobileNavOpen ? "wp-cat-nav-open" : ""}`} aria-label="Categories">
        <button className={`wp-cat-pill ${!activeCategory ? "wp-cat-pill-active" : ""}`} onClick={() => onCategory(null)}>
          All
        </button>
        {CATEGORIES.map((c) => {
          const Icon = c.icon;
          return (
            <button
              key={c.id}
              className={`wp-cat-pill ${activeCategory === c.id ? "wp-cat-pill-active" : ""}`}
              onClick={() => onCategory(c.id)}
              data-cat={c.id}
            >
              <Icon size={13} aria-hidden="true" /> {c.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}

/* =========================================================================
   HERO SECTION
========================================================================= */
function Hero({ lead, secondary, bookmarks, onToggleBookmark, onOpen, onCompare }) {
  if (!lead) return null;
  return (
    <section className="wp-hero" aria-label="Top breaking story">
      <button className="wp-hero-main" onClick={() => onOpen(lead.id)}>
        <ArticleThumb article={lead} height={360} />
        <div className="wp-hero-overlay">
          <div className="wp-hero-tags">
            <span className="wp-hero-breaking"><Radio size={12} aria-hidden="true" /> Breaking</span>
            <SentimentBadge sentiment={lead.sentiment} />
          </div>
          <h1 className="wp-hero-title">{lead.title}</h1>
          <p className="wp-hero-summary">{lead.summary}</p>
          <div className="wp-hero-meta">
            <span>{lead.source}</span><span className="wp-dot-sep">•</span>
            <span>{lead.time}</span><span className="wp-dot-sep">•</span>
            <span>{lead.country}</span>
          </div>
        </div>
      </button>
      <div className="wp-hero-side">
        {secondary.map((a) => (
          <button key={a.id} className="wp-hero-side-card" onClick={() => onOpen(a.id)}>
            <ArticleThumb article={a} height={84} />
            <div className="wp-hero-side-body">
              <CategoryBadge category={a.category} compact />
              <p>{a.title}</p>
              <span className="wp-hero-side-meta">{a.source} • {a.time}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   CATEGORY ROW
========================================================================= */
function CategoryRow({ category, articles, bookmarks, onToggleBookmark, onOpen, onCompare, onSeeAll }) {
  const meta = catMeta(category);
  const Icon = meta.icon;
  if (articles.length === 0) return null;
  return (
    <section className="wp-cat-row" aria-label={meta.label}>
      <div className="wp-cat-row-head">
        <h2><Icon size={17} aria-hidden="true" /> {meta.label}</h2>
        <button className="wp-see-all" onClick={() => onSeeAll(category)}>
          See all <ChevronRight size={14} aria-hidden="true" />
        </button>
      </div>
      <div className="wp-cat-row-grid">
        {articles.slice(0, 3).map((a) => (
          <ArticleCard
            key={a.id}
            article={a}
            bookmarked={bookmarks.has(a.id)}
            onToggleBookmark={onToggleBookmark}
            onOpen={onOpen}
            onCompare={onCompare}
          />
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   FOR YOU SECTION
========================================================================= */
function ForYou({ interests, setInterests, articles, bookmarks, onToggleBookmark, onOpen, onCompare }) {
  const toggle = (id) => setInterests((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const filtered = interests.length ? articles.filter((a) => interests.includes(a.category)) : articles.slice(0, 4);
  return (
    <section className="wp-foryou" aria-label="For you">
      <div className="wp-cat-row-head">
        <h2><Sparkles size={17} aria-hidden="true" /> For you</h2>
        <span className="wp-demo-tag">DEMO PERSONALIZATION</span>
      </div>
      <p className="wp-foryou-hint">Pick a few interests to shape this feed.</p>
      <div className="wp-interest-chips">
        {CATEGORIES.map((c) => {
          const active = interests.includes(c.id);
          const Icon = c.icon;
          return (
            <button key={c.id} className={`wp-chip-toggle ${active ? "wp-chip-toggle-active" : ""}`} onClick={() => toggle(c.id)} aria-pressed={active}>
              <Icon size={12} aria-hidden="true" /> {c.label}
            </button>
          );
        })}
      </div>
      <div className="wp-cat-row-grid">
        {filtered.slice(0, 6).map((a) => (
          <ArticleCard key={a.id} article={a} bookmarked={bookmarks.has(a.id)} onToggleBookmark={onToggleBookmark} onOpen={onOpen} onCompare={onCompare} size="sm" />
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   LOADING SKELETON GRID
========================================================================= */
function SkeletonGrid({ count = 6 }) {
  return (
    <div className="wp-cat-row-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div className="wp-card wp-card-md" key={i}>
          <Skeleton height={160} />
          <div className="wp-card-body">
            <div className="wp-skel wp-skel-line" style={{ width: "40%", height: 14 }} />
            <div className="wp-skel wp-skel-line" style={{ width: "90%", height: 18, marginTop: 10 }} />
            <div className="wp-skel wp-skel-line" style={{ width: "70%", height: 18, marginTop: 6 }} />
            <div className="wp-skel wp-skel-line" style={{ width: "60%", height: 12, marginTop: 14 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   HOME VIEW
========================================================================= */
function HomeView({
  loading, articles, activeCategory, selectedCountry, setSelectedCountry,
  bookmarks, onToggleBookmark, onOpen, onCompare, onSeeAll, onSearch,
  interests, setInterests,
}) {
  const breaking = articles.filter((a) => a.breaking);
  const lead = breaking[0] || articles[0];
  const secondary = articles.filter((a) => a.id !== lead?.id).slice(0, 3);
  const byCat = (id) => articles.filter((a) => a.category === id);

  return (
    <>
      <BreakingTicker items={breaking.length ? breaking : articles.slice(0, 4)} onOpen={onOpen} />
      {loading ? (
        <div className="wp-container">
          <Skeleton height={360} />
          <div style={{ height: 24 }} />
          <SkeletonGrid count={6} />
        </div>
      ) : (
        <div className="wp-container">
          {!activeCategory && <Hero lead={lead} secondary={secondary} bookmarks={bookmarks} onToggleBookmark={onToggleBookmark} onOpen={onOpen} onCompare={onCompare} />}

          <section className="wp-map-section" aria-label="World news hotspots">
            <div className="wp-cat-row-head">
              <h2><Globe2 size={17} aria-hidden="true" /> World news hotspots</h2>
              <span className="wp-demo-tag">DEMO DATA</span>
            </div>
            <p className="wp-foryou-hint">Tap a marker to filter stories by country. Marker size reflects simulated story volume.</p>
            <div className="wp-map-layout">
              <WorldMap onSelectCountry={setSelectedCountry} selectedCountry={selectedCountry} />
              <TrendingPanel onSearch={onSearch} />
            </div>
            {selectedCountry && (
              <div className="wp-country-filter-banner">
                Showing stories tagged <strong>{selectedCountry}</strong>
                <button onClick={() => setSelectedCountry(null)}>Clear <X size={13} aria-hidden="true" /></button>
              </div>
            )}
          </section>

          <ForYou interests={interests} setInterests={setInterests} articles={articles} bookmarks={bookmarks} onToggleBookmark={onToggleBookmark} onOpen={onOpen} onCompare={onCompare} />

          {activeCategory ? (
            <CategoryRow category={activeCategory} articles={byCat(activeCategory)} bookmarks={bookmarks} onToggleBookmark={onToggleBookmark} onOpen={onOpen} onCompare={onCompare} onSeeAll={onSeeAll} />
          ) : (
            CATEGORIES.map((c) => (
              <CategoryRow key={c.id} category={c.id} articles={byCat(c.id)} bookmarks={bookmarks} onToggleBookmark={onToggleBookmark} onOpen={onOpen} onCompare={onCompare} onSeeAll={onSeeAll} />
            ))
          )}
        </div>
      )}
    </>
  );
}

/* =========================================================================
   SEARCH / RESULTS VIEW
========================================================================= */
function SearchView({ query, setQuery, articles, bookmarks, onToggleBookmark, onOpen, onCompare, onBack }) {
  const [category, setCategory] = useState("");
  const [country, setCountry] = useState("");
  const [language, setLanguage] = useState("");
  const [sentiment, setSentiment] = useState("");
  const [date, setDate] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const results = articles.filter((a) => {
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.country.toLowerCase().includes(q) ||
      a.source.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q);
    const matchCat = !category || a.category === category;
    const matchCountry = !country || a.country === country;
    const matchSent = !sentiment || a.sentiment === sentiment;
    return matchQ && matchCat && matchCountry && matchSent;
  });

  return (
    <div className="wp-container wp-search-view">
      <button className="wp-back-link" onClick={onBack}><ArrowLeft size={15} aria-hidden="true" /> Back to home</button>
      <h1 className="wp-page-title">Search results</h1>
      <form className="wp-search wp-search-lg" onSubmit={(e) => e.preventDefault()} role="search">
        <Search size={16} aria-hidden="true" />
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles, countries, topics, sources" aria-label="Search" />
      </form>

      <button className="wp-filter-toggle" onClick={() => setShowFilters((s) => !s)} aria-expanded={showFilters}>
        <Filter size={14} aria-hidden="true" /> Filters {showFilters ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />}
      </button>

      {showFilters && (
        <div className="wp-filters-bar">
          <label className="wp-filter-field">
            <span>Category</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All categories</option>
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </label>
          <label className="wp-filter-field">
            <span>Country / region</span>
            <select value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="">All countries</option>
              {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label className="wp-filter-field">
            <span>Language</span>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="">All languages</option>
              {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </label>
          <label className="wp-filter-field">
            <span>Date</span>
            <select value={date} onChange={(e) => setDate(e.target.value)}>
              <option value="">Any time</option>
              <option value="today">Today</option>
              <option value="week">This week</option>
              <option value="month">This month</option>
            </select>
          </label>
          <label className="wp-filter-field">
            <span>Sentiment</span>
            <select value={sentiment} onChange={(e) => setSentiment(e.target.value)}>
              <option value="">Any sentiment</option>
              <option value="positive">Positive</option>
              <option value="neutral">Neutral</option>
              <option value="negative">Negative</option>
            </select>
          </label>
        </div>
      )}

      <p className="wp-results-count">{results.length} result{results.length === 1 ? "" : "s"}</p>
      {results.length === 0 ? (
        <div className="wp-empty">
          <Search size={28} aria-hidden="true" />
          <h3>No matching demo articles</h3>
          <p>Try a different keyword or clear a filter.</p>
        </div>
      ) : (
        <div className="wp-cat-row-grid">
          {results.map((a) => (
            <ArticleCard key={a.id} article={a} bookmarked={bookmarks.has(a.id)} onToggleBookmark={onToggleBookmark} onOpen={onOpen} onCompare={onCompare} />
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   ARTICLE DETAIL VIEW
========================================================================= */
function ArticleDetailView({ article, related, bookmarks, onToggleBookmark, onOpen, onCompare, onBack }) {
  const [showSummary, setShowSummary] = useState(false);
  if (!article) return null;
  const meta = catMeta(article.category);
  return (
    <div className="wp-container wp-article-view">
      <button className="wp-back-link" onClick={onBack}><ArrowLeft size={15} aria-hidden="true" /> Back</button>
      <div className="wp-demo-banner">
        <Info size={14} aria-hidden="true" />
        This is simulated demo content generated for the WorldPulse AI preview. It does not describe a real news event.
      </div>
      <div className="wp-article-head">
        <div className="wp-card-meta-row">
          <CategoryBadge category={article.category} />
          <SentimentBadge sentiment={article.sentiment} />
          {article.breaking && <span className="wp-hero-breaking"><Radio size={12} aria-hidden="true" /> Breaking</span>}
        </div>
        <h1 className="wp-article-title">{article.title}</h1>
        <div className="wp-hero-meta">
          <span>{article.source}</span><span className="wp-dot-sep">•</span>
          <span><Clock size={12} aria-hidden="true" /> {article.time}</span><span className="wp-dot-sep">•</span>
          <span><MapPin size={12} aria-hidden="true" /> {article.country}</span><span className="wp-dot-sep">•</span>
          <span>{article.readTime} read</span>
        </div>
        <div className="wp-card-actions" style={{ marginTop: 14 }}>
          <button className="wp-chip-btn" onClick={() => setShowSummary((s) => !s)}><Sparkles size={13} aria-hidden="true" /> AI summary</button>
          <button className="wp-chip-btn" onClick={() => onCompare(article.id)}><Layers size={13} aria-hidden="true" /> Compare perspectives</button>
          <button className="wp-icon-btn wp-bookmark-btn" onClick={() => onToggleBookmark(article.id)} aria-pressed={bookmarks.has(article.id)} aria-label="Save article">
            {bookmarks.has(article.id) ? <BookmarkCheck size={16} aria-hidden="true" /> : <Bookmark size={16} aria-hidden="true" />}
          </button>
          <button className="wp-icon-btn" aria-label="Share article"><Share2 size={16} aria-hidden="true" /></button>
        </div>
        {showSummary && (
          <div className="wp-ai-summary" style={{ marginTop: 14 }}>
            <div className="wp-ai-summary-head"><Sparkles size={12} aria-hidden="true" /> AI summary <span className="wp-demo-tag">DEMO</span></div>
            <p>{article.summary} Sentiment reads {article.sentiment}; this recap is generated for preview purposes only and is intentionally neutral in tone.</p>
          </div>
        )}
      </div>

      <ArticleThumb article={article} height={320} />

      <div className="wp-article-body">
        {article.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>

      {related.length > 0 && (
        <section aria-label="Related articles">
          <div className="wp-cat-row-head"><h2>Related coverage</h2></div>
          <div className="wp-cat-row-grid">
            {related.slice(0, 3).map((a) => (
              <ArticleCard key={a.id} article={a} bookmarked={bookmarks.has(a.id)} onToggleBookmark={onToggleBookmark} onOpen={onOpen} onCompare={onCompare} size="sm" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/* =========================================================================
   ASK WORLDPULSE AI — CHAT PANEL
========================================================================= */
const QUICK_PROMPTS = [
  "What happened in Europe today?",
  "Summarize today's technology news",
  "Show positive climate news",
  "What's trending right now?",
];

function generateChatReply(input) {
  const q = input.toLowerCase();
  let pool = ARTICLES;
  let scope = "across all demo articles";

  const catHit = CATEGORIES.find((c) => q.includes(c.label.toLowerCase()) || q.includes(c.id));
  const countryHit = COUNTRIES.find((c) => q.includes(c.toLowerCase()));
  const regionMap = { europe: ["Germany", "United Kingdom", "France", "Switzerland"], asia: ["Japan", "South Korea", "India", "Singapore", "Philippines"], africa: ["Kenya", "Egypt"] };
  const regionHit = Object.keys(regionMap).find((r) => q.includes(r));

  if (catHit) {
    pool = ARTICLES.filter((a) => a.category === catHit.id);
    scope = `in ${catHit.label}`;
  } else if (countryHit) {
    pool = ARTICLES.filter((a) => a.country === countryHit);
    scope = `in ${countryHit}`;
  } else if (regionHit) {
    const list = regionMap[regionHit];
    pool = ARTICLES.filter((a) => list.includes(a.country));
    scope = `across ${regionHit[0].toUpperCase() + regionHit.slice(1)}`;
  } else if (q.includes("positive")) {
    pool = ARTICLES.filter((a) => a.sentiment === "positive");
    scope = "with positive sentiment";
  } else if (q.includes("trend")) {
    pool = ARTICLES.filter((a) => a.trending);
    scope = "currently trending";
  }

  const picks = pool.slice(0, 3);
  if (picks.length === 0) {
    return { text: `I couldn't find demo articles matching that. Try asking about a category like technology or climate, or a region like Europe or Asia.`, picks: [] };
  }
  const lines = picks.map((a) => `• ${a.title} — ${a.source}, ${a.country} (${a.sentiment})`).join("\n");
  return {
    text: `Here's a neutral recap ${scope}, based on ${picks.length} simulated demo article${picks.length > 1 ? "s" : ""}:\n\n${lines}\n\nThis is demo content — in production this would draw on live, licensed sources.`,
    picks,
  };
}

function ChatPanel({ open, onClose, onOpenArticle }) {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hi, I'm WorldPulse AI. Ask me about a region, category, or today's stories. All answers here draw on simulated demo articles.", time: nowStamp() },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, open]);

  const send = (text) => {
    const t = (text ?? input).trim();
    if (!t) return;
    const userMsg = { role: "user", text: t, time: nowStamp() };
    const { text: replyText, picks } = generateChatReply(t);
    const aiMsg = { role: "ai", text: replyText, time: nowStamp(), picks };
    setMessages((m) => [...m, userMsg, aiMsg]);
    setInput("");
  };

  return (
    <div className={`wp-chat-panel ${open ? "wp-chat-panel-open" : ""}`} role="dialog" aria-modal="true" aria-hidden={!open} aria-label="Ask WorldPulse AI">
      <div className="wp-chat-head">
        <div>
          <h3><Sparkles size={16} aria-hidden="true" /> Ask WorldPulse AI</h3>
          <span className="wp-demo-tag">DEMO ANSWERS</span>
        </div>
        <button className="wp-icon-btn" onClick={onClose} aria-label="Close chat"><X size={18} aria-hidden="true" /></button>
      </div>
      <div className="wp-chat-list" ref={listRef}>
        {messages.map((m, i) => (
          <div key={i} className={`wp-chat-msg wp-chat-msg-${m.role}`}>
            <div className="wp-chat-bubble">
              {m.text.split("\n").map((line, j) => <p key={j}>{line || "\u00A0"}</p>)}
              {m.picks && m.picks.length > 0 && (
                <div className="wp-chat-picks">
                  {m.picks.map((a) => (
                    <button key={a.id} onClick={() => onOpenArticle(a.id)}>{a.title}</button>
                  ))}
                </div>
              )}
            </div>
            <span className="wp-chat-time">{m.time}</span>
          </div>
        ))}
      </div>
      <div className="wp-chat-quick">
        {QUICK_PROMPTS.map((p) => (
          <button key={p} onClick={() => send(p)}>{p}</button>
        ))}
      </div>
      <form className="wp-chat-input" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about a region, topic, or story..." aria-label="Message WorldPulse AI" />
        <button type="submit" aria-label="Send message"><Send size={16} aria-hidden="true" /></button>
      </form>
    </div>
  );
}

/* =========================================================================
   FOOTER
========================================================================= */
function Footer() {
  return (
    <footer className="wp-footer">
      <div className="wp-container wp-footer-inner">
        <div className="wp-footer-brand">
          <span className="wp-logo-pulse" aria-hidden="true">
            <svg viewBox="0 0 40 20" width="22" height="12"><polyline points="0,10 9,10 12,2 16,18 20,6 23,10 40,10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          WorldPulse AI
        </div>
        <p className="wp-footer-disclaimer">
          <Info size={13} aria-hidden="true" /> All articles, sources, and figures on this site are simulated demo content for preview purposes only.
          No real news claims are made. Built with mock data; structured to plug into a licensed news API in production.
        </p>
        <div className="wp-footer-cats">
          {CATEGORIES.map((c) => <span key={c.id}>{c.label}</span>)}
        </div>
      </div>
    </footer>
  );
}

/* =========================================================================
   ROOT APP
========================================================================= */
export default function WorldPulseAI() {
  const [theme, setTheme] = useState("dark");
  const [view, setView] = useState("home"); // home | search | article
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedArticleId, setSelectedArticleId] = useState(null);
  const [bookmarks, setBookmarks] = useState(new Set());
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [compareArticleId, setCompareArticleId] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [interests, setInterests] = useState([]);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const toggleBookmark = (id) =>
    setBookmarks((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const baseArticles = useMemo(() => {
    let list = ARTICLES;
    if (selectedCountry) list = list.filter((a) => a.country === selectedCountry);
    if (bookmarksOnly) list = list.filter((a) => bookmarks.has(a.id));
    return list;
  }, [selectedCountry, bookmarksOnly, bookmarks]);

  const openArticle = (id) => {
    setSelectedArticleId(id);
    setView("article");
    setChatOpen(false);
    window.scrollTo?.({ top: 0, behavior: "smooth" });
  };
  const goHome = () => {
    setView("home");
    setBookmarksOnly(false);
  };
  const goSearch = (presetQuery) => {
    if (presetQuery !== undefined) setQuery(presetQuery);
    setView("search");
  };
  const goSeeAll = (category) => {
    setActiveCategory(category);
    setQuery("");
    setView("search");
  };
  const openBookmarks = () => {
    setBookmarksOnly(true);
    setView("search");
    setQuery("");
    setActiveCategory(null);
  };

  const currentArticle = ARTICLES.find((a) => a.id === selectedArticleId);
  const relatedArticles = currentArticle ? ARTICLES.filter((a) => a.category === currentArticle.category && a.id !== currentArticle.id) : [];
  const compareArticle = ARTICLES.find((a) => a.id === compareArticleId);

  return (
    <div className={`wp-root wp-theme-${theme}`}>
      <style>{CSS}</style>

      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        query={query}
        setQuery={setQuery}
        onSearchSubmit={() => goSearch()}
        activeCategory={activeCategory}
        onCategory={(c) => { setActiveCategory(c); setBookmarksOnly(false); setView("home"); }}
        onOpenChat={() => setChatOpen(true)}
        onOpenBookmarks={openBookmarks}
        bookmarkCount={bookmarks.size}
        onLogoClick={goHome}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
      />

      <main className="wp-main">
        {view === "home" && (
          <HomeView
            loading={loading}
            articles={baseArticles}
            activeCategory={activeCategory}
            selectedCountry={selectedCountry}
            setSelectedCountry={setSelectedCountry}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            onOpen={openArticle}
            onCompare={setCompareArticleId}
            onSeeAll={goSeeAll}
            onSearch={goSearch}
            interests={interests}
            setInterests={setInterests}
          />
        )}

        {view === "search" && (
          <SearchView
            query={query}
            setQuery={setQuery}
            articles={bookmarksOnly ? ARTICLES.filter((a) => bookmarks.has(a.id)) : activeCategory ? ARTICLES.filter((a) => a.category === activeCategory) : ARTICLES}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            onOpen={openArticle}
            onCompare={setCompareArticleId}
            onBack={goHome}
          />
        )}

        {view === "article" && (
          <ArticleDetailView
            article={currentArticle}
            related={relatedArticles}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            onOpen={openArticle}
            onCompare={setCompareArticleId}
            onBack={() => setView(activeCategory || bookmarksOnly ? "search" : "home")}
          />
        )}
      </main>

      <Footer />

      <button className="wp-fab" onClick={() => setChatOpen(true)} aria-label="Open Ask WorldPulse AI chat">
        <MessageCircle size={22} aria-hidden="true" />
      </button>

      <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} onOpenArticle={openArticle} />
      {chatOpen && <div className="wp-overlay-backdrop wp-chat-backdrop" onClick={() => setChatOpen(false)} />}

      <ComparePanel article={compareArticle} onClose={() => setCompareArticleId(null)} />
    </div>
  );
}

/* =========================================================================
   GLOBAL CSS
========================================================================= */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

.wp-root {
  --ink:#05070B; --navy:#0E1420; --navy2:#161D2E; --navy3:#1E2740;
  --paper:#F3F1EA; --card-lt:#FFFFFF; --card-lt2:#ECEAE2;
  --signal-blue:#2E6FF2; --signal-red:#E9364B; --signal-green:#22C55E; --signal-amber:#F5A623;
  --text-hi:#F5F7FA; --text-lo:#94A3B8; --text-hi-lt:#12141A; --text-lo-lt:#5B5F6B;
  --border-dark: rgba(255,255,255,0.08); --border-light: rgba(0,0,0,0.09);
  --font-display: 'Fraunces', Georgia, serif;
  --font-body: 'Inter', -apple-system, sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
  font-family: var(--font-body);
  min-height: 100vh;
  position: relative;
  transition: background .25s ease, color .25s ease;
}
.wp-theme-dark { background: var(--ink); color: var(--text-hi); }
.wp-theme-light { background: var(--paper); color: var(--text-hi-lt); }
.wp-root * { box-sizing: border-box; }
.wp-root button { font-family: inherit; cursor: pointer; }
.wp-root ::selection { background: var(--signal-blue); color: #fff; }
.wp-root :focus-visible { outline: 2px solid var(--signal-blue); outline-offset: 2px; }

.wp-container { max-width: 1240px; margin: 0 auto; padding: 0 20px; }
.wp-main { min-height: 60vh; padding-bottom: 40px; }

@keyframes wp-pulse { 0%{ transform:scale(1); opacity:1;} 70%{ transform:scale(2.4); opacity:0;} 100%{ opacity:0;} }
@keyframes wp-shimmer { 0%{ background-position: -400px 0;} 100%{ background-position: 400px 0;} }
@keyframes wp-marquee { 0%{ transform: translateX(0);} 100%{ transform: translateX(-50%);} }
@keyframes wp-fadeup { from{ opacity:0; transform: translateY(10px);} to{ opacity:1; transform:translateY(0);} }
@keyframes wp-blink { 0%,100%{opacity:1} 50%{opacity:.3} }

/* ---------- Header ---------- */
.wp-header { position: sticky; top: 0; z-index: 40; backdrop-filter: blur(10px); }
.wp-theme-dark .wp-header { background: rgba(5,7,11,0.86); border-bottom: 1px solid var(--border-dark); }
.wp-theme-light .wp-header { background: rgba(243,241,234,0.9); border-bottom: 1px solid var(--border-light); }
.wp-header-top { max-width: 1240px; margin: 0 auto; display: flex; align-items: center; gap: 16px; padding: 12px 20px; }
.wp-header-left { display: flex; align-items: center; gap: 8px; }
.wp-logo { display: flex; align-items: center; gap: 8px; background: none; border: none; padding: 4px; color: inherit; }
.wp-logo-pulse { color: var(--signal-red); display: inline-flex; }
.wp-logo-text { font-family: var(--font-display); font-weight: 600; font-size: 20px; letter-spacing: -0.01em; }
.wp-logo-ai { color: var(--signal-blue); }
.wp-search { flex: 1; max-width: 480px; display: flex; align-items: center; gap: 8px; padding: 9px 14px; border-radius: 10px; }
.wp-theme-dark .wp-search { background: var(--navy); border: 1px solid var(--border-dark); color: var(--text-lo); }
.wp-theme-light .wp-search { background: var(--card-lt); border: 1px solid var(--border-light); color: var(--text-lo-lt); }
.wp-search input { flex: 1; background: none; border: none; outline: none; color: inherit; font-size: 14px; }
.wp-theme-dark .wp-search input { color: var(--text-hi); }
.wp-theme-light .wp-search input { color: var(--text-hi-lt); }
.wp-search input::placeholder { color: var(--text-lo); opacity: .8; }
.wp-header-right { display: flex; align-items: center; gap: 8px; margin-left: auto; }
.wp-icon-btn { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 9px; border: 1px solid transparent; background: none; color: inherit; }
.wp-theme-dark .wp-icon-btn:hover { background: var(--navy2); }
.wp-theme-light .wp-icon-btn:hover { background: var(--card-lt2); }
.wp-badge-count { position: absolute; top: -2px; right: -2px; background: var(--signal-red); color: #fff; font-size: 10px; font-weight: 700; border-radius: 20px; min-width: 16px; height: 16px; display: flex; align-items: center; justify-content: center; padding: 0 3px; }
.wp-live-indicator { display: none; align-items: center; gap: 6px; font-family: var(--font-mono); font-size: 11px; letter-spacing: .04em; color: var(--text-lo); }
.wp-live-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--signal-red); animation: wp-blink 1.6s infinite; }
.wp-chat-btn { display: flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 9px; border: none; background: var(--signal-blue); color: #fff; font-weight: 600; font-size: 13px; }
.wp-chat-btn:hover { filter: brightness(1.1); }
.wp-only-mobile { display: inline-flex; }
.wp-only-desktop { display: none; }

.wp-cat-nav { display: none; gap: 6px; overflow-x: auto; padding: 0 20px 10px; scrollbar-width: none; }
.wp-cat-nav::-webkit-scrollbar { display: none; }
.wp-cat-nav-open { display: flex; flex-wrap: wrap; }
.wp-cat-pill { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; padding: 7px 13px; border-radius: 999px; border: 1px solid var(--border-dark); background: none; color: var(--text-lo); font-size: 12.5px; font-weight: 500; flex-shrink: 0; transition: all .15s ease; }
.wp-theme-light .wp-cat-pill { border-color: var(--border-light); color: var(--text-lo-lt); }
.wp-cat-pill:hover { border-color: var(--signal-blue); color: var(--text-hi); }
.wp-theme-light .wp-cat-pill:hover { color: var(--text-hi-lt); }
.wp-cat-pill-active { background: var(--signal-blue); border-color: var(--signal-blue); color: #fff !important; }

/* ---------- Ticker ---------- */
.wp-ticker { display: flex; align-items: center; gap: 10px; padding: 8px 0; overflow: hidden; }
.wp-theme-dark .wp-ticker { background: linear-gradient(90deg, #23060c, #170308); border-bottom: 1px solid var(--border-dark); }
.wp-theme-light .wp-ticker { background: #FBE4E7; border-bottom: 1px solid var(--border-light); }
.wp-ticker-tag { flex-shrink: 0; display: flex; align-items: center; gap: 5px; background: var(--signal-red); color: #fff; font-size: 11px; font-weight: 700; letter-spacing: .04em; padding: 5px 12px; border-radius: 4px; margin-left: 20px; }
.wp-ticker-track { overflow: hidden; flex: 1; }
.wp-ticker-inner { display: flex; width: max-content; animation: wp-marquee 38s linear infinite; }
.wp-ticker-item { background: none; border: none; color: var(--signal-red); font-weight: 600; font-size: 13px; white-space: nowrap; padding: 0 10px; }
.wp-theme-light .wp-ticker-item { color: #A32D2D; }
.wp-ticker-sep { margin-left: 10px; color: var(--text-lo); font-weight: 400; }

/* ---------- Hero ---------- */
.wp-hero { display: grid; grid-template-columns: 1.7fr 1fr; gap: 18px; margin: 22px 0; animation: wp-fadeup .5s ease; }
.wp-hero-main { position: relative; text-align: left; border: none; padding: 0; border-radius: 16px; overflow: hidden; background: none; color: inherit; }
.wp-hero-overlay { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; padding: 22px; background: linear-gradient(0deg, rgba(0,0,0,.82) 10%, rgba(0,0,0,.15) 70%, transparent); }
.wp-hero-tags { display: flex; gap: 8px; margin-bottom: 10px; }
.wp-hero-breaking { display: inline-flex; align-items: center; gap: 5px; background: var(--signal-red); color: #fff; font-size: 11px; font-weight: 700; padding: 4px 9px; border-radius: 4px; letter-spacing: .03em; }
.wp-hero-title { font-family: var(--font-display); font-size: clamp(22px, 3vw, 34px); line-height: 1.15; font-weight: 700; color: #fff; margin: 0 0 8px; max-width: 90%; }
.wp-hero-summary { color: #D7DBE3; font-size: 14px; max-width: 85%; margin: 0 0 10px; }
.wp-hero-meta { display: flex; align-items: center; gap: 8px; font-size: 12px; color: #B9BFCB; font-family: var(--font-mono); }
.wp-hero-side { display: flex; flex-direction: column; gap: 12px; }
.wp-hero-side-card { display: flex; gap: 12px; text-align: left; background: none; border: none; padding: 0; color: inherit; border-radius: 12px; overflow: hidden; }
.wp-hero-side-card .wp-thumb { width: 110px; border-radius: 10px; flex-shrink: 0; }
.wp-hero-side-body { display: flex; flex-direction: column; gap: 6px; padding: 2px 0; }
.wp-hero-side-body p { font-size: 13.5px; font-weight: 600; line-height: 1.3; margin: 0; }
.wp-hero-side-meta { font-size: 11px; color: var(--text-lo); font-family: var(--font-mono); }

/* ---------- Thumb / Skeleton ---------- */
.wp-thumb { position: relative; width: 100%; border-radius: 12px 12px 0 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: rgba(255,255,255,.85); overflow: hidden; }
.wp-thumb-demo { font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .12em; color: rgba(255,255,255,.65); }
.wp-live-chip { position: absolute; top: 10px; left: 10px; background: rgba(233,54,75,.92); color: #fff; font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 4px; letter-spacing: .04em; }
.wp-skel { border-radius: 12px; background: linear-gradient(90deg, var(--navy) 0%, var(--navy2) 40%, var(--navy) 80%); background-size: 800px 100%; animation: wp-shimmer 1.6s infinite linear; }
.wp-theme-light .wp-skel { background: linear-gradient(90deg, #E7E4D9 0%, #F2F0E8 40%, #E7E4D9 80%); background-size: 800px 100%; }
.wp-skel-line { border-radius: 6px; }

/* ---------- Cards ---------- */
.wp-cat-row { margin: 34px 0; }
.wp-cat-row-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; gap: 10px; flex-wrap: wrap; }
.wp-cat-row-head h2 { display: flex; align-items: center; gap: 8px; font-family: var(--font-display); font-size: 20px; font-weight: 600; margin: 0; }
.wp-see-all { display: flex; align-items: center; gap: 4px; background: none; border: none; color: var(--signal-blue); font-size: 13px; font-weight: 600; }
.wp-cat-row-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }

.wp-card { border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease; animation: wp-fadeup .4s ease; }
.wp-theme-dark .wp-card { background: var(--navy); border: 1px solid var(--border-dark); }
.wp-theme-light .wp-card { background: var(--card-lt); border: 1px solid var(--border-light); }
.wp-card:hover { transform: translateY(-3px); border-color: var(--signal-blue); }
.wp-theme-dark .wp-card:hover { box-shadow: 0 10px 30px rgba(46,111,242,.15); }
.wp-card-media { display: block; width: 100%; border: none; padding: 0; background: none; }
.wp-card-body { padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
.wp-card-meta-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.wp-card-title { text-align: left; background: none; border: none; padding: 0; color: inherit; font-family: var(--font-display); font-weight: 600; font-size: 16px; line-height: 1.3; }
.wp-card-title:hover { color: var(--signal-blue); }
.wp-card-sm .wp-card-title { font-size: 13.5px; }
.wp-card-summary { font-size: 13px; color: var(--text-lo); line-height: 1.5; margin: 0; }
.wp-theme-light .wp-card-summary { color: var(--text-lo-lt); }
.wp-card-footer { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 11.5px; color: var(--text-lo); font-family: var(--font-mono); }
.wp-theme-light .wp-card-footer { color: var(--text-lo-lt); }
.wp-card-footer span { display: inline-flex; align-items: center; gap: 3px; }
.wp-dot-sep { opacity: .5; }
.wp-card-actions { display: flex; align-items: center; gap: 6px; margin-top: 4px; flex-wrap: wrap; }
.wp-chip-btn { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 600; padding: 6px 10px; border-radius: 7px; border: 1px solid var(--border-dark); background: none; color: var(--text-lo); }
.wp-theme-light .wp-chip-btn { border-color: var(--border-light); color: var(--text-lo-lt); }
.wp-chip-btn:hover { border-color: var(--signal-blue); color: var(--signal-blue); }
.wp-bookmark-btn { margin-left: auto; width: 30px; height: 30px; }
.wp-bookmark-btn[aria-pressed="true"] { color: var(--signal-amber); }

.wp-ai-summary { border-radius: 8px; padding: 10px 12px; margin-top: 4px; }
.wp-theme-dark .wp-ai-summary { background: rgba(46,111,242,.09); border: 1px solid rgba(46,111,242,.25); }
.wp-theme-light .wp-ai-summary { background: rgba(46,111,242,.06); border: 1px solid rgba(46,111,242,.2); }
.wp-ai-summary-head { display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700; color: var(--signal-blue); margin-bottom: 4px; text-transform: uppercase; letter-spacing: .03em; }
.wp-ai-summary p { margin: 0; font-size: 12.5px; line-height: 1.5; color: var(--text-lo); }
.wp-theme-light .wp-ai-summary p { color: var(--text-lo-lt); }

.wp-demo-tag { font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .08em; color: var(--signal-amber); border: 1px solid rgba(245,166,35,.4); padding: 2px 6px; border-radius: 4px; }

/* ---------- Badges ---------- */
.wp-badge { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 600; color: var(--text-lo); }
.wp-theme-light .wp-badge { color: var(--text-lo-lt); }
.wp-badge-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--dot); flex-shrink: 0; }
.wp-cat-badge { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 700; padding: 4px 9px; border-radius: 6px; letter-spacing: .01em; }
.wp-theme-dark .wp-cat-badge { background: var(--navy2); color: var(--text-lo); }
.wp-theme-light .wp-cat-badge { background: var(--card-lt2); color: var(--text-lo-lt); }
.wp-cat-badge[data-cat="breaking"] { color: var(--signal-red); }
.wp-cat-badge[data-cat="technology"], .wp-cat-badge[data-cat="science"] { color: var(--signal-blue); }
.wp-cat-badge[data-cat="climate"] { color: var(--signal-green); }

/* ---------- Map ---------- */
.wp-map-section { margin: 40px 0; }
.wp-foryou-hint { font-size: 13px; color: var(--text-lo); margin: 0 0 16px; }
.wp-theme-light .wp-foryou-hint { color: var(--text-lo-lt); }
.wp-map-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 18px; align-items: stretch; }
.wp-map-wrap { position: relative; border-radius: 14px; padding: 18px; aspect-ratio: 46 / 22; }
.wp-theme-dark .wp-map-wrap { background: var(--navy); border: 1px solid var(--border-dark); }
.wp-theme-light .wp-map-wrap { background: var(--card-lt); border: 1px solid var(--border-light); }
.wp-map-grid { position: absolute; inset: 18px; display: grid; gap: 2px; }
.wp-map-dot { width: 100%; aspect-ratio: 1; border-radius: 50%; background: var(--border-dark); }
.wp-theme-light .wp-map-dot { background: var(--border-light); }
.wp-map-dot-land { background: var(--signal-blue); opacity: .28; }
.wp-map-markers { position: absolute; inset: 18px; }
.wp-hotspot { position: absolute; width: var(--hsize); height: var(--hsize); transform: translate(-50%, -50%); background: none; border: none; padding: 0; }
.wp-hotspot-ring { position: absolute; inset: 0; border-radius: 50%; background: var(--hs); opacity: .5; animation: wp-pulse 2.2s infinite; }
.wp-hotspot-core { position: absolute; inset: 0; border-radius: 50%; background: var(--hs); box-shadow: 0 0 0 2px rgba(0,0,0,.2); }
.wp-hotspot-active .wp-hotspot-core { box-shadow: 0 0 0 3px #fff; }
.wp-hotspot-tip { position: absolute; bottom: 130%; left: 50%; transform: translateX(-50%); background: var(--ink); border: 1px solid var(--border-dark); color: var(--text-hi); padding: 6px 10px; border-radius: 8px; font-size: 11px; white-space: nowrap; display: flex; flex-direction: column; gap: 2px; z-index: 5; }
.wp-hotspot-tip strong { font-size: 12px; }
.wp-country-filter-banner { display: flex; align-items: center; gap: 10px; margin-top: 14px; font-size: 13px; padding: 10px 14px; border-radius: 8px; }
.wp-theme-dark .wp-country-filter-banner { background: var(--navy2); }
.wp-theme-light .wp-country-filter-banner { background: var(--card-lt2); }
.wp-country-filter-banner button { display: inline-flex; align-items: center; gap: 4px; margin-left: auto; background: none; border: 1px solid var(--border-dark); border-radius: 6px; padding: 4px 9px; color: inherit; font-size: 12px; }

.wp-panel { border-radius: 14px; padding: 18px; display: flex; flex-direction: column; }
.wp-theme-dark .wp-panel { background: var(--navy); border: 1px solid var(--border-dark); }
.wp-theme-light .wp-panel { background: var(--card-lt); border: 1px solid var(--border-light); }
.wp-panel-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
.wp-panel-head h3 { display: flex; align-items: center; gap: 7px; font-size: 15px; margin: 0; font-family: var(--font-display); }
.wp-trend-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.wp-trend-item { display: grid; grid-template-columns: 22px 1fr 60px 28px; align-items: center; gap: 8px; width: 100%; background: none; border: none; padding: 7px 4px; border-radius: 6px; color: inherit; text-align: left; }
.wp-trend-item:hover { background: var(--border-dark); }
.wp-trend-rank { font-family: var(--font-mono); font-size: 11px; color: var(--text-lo); }
.wp-trend-name { font-size: 12.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wp-trend-bar-track { height: 4px; border-radius: 2px; background: var(--border-dark); overflow: hidden; }
.wp-trend-bar { display: block; height: 100%; background: var(--signal-blue); border-radius: 2px; }
.wp-trend-count { font-family: var(--font-mono); font-size: 11px; color: var(--text-lo); text-align: right; }

/* ---------- For You ---------- */
.wp-foryou { margin: 40px 0; }
.wp-interest-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.wp-chip-toggle { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; padding: 7px 12px; border-radius: 999px; border: 1px solid var(--border-dark); background: none; color: var(--text-lo); }
.wp-theme-light .wp-chip-toggle { border-color: var(--border-light); color: var(--text-lo-lt); }
.wp-chip-toggle-active { background: var(--signal-blue); border-color: var(--signal-blue); color: #fff; }

/* ---------- Search view ---------- */
.wp-search-view { padding-top: 24px; }
.wp-back-link { display: inline-flex; align-items: center; gap: 6px; background: none; border: none; color: var(--text-lo); font-size: 13px; margin-bottom: 14px; }
.wp-theme-light .wp-back-link { color: var(--text-lo-lt); }
.wp-back-link:hover { color: var(--signal-blue); }
.wp-page-title { font-family: var(--font-display); font-size: 30px; margin: 0 0 16px; }
.wp-search-lg { max-width: 100%; margin-bottom: 14px; padding: 12px 16px; }
.wp-filter-toggle { display: inline-flex; align-items: center; gap: 6px; background: none; border: 1px solid var(--border-dark); border-radius: 8px; padding: 8px 12px; color: inherit; font-size: 13px; font-weight: 600; margin-bottom: 14px; }
.wp-theme-light .wp-filter-toggle { border-color: var(--border-light); }
.wp-filters-bar { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin-bottom: 20px; padding: 14px; border-radius: 10px; }
.wp-theme-dark .wp-filters-bar { background: var(--navy); }
.wp-theme-light .wp-filters-bar { background: var(--card-lt); }
.wp-filter-field { display: flex; flex-direction: column; gap: 5px; font-size: 11px; color: var(--text-lo); }
.wp-theme-light .wp-filter-field { color: var(--text-lo-lt); }
.wp-filter-field select { padding: 7px 8px; border-radius: 6px; border: 1px solid var(--border-dark); background: var(--ink); color: var(--text-hi); font-size: 12.5px; }
.wp-theme-light .wp-filter-field select { border-color: var(--border-light); background: #fff; color: var(--text-hi-lt); }
.wp-results-count { font-size: 13px; color: var(--text-lo); margin-bottom: 16px; }
.wp-theme-light .wp-results-count { color: var(--text-lo-lt); }
.wp-empty { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 60px 20px; color: var(--text-lo); text-align: center; }
.wp-empty h3 { font-family: var(--font-display); font-size: 18px; margin: 6px 0 0; color: inherit; }

/* ---------- Article detail ---------- */
.wp-article-view { padding-top: 24px; max-width: 820px; }
.wp-demo-banner { display: flex; align-items: center; gap: 8px; font-size: 12.5px; padding: 10px 14px; border-radius: 8px; margin-bottom: 18px; }
.wp-theme-dark .wp-demo-banner { background: rgba(245,166,35,.09); border: 1px solid rgba(245,166,35,.3); color: #F5C77A; }
.wp-theme-light .wp-demo-banner { background: rgba(245,166,35,.12); border: 1px solid rgba(245,166,35,.35); color: #7A4E0B; }
.wp-article-head { margin-bottom: 20px; }
.wp-article-title { font-family: var(--font-display); font-size: clamp(24px, 4vw, 38px); line-height: 1.15; margin: 10px 0 12px; }
.wp-article-body { font-size: 16px; line-height: 1.75; color: var(--text-hi); margin: 24px 0 40px; }
.wp-theme-light .wp-article-body { color: var(--text-hi-lt); }
.wp-article-body p { margin: 0 0 18px; }
.wp-demo-note { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--text-lo); margin: 8px 0 16px; }

/* ---------- Compare modal ---------- */
.wp-overlay { position: fixed; inset: 0; z-index: 70; display: flex; align-items: center; justify-content: center; padding: 20px; }
.wp-overlay-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,.6); }
.wp-modal { position: relative; z-index: 2; width: 100%; max-width: 760px; max-height: 85vh; overflow-y: auto; border-radius: 16px; padding: 24px; animation: wp-fadeup .25s ease; }
.wp-theme-dark .wp-modal { background: var(--navy); border: 1px solid var(--border-dark); }
.wp-theme-light .wp-modal { background: var(--card-lt); border: 1px solid var(--border-light); }
.wp-modal-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 6px; }
.wp-modal-head h3 { font-family: var(--font-display); font-size: 20px; margin: 0 0 4px; }
.wp-modal-sub { font-size: 13px; color: var(--text-lo); margin: 0; }
.wp-persp-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 16px; }
.wp-persp-card { border-radius: 10px; padding: 14px; }
.wp-theme-dark .wp-persp-card { background: var(--navy2); border: 1px solid var(--border-dark); }
.wp-theme-light .wp-persp-card { background: var(--card-lt2); border: 1px solid var(--border-light); }
.wp-persp-outlet { font-weight: 700; font-size: 13px; margin-bottom: 4px; }
.wp-persp-angle { font-size: 11px; color: var(--signal-blue); font-weight: 600; margin-bottom: 8px; text-transform: uppercase; letter-spacing: .03em; }
.wp-persp-stance { font-size: 12.5px; line-height: 1.5; color: var(--text-lo); margin: 0 0 10px; }
.wp-theme-light .wp-persp-stance { color: var(--text-lo-lt); }
.wp-persp-lean { font-family: var(--font-mono); font-size: 10.5px; color: var(--text-lo); text-transform: capitalize; }

/* ---------- Chat panel ---------- */
.wp-chat-panel { position: fixed; top: 0; right: 0; bottom: 0; width: min(400px, 100vw); z-index: 80; display: flex; flex-direction: column; transform: translateX(100%); transition: transform .28s ease; }
.wp-theme-dark .wp-chat-panel { background: var(--navy); border-left: 1px solid var(--border-dark); }
.wp-theme-light .wp-chat-panel { background: var(--card-lt); border-left: 1px solid var(--border-light); }
.wp-chat-panel-open { transform: translateX(0); }
.wp-chat-backdrop { z-index: 79; }
.wp-chat-head { display: flex; align-items: center; justify-content: space-between; padding: 16px 18px; border-bottom: 1px solid var(--border-dark); }
.wp-theme-light .wp-chat-head { border-color: var(--border-light); }
.wp-chat-head h3 { display: flex; align-items: center; gap: 7px; font-family: var(--font-display); font-size: 17px; margin: 0 0 4px; }
.wp-chat-list { flex: 1; overflow-y: auto; padding: 16px 18px; display: flex; flex-direction: column; gap: 14px; }
.wp-chat-msg { display: flex; flex-direction: column; max-width: 88%; }
.wp-chat-msg-user { align-self: flex-end; align-items: flex-end; }
.wp-chat-msg-ai { align-self: flex-start; align-items: flex-start; }
.wp-chat-bubble { border-radius: 12px; padding: 10px 13px; font-size: 13.5px; line-height: 1.5; }
.wp-chat-bubble p { margin: 0 0 4px; }
.wp-chat-bubble p:last-child { margin-bottom: 0; }
.wp-chat-msg-user .wp-chat-bubble { background: var(--signal-blue); color: #fff; border-radius: 12px 12px 2px 12px; }
.wp-chat-msg-ai .wp-chat-bubble { border-radius: 12px 12px 12px 2px; }
.wp-theme-dark .wp-chat-msg-ai .wp-chat-bubble { background: var(--navy2); }
.wp-theme-light .wp-chat-msg-ai .wp-chat-bubble { background: var(--card-lt2); }
.wp-chat-time { font-size: 10px; color: var(--text-lo); margin-top: 4px; font-family: var(--font-mono); }
.wp-chat-picks { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }
.wp-chat-picks button { text-align: left; background: none; border: 1px solid var(--border-dark); border-radius: 7px; padding: 6px 9px; font-size: 12px; color: var(--signal-blue); }
.wp-chat-quick { display: flex; flex-wrap: wrap; gap: 6px; padding: 0 18px 12px; }
.wp-chat-quick button { font-size: 11.5px; border-radius: 999px; border: 1px solid var(--border-dark); background: none; color: var(--text-lo); padding: 6px 11px; }
.wp-theme-light .wp-chat-quick button { border-color: var(--border-light); color: var(--text-lo-lt); }
.wp-chat-input { display: flex; gap: 8px; padding: 14px 18px; border-top: 1px solid var(--border-dark); }
.wp-theme-light .wp-chat-input { border-color: var(--border-light); }
.wp-chat-input input { flex: 1; padding: 10px 12px; border-radius: 9px; border: 1px solid var(--border-dark); background: var(--ink); color: var(--text-hi); font-size: 13.5px; }
.wp-theme-light .wp-chat-input input { border-color: var(--border-light); background: #fff; color: var(--text-hi-lt); }
.wp-chat-input button { width: 40px; height: 40px; border-radius: 9px; border: none; background: var(--signal-blue); color: #fff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }

/* ---------- FAB ---------- */
.wp-fab { position: fixed; bottom: 22px; right: 22px; width: 54px; height: 54px; border-radius: 50%; background: var(--signal-red); color: #fff; border: none; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 24px rgba(233,54,75,.4); z-index: 60; transition: transform .15s ease; }
.wp-fab:hover { transform: scale(1.06); }

/* ---------- Footer ---------- */
.wp-footer { border-top: 1px solid var(--border-dark); margin-top: 40px; padding: 32px 0; }
.wp-theme-light .wp-footer { border-color: var(--border-light); }
.wp-footer-inner { display: flex; flex-direction: column; gap: 14px; }
.wp-footer-brand { display: flex; align-items: center; gap: 8px; font-family: var(--font-display); font-weight: 600; font-size: 16px; }
.wp-footer-disclaimer { display: flex; align-items: flex-start; gap: 8px; font-size: 12.5px; color: var(--text-lo); line-height: 1.5; max-width: 720px; }
.wp-theme-light .wp-footer-disclaimer { color: var(--text-lo-lt); }
.wp-footer-cats { display: flex; flex-wrap: wrap; gap: 10px 16px; font-size: 12px; color: var(--text-lo); }
.wp-theme-light .wp-footer-cats { color: var(--text-lo-lt); }

/* ---------- Responsive ---------- */
@media (min-width: 700px) {
  .wp-live-indicator { display: flex; }
  .wp-only-mobile { display: none; }
  .wp-only-desktop { display: inline; }
  .wp-cat-nav { display: flex; }
}
@media (max-width: 1080px) {
  .wp-persp-grid { grid-template-columns: 1fr; }
  .wp-filters-bar { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 900px) {
  .wp-cat-row-grid { grid-template-columns: repeat(2, 1fr); }
  .wp-map-layout { grid-template-columns: 1fr; }
  .wp-hero { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .wp-header-top { flex-wrap: wrap; }
  .wp-search { order: 3; max-width: 100%; flex-basis: 100%; }
  .wp-cat-row-grid { grid-template-columns: 1fr; }
  .wp-filters-bar { grid-template-columns: 1fr 1fr; }
  .wp-hero-side-card .wp-thumb { width: 84px; }
  .wp-chat-panel { width: 100vw; }
  .wp-persp-grid { grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .wp-root * { animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; }
}
`;
