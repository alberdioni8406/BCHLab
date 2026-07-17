/* ============================================================
   BCH LAB — Data
   Reusable project objects. Add/remove projects here only —
   the grid, filters and vote cards render from this array.
   ============================================================ */
const PROJECTS = [
  {
    id: "compass-pay",
    name: "Compass Pay",
    category: "finished",
    status: "LIVE",
    url: "https://www.compasspay.cash/",
    github: "#",
    description: "A Bitcoin Cash payment-focused tool built to help merchants and users explore BCH payments.",
    features: ["Merchant-friendly payment flow", "BCH-native, no custodial steps"],
    tech: ["HTML/CSS/JS", "Vercel", "BCH"],
    interest: { percent: 82, votes: 146 }
  },
  {
    id: "stableshift",
    name: "StableShift",
    category: "finished",
    status: "LIVE",
    url: "https://www.stableshift.cash/",
    github: "#",
    description: "A Bitcoin Cash DeFi exploration tool focused on stablecoin concepts and BCH financial tools.",
    features: ["Stablecoin-concept exploration", "BCH-first financial tooling"],
    tech: ["HTML/CSS/JS", "Vercel", "DeFi"],
    interest: { percent: 74, votes: 98 }
  },
  {
    id: "bch-fame",
    name: "BCH Fame",
    category: "finished",
    status: "LIVE",
    url: "https://www.bchfame.space",
    github: "#",
    description: "A recognition platform celebrating contributors and important people building in the Bitcoin Cash ecosystem.",
    features: ["Contributor recognition", "Ecosystem hall-of-fame format"],
    tech: ["HTML/CSS/JS", "Vercel"],
    interest: { percent: 79, votes: 112 }
  },
  {
    id: "cashcompass",
    name: "CashCompass",
    category: "finished",
    status: "LIVE",
    url: "https://cashcompass-bch.vercel.app/",
    github: "#",
    description: "A Bitcoin Cash ecosystem directory connecting users with projects, tools and resources.",
    note: "The original custom domain cashcompass.space is temporarily unavailable due to a registry/Google domain issue — the application itself is finished and fully working at the link above.",
    features: ["Ecosystem-wide directory", "Projects, tools & resources in one index"],
    tech: ["HTML/CSS/JS", "Vercel"],
    interest: { percent: 88, votes: 203 }
  },
  {
    id: "compass-mem",
    name: "Compass Mem",
    category: "production",
    status: "BUILDING",
    url: "https://compass-mem.vercel.app/",
    github: "#",
    description: "A project focused on ecosystem memory, knowledge and organization.",
    features: ["Ecosystem knowledge tracking", "Structured project memory"],
    tech: ["HTML/CSS/JS", "Vercel"],
    interest: { percent: 61, votes: 54 }
  },
  {
    id: "bch-ecosystem-radar",
    name: "BCH Ecosystem Radar",
    category: "production",
    status: "BUILDING",
    url: "https://bch-ecosystem-radar.vercel.app/",
    github: "#",
    description: "A tool designed to track and discover Bitcoin Cash ecosystem activity and projects.",
    features: ["Ecosystem activity tracking", "Project discovery feed"],
    tech: ["HTML/CSS/JS", "Vercel"],
    interest: { percent: 58, votes: 47 }
  },
  {
    id: "bchnostr-pulse",
    name: "BCHnostr Pulse",
    category: "production",
    status: "NEAR PRODUCTION",
    url: "https://bchnostr-pulse.vercel.app/",
    github: "#",
    highlight: true,
    funded: true,
    description: "A real-time analytics dashboard for the BCHnostr Nostr relay.",
    note: "This project is currently undergoing community-supported development to become a full public production tool.",
    features: [
      "Live relay activity",
      "Recent notes feed",
      "Active authors",
      "Community growth metrics",
      "Trending hashtags",
      "Conversation tracking",
      "Activity charts"
    ],
    tech: ["HTML/CSS/JS", "Vercel", "Nostr"],
    interest: { percent: 91, votes: 167 }
  },
  {
    id: "compass-whale",
    name: "Compass Whale",
    category: "production",
    status: "BUILDING",
    url: "https://compass-whale.vercel.app/",
    github: "#",
    description: "A Bitcoin Cash wallet activity monitoring and analysis experiment.",
    features: ["Wallet activity monitoring", "On-chain movement analysis"],
    tech: ["HTML/CSS/JS", "Vercel", "BCH"],
    interest: { percent: 66, votes: 61 }
  },
  {
    id: "open-slot",
    name: "Open Experiment Slot",
    category: "experimental",
    status: "IDEA",
    url: null,
    github: "#",
    description: "This slot is reserved for the next community-sourced idea. No build has started — it's open for suggestions from the BCH community.",
    features: ["Concept stage only", "Shaped entirely by community suggestions"],
    tech: ["TBD"],
    interest: { percent: 0, votes: 0 }
  }
];

