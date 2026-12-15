/* =========================================================
   Insights Market — Market News redesign (vanilla JS)
   Dummy data only. Real API shape:
   GET /api/marketnews?page=1&limit=50&language=all&search=
   fields: id, title, details(html), excerpt, images[], video,
           language, created_at, reaction_counts, total_shares
   ========================================================= */
(function () {
  "use strict";

  /* ---------- 1. dummy square thumbnails (inline SVG, no network) ---------- */
  function thumb(a, b, emoji, label) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">' +
        '<defs>' +
          '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/>' +
          '</linearGradient>' +
          '<pattern id="p" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">' +
            '<line x1="0" y1="0" x2="0" y2="26" stroke="rgba(255,255,255,.15)" stroke-width="7"/>' +
          '</pattern>' +
        '</defs>' +
        '<rect width="400" height="400" fill="url(#g)"/>' +
        '<rect width="400" height="400" fill="url(#p)"/>' +
        '<text x="200" y="222" font-size="126" text-anchor="middle">' + emoji + '</text>' +
        '<text x="24" y="52" font-size="25" font-weight="700" fill="rgba(255,255,255,.92)" ' +
          'font-family="Inter,Arial,sans-serif" letter-spacing="1">' + label + '</text>' +
      '</svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  /* ---------- 2. dummy updates ---------- */
  var UPDATES = [
    {
      id: 901,
      time: "2026-12-15T13:38:00+05:30",
      tags: ["Nifty 50", "Bank Nifty"],
      title: "Nifty 50 crosses 24,850, Bank Nifty up 1.2% — will the rally hold?",
      excerpt: "Banks and PSU names are leading the index near its intraday high. Breadth has improved, but the durability of FII buying is still unproven.",
      thumb: thumb("#007f3f", "#2563eb", "📈", "NIFTY 50"),
      images: [
        thumb("#007f3f", "#2563eb", "📈", "NIFTY 50"),
        thumb("#2563eb", "#007f3f", "🏦", "BANK NIFTY")
      ],
      views: "4.2K",
      shares: 96,
      details:
        "<p><strong>Nifty 50</strong> tagged <strong>24,860</strong> in the afternoon session, with <strong>Bank Nifty (+1.2%)</strong> the strongest large-cap pocket. Market breadth stands at 1,412 advances against 736 declines, so the move is not just index-heavy.</p>" +
        "<p>Three reasons behind the strength:</p>" +
        "<ul>" +
          "<li>Second straight session of buying in PSU banks on better NIM expectations.</li>" +
          "<li>Metals benefiting from firmer contract pricing.</li>" +
          "<li>Short covering after Monday's slide.</li>" +
        "</ul>" +
        "<p>Sector-wise picture:</p>" +
        "<table><thead><tr><th>Sector</th><th>Change</th><th>Leader</th></tr></thead><tbody>" +
          "<tr><td>PSU Bank</td><td>+2.1%</td><td>Bank of Baroda</td></tr>" +
          "<tr><td>Metal</td><td>+1.6%</td><td>Hindalco</td></tr>" +
          "<tr><td>IT</td><td>-0.4%</td><td>Infosys</td></tr>" +
          "<tr><td>FMCG</td><td>-0.2%</td><td>HUL</td></tr>" +
        "</tbody></table>" +
        "<p>💡 <strong>What to watch:</strong> a close above 24,900 plus Bank Nifty holding 56,200. If either fails, a retest of 24,700-24,650 is likely.</p>" +
        "<p><em>For information only. Not an investment recommendation.</em></p>"
    },
    {
      id: 902,
      time: "2026-12-15T12:52:00+05:30",
      tags: ["Black Box", "Order Win"],
      title: "A ₹5,000 crore order, yet Black Box slipped 6.8% — what did the market notice?",
      excerpt: "After a gap-up open, selling hit near ₹1,158. The gap between total contract value and genuinely fresh business is the real story.",
      thumb: thumb("#dc2626", "#b45309", "📉", "BLACK BOX"),
      images: [thumb("#dc2626", "#b45309", "📉", "BLACK BOX")],
      views: "2.8K",
      shares: 61,
      details:
        "<p><strong>Black Box Ltd (NSE: BBOX | BSE: 500463)</strong> announced its largest-ever single project order, worth over <strong>$500 million (approx ₹5,000 crore)</strong>. The stock surged <strong>+7.6%</strong> to about ₹1,158, then reversed to roughly ₹1,079.</p>" +
        "<p>Why it did not hold: the whole $500 million is not incremental business.</p>" +
        "<ul>" +
          "<li><strong>Fresh business:</strong> over $300 million</li>" +
          "<li><strong>Already in backlog:</strong> about $200 million</li>" +
          "<li><strong>Execution period:</strong> 24-36 months</li>" +
        "</ul>" +
        "<p>📌 <strong>What to watch:</strong> stabilisation near ₹1,075-1,080, operating margins, and progress towards FY27 backlog guidance of $1.3-1.4 billion.</p>"
    },
    {
      id: 903,
      time: "2026-12-15T12:05:00+05:30",
      tags: ["FII DII", "Flows"],
      title: "FIIs bought ₹2,340 crore today; DIIs added another ₹980 crore",
      excerpt: "First time in December that FIIs have stayed net buyers for three straight sessions.",
      thumb: thumb("#007f3f", "#2563eb", "💰", "FII / DII"),
      images: [thumb("#007f3f", "#2563eb", "💰", "FII / DII")],
      views: "1.9K",
      shares: 34,
      details:
        "<p>Provisional data shows <strong>FII net buying of ₹2,340 crore</strong> and <strong>DII net buying of ₹980 crore</strong>.</p>" +
        "<p>The three-session total is <strong>+₹6,120 crore</strong> — the strongest streak of December. Selling was concentrated in IT and FMCG.</p>" +
        "<p>⚠️ Note: provisional numbers are revised later in the evening, so final figures can differ.</p>"
    },
    {
      id: 904,
      time: "2026-12-15T11:20:00+05:30",
      tags: ["Rupee", "Crude"],
      title: "Rupee holds near 88.40, crude steady at $62 — importer hedging picks up",
      excerpt: "A softer dollar index and stable crude have given the rupee room to recover.",
      thumb: thumb("#2563eb", "#0f766e", "💱", "RUPEE"),
      images: [thumb("#2563eb", "#0f766e", "💱", "RUPEE")],
      views: "1.1K",
      shares: 18,
      details:
        "<p>The rupee is trading near <strong>88.40/88.42</strong> in the interbank market, about <strong>12 paise stronger</strong> than yesterday's 88.52.</p>" +
        "<p>Brent is steady at <strong>$62 a barrel</strong>. Importer hedging demand has increased, which is building support at lower levels.</p>" +
        "<p>📌 <strong>Range to watch:</strong> 88.25 - 88.60. A close outside this band should set the next direction.</p>"
    },
    {
      id: 905,
      time: "2026-12-15T10:42:00+05:30",
      tags: ["PSU Bank", "Metal"],
      title: "Sector rotation: money moved into PSU banks and metals, IT outflows continue",
      excerpt: "Over the last five sessions the PSU Bank index is up 4.8% while IT is down 3.1%.",
      thumb: thumb("#661dcc", "#2563eb", "🏦", "PSU BANK"),
      images: [thumb("#661dcc", "#2563eb", "🏦", "PSU BANK")],
      views: "980",
      shares: 12,
      details:
        "<p>Five-session sector scorecard:</p>" +
        "<table><thead><tr><th>Sector</th><th>5D change</th></tr></thead><tbody>" +
          "<tr><td>PSU Bank</td><td>+4.8%</td></tr>" +
          "<tr><td>Metal</td><td>+3.6%</td></tr>" +
          "<tr><td>Realty</td><td>+1.9%</td></tr>" +
          "<tr><td>IT</td><td>-3.1%</td></tr>" +
        "</tbody></table>" +
        "<p>The reason is straightforward: a weaker dollar weighs on IT, while domestic cyclicals are absorbing fresh buying.</p>"
    },
    {
      id: 906,
      time: "2026-12-15T09:55:00+05:30",
      tags: ["Results", "Q2 FY27"],
      title: "Three big result reactions: Titan, Divi's Labs and IREDA",
      excerpt: "All three beat street margin estimates, but forward guidance stayed cautious.",
      thumb: thumb("#2563eb", "#007f3f", "📊", "RESULTS"),
      images: [thumb("#2563eb", "#007f3f", "📊", "RESULTS")],
      views: "1.4K",
      shares: 27,
      details:
        "<p><strong>Titan:</strong> revenue up 18% YoY, EBIT margin at 11.2% — 40 bps ahead of estimates.</p>" +
        "<p><strong>Divi's Labs:</strong> PAT up 24% YoY, margin at 32.1% — API volumes returned.</p>" +
        "<p><strong>IREDA:</strong> AUM up 21%, NIM at 3.1% — but management flagged rising credit cost.</p>" +
        "<p>💡 Common thread: healthy margins, cautious guidance for the next two quarters.</p>"
    },
    {
      id: 914,
      time: "2026-12-15T09:20:00+05:30",
      tags: ["Options", "Expiry"],
      title: "Put writing at 24,700 builds a floor for the weekly expiry",
      excerpt: "Open interest shifted to 24,700 and 24,750 puts, while 25,000 calls still cap upside.",
      thumb: thumb("#007f3f", "#0f766e", "🎯", "OPTIONS"),
      images: [thumb("#007f3f", "#0f766e", "🎯", "OPTIONS")],
      views: "1.2K",
      shares: 19,
      details:
        "<p>Options data shows fresh put writing at <strong>24,700 and 24,750</strong> strikes, which typically acts as intraday support.</p>" +
        "<p>On the upside, call writing at <strong>25,000</strong> remains heavy, so the index may stay range-bound between 24,700 and 25,000 unless a large position unwinds.</p>"
    },

    /* ---------- yesterday (14 Dec) ---------- */
    {
      id: 907,
      time: "2026-12-14T15:10:00+05:30",
      tags: ["IT", "Dollar"],
      title: "How the dollar move is hitting IT — Infosys and TCS in focus",
      excerpt: "A softer dollar raises questions on revenue translation, though the deal pipeline stays healthy.",
      thumb: thumb("#2563eb", "#661dcc", "💻", "IT SECTOR"),
      images: [thumb("#2563eb", "#661dcc", "💻", "IT SECTOR")],
      views: "2.2K",
      shares: 41,
      details:
        "<p>A weaker dollar index directly affects rupee revenue for IT companies. For the third quarter, the street has built in a <strong>1.5-2.0% cross-currency headwind</strong>.</p>" +
        "<p>However, the deal pipeline and AI-led deal conversion remain strong, which is why dips are being treated as buying opportunities.</p>"
    },
    {
      id: 908,
      time: "2026-12-14T11:35:00+05:30",
      tags: ["IPO", "Primary Market"],
      title: "IPO update: three new issues open this week, two listings lined up",
      excerpt: "About ₹4,200 crore of fresh paper — early subscription numbers are worth tracking.",
      thumb: thumb("#b45309", "#dc2626", "🚀", "IPO"),
      images: [thumb("#b45309", "#dc2626", "🚀", "IPO")],
      views: "1.7K",
      shares: 22,
      details:
        "<p>Three mainboard issues open this week with a combined size of roughly <strong>₹4,200 crore</strong>.</p>" +
        "<ul>" +
          "<li><strong>Monday:</strong> last day for two issues</li>" +
          "<li><strong>Tuesday:</strong> a new ₹1,100 crore issue opens</li>" +
          "<li><strong>Thursday:</strong> two listings</li>" +
        "</ul>" +
        "<p>⚠️ Grey market premium only reflects sentiment, not fundamentals.</p>"
    },
    {
      id: 909,
      time: "2026-12-14T09:48:00+05:30",
      tags: ["Midcap", "Breadth"],
      title: "Midcap 100 breadth improves as 62 stocks trade above their 20-DMA",
      excerpt: "Smallcaps remain weak — only 41% of the index is above its 20-DMA.",
      thumb: thumb("#007f3f", "#2563eb", "📐", "MIDCAP"),
      images: [thumb("#007f3f", "#2563eb", "📐", "MIDCAP")],
      views: "760",
      shares: 9,
      details:
        "<p>62 of the Midcap 100 constituents now trade above their 20-day moving average, up from 48 last week.</p>" +
        "<p>Smallcap 100 breadth is still soft — only 41% above the 20-DMA — which means the up-move remains concentrated in larger names.</p>"
    },

    /* ---------- 13 Dec ---------- */
    {
      id: 910,
      time: "2026-12-13T16:20:00+05:30",
      tags: ["RBI", "Banks"],
      title: "RBI's NIM commentary weighs on bank stocks",
      excerpt: "Caution on deposit costs triggered mild selling in the Bank Nifty on Friday.",
      thumb: thumb("#0f766e", "#2563eb", "🏛️", "RBI"),
      images: [thumb("#0f766e", "#2563eb", "🏛️", "RBI")],
      views: "1.3K",
      shares: 15,
      details:
        "<p>RBI's latest commentary flagged pressure on deposit costs and NIM. Bank Nifty ended Friday 0.6% lower.</p>" +
        "<p>For the coming quarter, the focus will be on CD ratio, CASA growth and credit cost.</p>"
    },
    {
      id: 911,
      time: "2026-12-13T10:05:00+05:30",
      tags: ["Auto", "Sales"],
      title: "November auto sales: PV volumes up 9%, two-wheeler stock builds",
      excerpt: "Dealer inventory is now above 45 days post the festive season, pointing to higher discounts.",
      thumb: thumb("#dc2626", "#b45309", "🚗", "AUTO"),
      images: [thumb("#dc2626", "#b45309", "🚗", "AUTO")],
      views: "890",
      shares: 11,
      details:
        "<p>Passenger vehicle retail grew <strong>9% YoY</strong> in November, but dealer inventory has climbed above 45 days.</p>" +
        "<p>Higher two-wheeler stock build suggests discounts may rise in December — worth watching for margin impact.</p>"
    }
  ];

  /* ---------- 3. load-more pool ---------- */
  var EXTRA = [
    {
      id: 912,
      time: "2026-12-12T15:30:00+05:30",
      tags: ["Bulk Deal"],
      title: "Bulk deals: large buying in three midcap names",
      excerpt: "About ₹620 crore of bulk deals, with domestic mutual funds among the buyers.",
      thumb: thumb("#661dcc", "#2563eb", "🧾", "BULK DEAL"),
      images: [thumb("#661dcc", "#2563eb", "🧾", "BULK DEAL")],
      views: "640",
      shares: 7,
      details:
        "<p>Friday's bulk deal data showed about ₹620 crore of buying across three midcap stocks.</p>" +
        "<p>Note: bulk deals do not always signal direction — portfolio rebalancing can look identical.</p>"
    },
    {
      id: 913,
      time: "2026-12-12T09:15:00+05:30",
      tags: ["Global", "US Fed"],
      title: "Asian markets cautious ahead of the US Fed meeting",
      excerpt: "All eyes on the dollar and bond yields as investors stay defensive on emerging markets.",
      thumb: thumb("#2563eb", "#b45309", "🌍", "GLOBAL"),
      images: [thumb("#2563eb", "#b45309", "🌍", "GLOBAL")],
      views: "520",
      shares: 5,
      details:
        "<p>Asian markets traded cautiously ahead of the US Fed meeting. Moves in bond yields could influence flows into emerging markets.</p>"
    }
  ];

  /* ---------- 4. helpers ---------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var DAY_MS = 86400000;

  function startOfDay(d) {
    var x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
  }

  var BASE_DAY = startOfDay(
    UPDATES.reduce(function (max, u) {
      var t = new Date(u.time);
      return t > max ? t : max;
    }, new Date(0))
  );

  function dayIndex(u) {
    return Math.round((BASE_DAY - startOfDay(u.time)) / DAY_MS);
  }

  function bucketOf(u) {
    var d = dayIndex(u);
    if (d <= 0) return "today";
    if (d === 1) return "yesterday";
    return "old";
  }

  function fmtTime(iso) {
    return new Date(iso).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });
  }

  function dayLabel(idx) {
    var d = new Date(BASE_DAY.getTime() - idx * DAY_MS);
    var dateTxt = WEEKDAYS[d.getDay()] + ", " + d.getDate() + " " + MONTHS[d.getMonth()];
    if (idx === 0) return "Today · " + dateTxt;
    if (idx === 1) return "Yesterday · " + dateTxt;
    return dateTxt;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var CHEV = '<svg class="chev" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 8 5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- 5. templates ---------- */
  function metaHTML(u, maxTags) {
    var out = "";
    if (bucketOf(u) === "today") {
      out += '<span class="pill pill--live"><i></i>LIVE</span>';
    }
    out += '<span class="pill">🕒 ' + fmtTime(u.time) + "</span>";
    (u.tags || []).slice(0, maxTags === undefined ? 2 : maxTags).forEach(function (t) {
      out += '<span class="pill pill--soft">' + esc(t) + "</span>";
    });
    return out;
  }

  function expandHTML(u) {
    var id = "exp-" + u.id;
    var gallery = "";
    if (u.images && u.images.length > 1) {
      gallery = '<div class="gallery">' + u.images.map(function (src, i) {
        return '<img src="' + src + '" alt="Update image ' + (i + 1) + '" loading="lazy">';
      }).join("") + "</div>";
    }
    return (
      '<div class="card__expand" id="' + id + '">' +
        '<div class="card__expand-inner">' +
          '<div class="divider"></div>' +
          '<div class="prose">' + u.details + "</div>" +
          gallery +
          '<div class="card__expand-actions">' +
            '<button class="btn btn--primary" type="button" data-toggle>' +
              '<span class="btn__label">Show Less</span>' + CHEV +
            "</button>" +
            '<button class="btn btn--ghost" type="button">🔗 Share</button>' +
            '<button class="btn btn--ghost" type="button">🔖 Save</button>' +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function cardHTML(u, variant) {
    var isHero = variant === "hero";
    var live = bucketOf(u) === "today";
    return (
      '<article class="card card--' + variant + (live ? " card--live" : "") + '" data-id="' + u.id + '">' +
        '<div class="card__head">' +
          '<button class="thumb" type="button" data-toggle aria-label="Open update">' +
            '<img src="' + u.thumb + '" alt="" loading="lazy">' +
            (isHero ? '<span class="thumb__badge">Top Story Today</span>' : "") +
          "</button>" +
          '<div class="card__text">' +
            '<div class="meta">' + metaHTML(u, isHero ? 2 : 1) + "</div>" +
            '<h2 class="card__title">' +
              '<button type="button" data-toggle aria-expanded="false" aria-controls="exp-' + u.id + '">' + esc(u.title) + "</button>" +
            "</h2>" +
            '<p class="card__excerpt">' + esc(u.excerpt) + "</p>" +
            '<div class="card__cta">' +
              '<button class="btn btn--ghost" type="button" data-toggle aria-expanded="false" aria-controls="exp-' + u.id + '">' +
                '<span class="btn__label">Read Full Update</span>' + CHEV +
              "</button>" +
              '<span class="card__stat">👁 ' + esc(u.views) + " · 🔁 " + esc(u.shares) + "</span>" +
            "</div>" +
          "</div>" +
        "</div>" +
        expandHTML(u) +
      "</article>"
    );
  }

  function miniHTML(u) {
    return (
      '<div class="mini-wrap" data-id="' + u.id + '">' +
        '<article class="mini">' +
          '<button class="thumb" type="button" data-toggle aria-label="Open update">' +
            '<img src="' + u.thumb + '" alt="" loading="lazy">' +
          "</button>" +
          '<div class="mini__text">' +
            '<h3 class="mini__title">' +
              '<button type="button" data-toggle aria-expanded="false" aria-controls="exp-' + u.id + '">' + esc(u.title) + "</button>" +
            "</h3>" +
            '<div class="mini__meta">' +
              "<span>🕒 " + fmtTime(u.time) + "</span>" +
              (u.tags && u.tags[0] ? "<span>· " + esc(u.tags[0]) + "</span>" : "") +
            "</div>" +
          "</div>" +
          '<button class="mini__chev" type="button" data-toggle aria-expanded="false" aria-controls="exp-' + u.id + '" aria-label="Expand update">' + CHEV + "</button>" +
        "</article>" +
        expandHTML(u) +
      "</div>"
    );
  }

  /* ---------- 6. render ---------- */
  var state = { filter: "all", query: "", extraLoaded: false };

  var heroSection = $("#heroSection");
  var todayGrid = $("#todayGrid");
  var feedSection = $("#feedSection");
  var archiveList = $("#archiveList");
  var archiveSection = $("#archiveSection");
  var emptyState = $("#emptyState");
  var statsEl = $("#stats");
  var resultCount = $("#resultCount");
  var loadMoreWrap = $(".loadmore");

  function matches(u) {
    var q = state.query.trim().toLowerCase();
    if (q) {
      var hay = (u.title + " " + u.excerpt + " " + (u.tags || []).join(" ")).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    var b = bucketOf(u);
    if (state.filter === "today") return b === "today";
    if (state.filter === "week") return dayIndex(u) <= 6;
    if (state.filter === "old") return dayIndex(u) >= 1;
    return true;
  }

  function render() {
    var list = UPDATES.filter(matches).sort(function (a, b) {
      return new Date(b.time) - new Date(a.time);
    });

    var today = list.filter(function (u) { return bucketOf(u) === "today"; });
    var older = list.filter(function (u) { return bucketOf(u) !== "today"; });

    var featured = today[0];
    var rest = today.slice(1);

    /* top story */
    if (featured) {
      heroSection.innerHTML = cardHTML(featured, "hero");
      heroSection.hidden = false;
    } else {
      heroSection.innerHTML = "";
      heroSection.hidden = true;
    }

    /* rest of today */
    if (rest.length) {
      todayGrid.innerHTML = rest.map(function (u) { return cardHTML(u, "grid"); }).join("");
      feedSection.hidden = false;
    } else {
      todayGrid.innerHTML = "";
      feedSection.hidden = true;
    }

    /* archive grouped by day */
    var groups = {};
    older.forEach(function (u) {
      var k = dayIndex(u);
      (groups[k] = groups[k] || []).push(u);
    });
    var keys = Object.keys(groups).map(Number).sort(function (a, b) { return a - b; });

    archiveList.innerHTML = keys.map(function (k) {
      return (
        '<div class="daygroup">' +
          '<div class="daygroup__head">' +
            '<span class="daygroup__title">📅 ' + dayLabel(k) + "</span>" +
            '<span class="daygroup__count">' + groups[k].length + (groups[k].length === 1 ? " update" : " updates") + "</span>" +
          "</div>" +
          groups[k].map(miniHTML).join("") +
        "</div>"
      );
    }).join("");
    archiveSection.hidden = keys.length === 0;

    /* empty state */
    var empty = list.length === 0;
    emptyState.hidden = !empty;
    if (empty) {
      heroSection.hidden = true;
      feedSection.hidden = true;
      archiveSection.hidden = true;
    }

    /* counts + stats */
    resultCount.textContent = "Showing " + list.length + (list.length === 1 ? " update" : " updates");
    var newest = UPDATES.slice().sort(function (a, b) { return new Date(b.time) - new Date(a.time); })[0];
    statsEl.innerHTML =
      '<div class="stat"><div class="stat__label">Total Updates</div><div class="stat__value">' + UPDATES.length + "</div></div>" +
      '<div class="stat"><div class="stat__label">Today</div><div class="stat__value"><span class="ok">' + today.length + "</span></div></div>" +
      '<div class="stat"><div class="stat__label">Last Update</div><div class="stat__value">' + fmtTime(newest.time) + "</div></div>";
  }

  /* ---------- 7. interactions ---------- */
  function toggleCard(el) {
    var scope = el.closest(".card") || el.closest(".mini-wrap");
    if (!scope) return;
    var open = scope.classList.toggle("is-open");
    scope.querySelectorAll("[data-toggle]").forEach(function (b) {
      if (b.hasAttribute("aria-expanded")) b.setAttribute("aria-expanded", open ? "true" : "false");
    });
    scope.querySelectorAll(".btn__label").forEach(function (label) {
      label.textContent = open ? "Show Less" : "Read Full Update";
    });
  }

  document.addEventListener("click", function (e) {
    var toggle = e.target.closest("[data-toggle]");
    if (!toggle) return;
    e.preventDefault();
    toggleCard(toggle);
  });

  /* filter chips */
  $("#chips").addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (!chip) return;
    state.filter = chip.dataset.filter;
    this.querySelectorAll(".chip").forEach(function (c) {
      var on = c === chip;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-selected", on ? "true" : "false");
    });
    render();
  });

  /* search (debounced) */
  var searchTimer = null;
  $("#search").addEventListener("input", function (e) {
    var v = e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.query = v;
      render();
    }, 140);
  });

  /* load more */
  $("#loadMore").addEventListener("click", function () {
    if (state.extraLoaded) return;
    state.extraLoaded = true;
    UPDATES = UPDATES.concat(EXTRA);
    render();
    loadMoreWrap.classList.add("is-done");
  });

  /* go */
  render();
})();