// Which projects get a "Build Further / Not Priority" vote card.
const VOTE_PROJECT_IDS = ["compass-mem", "bch-ecosystem-radar", "bchnostr-pulse", "compass-whale"];

const STATUS_CLASS = {
  "LIVE": "status-live",
  "BUILDING": "status-building",
  "NEAR PRODUCTION": "status-near",
  "EXPERIMENTAL": "status-experimental",
  "IDEA": "status-experimental"
};

const CATEGORY_LABEL = {
  finished: "Finished",
  production: "In Production",
  experimental: "Experimental"
};

/* ============================================================
   Rendering — project grid
   ============================================================ */
const grid = document.getElementById("projectGrid");
const noResults = document.getElementById("noResults");

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function renderCard(p) {
  const statusClass = STATUS_CLASS[p.status] || "status-building";
  const featuresHtml = p.features && p.features.length
    ? `<ul class="card-features">${p.features.map(f => `<li>${escapeHtml(f)}</li>`).join("")}</ul>`
    : "";
  const techHtml = p.tech && p.tech.length
    ? `<div class="card-tech">${p.tech.map(t => `<span class="tech-badge">${escapeHtml(t)}</span>`).join("")}</div>`
    : "";
  const fundedHtml = p.funded
    ? `<span class="funded-badge">◆ Community Funded Development</span>`
    : "";
  const noteHtml = p.note
    ? `<p class="card-desc" style="font-size:13px;color:var(--text-faint);border-left:2px solid var(--border-strong);padding-left:10px;margin-top:-6px;">${escapeHtml(p.note)}</p>`
    : "";
  const visitBtn = p.url
    ? `<a href="${p.url}" target="_blank" rel="noopener" class="btn btn-primary btn-small">Visit</a>`
    : `<a href="#support" class="btn btn-primary btn-small">Suggest Idea</a>`;

  return `
    <article class="card ${p.highlight ? "card-highlight" : ""}" data-category="${p.category}" data-name="${escapeHtml(p.name.toLowerCase())}" data-desc="${escapeHtml(p.description.toLowerCase())}">
      <div class="card-bar">
        <div class="card-dots"><span></span><span></span><span></span></div>
        <span class="status-badge ${statusClass}">${p.status}</span>
      </div>
      <div class="card-body">
        <span class="card-cat">${CATEGORY_LABEL[p.category]}</span>
        <h3 class="card-title">${escapeHtml(p.name)}</h3>
        ${fundedHtml}
        <p class="card-desc">${escapeHtml(p.description)}</p>
        ${noteHtml}
        ${featuresHtml}
        ${techHtml}
      </div>
      <div class="card-interest">
        <div class="interest-row">
          <span>Community interest</span>
          <span>${p.interest.percent}% · ${p.interest.votes} votes</span>
        </div>
        <div class="interest-bar-track"><div class="interest-bar-fill" style="width:${p.interest.percent}%"></div></div>
      </div>
      <div class="card-footer">
        ${visitBtn}
        <a href="${p.github}" class="btn btn-ghost btn-small">GitHub</a>
      </div>
    </article>
  `;
}

function renderGrid(list) {
  grid.innerHTML = list.map(renderCard).join("");
  noResults.hidden = list.length !== 0;
}

renderGrid(PROJECTS);

// stat readout in hero
document.getElementById("statLive").textContent = PROJECTS.filter(p => p.status === "LIVE").length;
document.getElementById("statBuilding").textContent = PROJECTS.filter(p => p.category === "production").length;

/* ============================================================
   Filter + search
   ============================================================ */
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
let activeFilter = "all";

function applyFilters() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = PROJECTS.filter(p => {
    const matchesFilter = activeFilter === "all" || p.category === activeFilter;
    const matchesSearch = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });
  renderGrid(filtered);
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeFilter = btn.dataset.filter;
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);

/* ============================================================
   Voting — localStorage demo
   ============================================================ */
const VOTE_STORAGE_KEY = "bchlab_votes_v1";

function loadVoteState() {
  try {
    return JSON.parse(localStorage.getItem(VOTE_STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveVoteState(state) {
  try {
    localStorage.setItem(VOTE_STORAGE_KEY, JSON.stringify(state));
  } catch (e) { /* storage unavailable — fail silently */ }
}

let voteState = loadVoteState();

// Baseline demo counts so bars aren't empty on first load.
const BASE_VOTES = {
  "compass-mem": { up: 38, down: 6 },
  "bch-ecosystem-radar": { up: 31, down: 9 },
  "bchnostr-pulse": { up: 121, down: 8 },
  "compass-whale": { up: 44, down: 12 }
};

function getVoteCounts(id) {
  const base = BASE_VOTES[id] || { up: 0, down: 0 };
  const userVote = voteState[id]; // "up" | "down" | undefined
  let up = base.up, down = base.down;
  if (userVote === "up") up += 1;
  if (userVote === "down") down += 1;
  return { up, down, userVote };
}

function renderVoteCard(p) {
  const { up, down, userVote } = getVoteCounts(p.id);
  const total = up + down;
  const upPct = total ? Math.round((up / total) * 100) : 0;
  const downPct = 100 - upPct;

  return `
    <div class="vote-card" data-vote-id="${p.id}">
      <h3>${escapeHtml(p.name)}</h3>
      <p class="vote-question">Should this project receive more development?</p>
      <div class="vote-buttons">
        <button class="vote-btn up ${userVote === "up" ? "selected" : ""}" data-choice="up">👍 Build Further</button>
        <button class="vote-btn down ${userVote === "down" ? "selected" : ""}" data-choice="down">👎 Not Priority</button>
      </div>
      <div class="vote-result">
        <div class="vote-result-row"><span>${upPct}% build further</span><span>${total} votes</span></div>
        <div class="vote-track">
          <div class="vote-fill-up" style="width:${upPct}%"></div>
          <div class="vote-fill-down" style="width:${downPct}%"></div>
        </div>
      </div>
    </div>
  `;
}

function renderVoteGrid() {
  const voteProjects = PROJECTS.filter(p => VOTE_PROJECT_IDS.includes(p.id));
  const voteGrid = document.getElementById("voteGrid");
  voteGrid.innerHTML = voteProjects.map(renderVoteCard).join("");

  voteGrid.querySelectorAll(".vote-card").forEach(card => {
    const id = card.dataset.voteId;
    card.querySelectorAll(".vote-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const choice = btn.dataset.choice;
        // toggle off if clicking the same choice again
        voteState[id] = voteState[id] === choice ? undefined : choice;
        if (voteState[id] === undefined) delete voteState[id];
        saveVoteState(voteState);
        card.outerHTML = renderVoteCard(PROJECTS.find(p => p.id === id));
        attachVoteHandler(id);
      });
    });
  });
}

function attachVoteHandler(id) {
  const card = document.querySelector(`.vote-card[data-vote-id="${id}"]`);
  if (!card) return;
  card.querySelectorAll(".vote-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const choice = btn.dataset.choice;
      voteState[id] = voteState[id] === choice ? undefined : choice;
      if (voteState[id] === undefined) delete voteState[id];
      saveVoteState(voteState);
      card.outerHTML = renderVoteCard(PROJECTS.find(p => p.id === id));
      attachVoteHandler(id);
    });
  });
}

renderVoteGrid();

/* ============================================================
   Mobile nav toggle
   ============================================================ */
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");
navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
