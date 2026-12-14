/*
  EDIT THIS LIST to update your projects. Nothing else needs to change.

  Each card is one slot in the PC box. Eggs are ideas, sprites are built projects.

  While an artifact is being built, set status to "hatching": the egg cracks open and
  shows a peek of what's inside, and the tab links to the work so far.

  When you finish an artifact:
    1. Change status from "idea" to "done"
    2. Fill in title, summary, link, lastUpdated, workedWith, tags, and reflection
    3. Pick an icon (see list below), or leave it out for the default "site" icon
    4. Commit and push. The box and progress bar update by themselves.

  Fields:
    kind         the assignment name (leave as is)
    icon         egg, site, phone, bot, bolt, star, book, chart, gift, sigil, or a single emoji like "🎮"
    lastUpdated  any text, e.g. "Oct 18, 2026"
    workedWith   a list of names, e.g. ["Sam", "Priya"]. Leave [] for solo work.
    tags         short words that describe the project. They show up as its "moves".
    summary, idea, reflection   can include links written like [words](https://example.com)

  Adding more projects later: add another card to the end of the list. The box holds
  30 slots, and the arrows at the top of the box flip to the next box after that.
*/
const CARDS = [
  {
    number: 1,
    kind: "Your Portfolio",
    status: "done",
    icon: "site",
    title: "This portfolio site",
    summary: "A front-end site that holds a slot for each artifact this quarter and is how I hand in every one.",
    link: "./",
    linkText: "You're here",
    lastUpdated: "Oct 10, 2026",
    workedWith: [],
    tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    reflection: "Project took 2 sessions of 1 hour for planning and implementation using Claude LLM. At first wanted to do a Discord theme then after a meeting with a friend had inspiration for this Pokémon theme."
  },
  {
    number: 2,
    kind: "Something You Will Use",
    status: "done",
    icon: "gift",
    title: "Secret Santa setup",
    summary: "A one-file Secret Santa website anyone can run for free: private login codes, wishlists from a quick questionnaire, Pokémon code names, anonymous questions, and a gift-day reveal, backed by Firebase with no server of my own. The project page walks through setup in 8 steps and has a [live demo](https://jcelestra03.github.io/Secret-Sants-Public-use-setup/demo/). [Code on GitHub](https://github.com/jcelestra03/Secret-Sants-Public-use-setup)",
    link: "https://jcelestra03.github.io/Secret-Sants-Public-use-setup/",
    linkText: "View site",
    lastUpdated: "Oct 30, 2026",
    workedWith: [],
    tags: ["HTML", "JavaScript", "Firebase", "Firestore", "GitHub Pages"],
    reflection: ""
  },
  {
    number: 3,
    kind: "AI Inside It",
    status: "done",
    icon: "chart",
    title: "Quant Scout",
    summary: "A stock screener where plain Python computes risk and return stats (Sharpe, drawdown, VaR, beta, momentum) and Claude, run headless with claude -p, ranks the stocks for a risk level and explains each pick. The code rejects any answer whose cited numbers don't match the data. [Project page](https://jcelestra03.github.io/quant-scout/)",
    link: "https://github.com/Jcelestra03/quant-scout",
    linkText: "View repo",
    lastUpdated: "Oct 25, 2026",
    workedWith: [],
    tags: ["Python", "Claude Code", "claude -p", "pandas", "Quant stats"],
    reflection: "The most useful design decision was keeping the arithmetic and hard risk limits in code and giving the model only the judgment and explanation, so when something goes wrong I can tell whether it was the model or my code. On the first run Claude rejected XOM despite its top Sharpe because of its drawdown and volatility, a trade-off the plain-code ranking missed. I also learned the validator checks Claude's numbers but not claims like \"highest\", and that backtests with an LLM can be flattered by what it remembers from training."
  },
  {
    number: 4,
    kind: "For Someone Else",
    status: "done",
    icon: "sigil",
    title: "Desktop Sigil",
    summary: "A Windows desktop app inspired by the anime Witch Hat Atelier: click the floating ✦ button or press Ctrl+Alt+S, draw a sigil with your mouse, and it casts, opening a game, app, folder, or website. We built it as a surprise for a friend who loves games, drawing, and the anime. Your sigils live in the Sigil Book, a grimoire window with four looks (painted Candlelight and Midnight, plus Parchment and Obsidian), where you draw each sigil three times with Paint-style pens so the $P recognizer learns your shape. A first-time tour with a practice cast and a \"?\" next to every button explain how it works. Tiffany added sigil sharing (a .sigil file or a short code that fits in one Discord message, checked for safety before anything runs) and made the page text stay even at any window size. It also comes as a Desktop Sigil.exe, so it runs without installing Python. [Download v1.0](https://github.com/Jcelestra03/Desktop-Sigil-idea/releases/tag/v1.0) · [Code and user guide on GitHub](https://github.com/Jcelestra03/Desktop-Sigil-idea)",
    link: "https://github.com/Jcelestra03/Desktop-Sigil-idea/releases/tag/v1.0",
    linkText: "Download",
    lastUpdated: "Nov 8, 2026",
    workedWith: ["Tiffany"],
    tags: ["Python", "tkinter", "$P recognizer", "Windows", "PyInstaller", "Claude Code"],
    reflection: ""
  },
  {
    number: 5,
    kind: "The Moonshot",
    status: "done",
    icon: "bolt",
    title: "SECRET (working title)",
    summary: "A Pacific Northwest cyberpunk CRPG in the spirit of Baldur's Gate 3, built in Godot with Arthur: a tabletop RPG turned into a video game, aimed at Steam with co-op through your Steam party. Corporations are run by wizards in high towers, nomads pushed out by the corps fight back from outside the cities, and fights are turn-based dice combat, non-lethal by default but punishing. After six weeks it has Pioneer Square, Seattle and downtown Tacoma rebuilt from OpenStreetMap and real elevation, about 250 people living routines in a block, turn-based street and car fights, guns with real ballistics, 47 Shitbox Rally cars, four missions and a hospital to sneak through, fixers handing out jobs, saving, and a Cyberpunk RED-style character creator. My parts: reworking the character creator into RED-style roles, and a playable preview of the run map gameplay loop (four seats climb a fogged map of jobs, shops and encounters to a final heist, with hospital bills and debt). Our AI rules: no AI art, AI-written text is a placeholder, and no AI creative decisions. The code is private, so the project page is the public write-up.",
    link: "./secret/",
    linkText: "Project page",
    lastUpdated: "Dec 13, 2026",
    workedWith: ["Arthur"],
    tags: ["Godot 4", "GDScript", "Claude Code", "OpenStreetMap", "GitHub Actions", "Turn-based"],
    reflection: "This was my first time joining a big codebase someone else scaffolded instead of starting my own. Arthur's setup paid off right away: a short CLAUDE.md, a status page and a one-line-per-file code map meant my Claude Code sessions found the character creator and menu code without reading a 3,900-file project, and one button branched, opened the pull request, ran the tests and merged only if they passed. Decision records mattered most. When I swapped the fantasy classes for Cyberpunk RED-style roles, decision 0006 told every later session why, so nobody undid it. The hard part was pace: Arthur merged several pull requests a day, so I learned to pull first, take one system at a time, and keep each change small enough to land the same day. Next I'd wire the run map into NEW GAME and get a first public build out."
  }
];

/*
  PEOPLE I'VE WORKED WITH (shown in the Party panel). Copy this template for each person:

  {
    name: "Their Name",
    project: "Artifact 4: Name of the project",
    description: "What we built together and what each of us did.",
    link: "https://link-to-the-project-or-repo",
    linkText: "View project"
  },

  Only list someone if they're OK with their name being on a public page.
*/
const COLLABORATORS = [
  {
    name: "Tiffany",
    project: "Artifact 4: Desktop Sigil",
    description: "We built a Witch Hat Atelier-style desktop app where drawing a sigil opens a game, app, or website. Tiffany made sigil sharing between friends (.sigil files and copy-paste codes with safety checks) and the even text layout that keeps the Sigil Book readable at any window size, and she owns the recognizer and storage code. I built the overlay, hotkey, Sigil Book grimoire and its painted looks, the sigil editor, the tutorial and help, and the .exe.",
    link: "https://github.com/Jcelestra03/Desktop-Sigil-idea",
    linkText: "View repo"
  },
  {
    name: "Arthur",
    project: "Artifact 5: SECRET (working title)",
    description: "Arthur owns the SECRET repo and wrote the game's plan: the setting, story, inspirations and our AI rules. He scaffolded it so a team can work in it at once: a short CLAUDE.md plus one doc per system, decision records so settled choices don't get re-argued, and one-click tools (Get Latest, Send My Work, Publish Update) that put each change on its own branch, open a pull request, run the headless tests and only merge into dev if they pass. Releases build a Windows installer and the game updates itself. He built most of the game: the menu, the Seattle and Tacoma cities, people, cars, guns, combat, the missions and hospital, sound, saving and the job board. I work in the same flow with my own Claude Code sessions, taking one system at a time so we don't step on each other: I reworked the character creator into Cyberpunk RED-style roles (ten roles with abilities and monthly pay, a deeper lifepath, stats by point buy, template or dice, languages, and clothes and cyberware bought with your starting cash, where cyberware costs humanity), and built the run map gameplay loop as a playable preview plus menus that scroll. Each of those went in with its own decision record, and bugs and ideas go in the repo's Issues. The code is private, so the link is our project page.",
    link: "./secret/",
    linkText: "Project page"
  }
];

/* ---------- pixel sprites: 12x12 grids, one letter per pixel ---------- */

/* SPRITES-START */
const SPRITES = {
  egg: [
    "....kkkk....",
    "...kwwwwk...",
    "..kwwwwwwk..",
    "..kwwrrwwk..",
    ".kwwwrrwwwk.",
    ".kwwwwwwbbk.",
    ".kwbbwwwwwk.",
    ".kwwbwwwwwk.",
    ".kgwwwwwwgk.",
    "..kggwwwggk.",
    "...kkgggkk..",
    "....kkkk...."
  ],
  // cracked egg with the sigil peeking out, for status "hatching"
  hatching: [
    "..c......c..",
    ".....yy.....",
    "....yooy....",
    "...yoYYoy...",
    "..k.yooy.k..",
    ".kwk.yy.kwk.",
    ".kwwkGGkwbk.",
    ".kwbbwwwwwk.",
    ".kwwbwGwwwk.",
    ".kgwwwwGwgk.",
    "..kggwwggk..",
    "...kkkkkk..."
  ],
  // a sigil: red triangle sigil inside a gold rune circle (Desktop Sigil)
  sigil: [
    "...kkkkkk...",
    ".kkykyykykk.",
    ".kywwrrwwyk.",
    "kywwrwwrwwyk",
    "kkwwrwwrwwkk",
    "kywrwyywrwyk",
    "kywrwyywrwyk",
    "kkrwwwwwwrkk",
    "kyrrrrrrrryk",
    ".kywwwwwwyk.",
    ".kkykyykykk.",
    "...kkkkkk..."
  ],
  site: [
    "kkkkkkkkkkkk",
    "kbbbbbbbbbbk",
    "kbrynbbbbbbk",
    "kkkkkkkkkkkk",
    "kwwwwwwwwwwk",
    "kwccccwggggk",
    "kwccccwwwwwk",
    "kwccccwggggk",
    "kwwwwwwwwwwk",
    "kwggggggggwk",
    "kwwwwwwwwwwk",
    "kkkkkkkkkkkk"
  ],
  phone: [
    "...kkkkkk...",
    "...kGGGGk...",
    "...kcccck...",
    "...kcwwck...",
    "...kcwwck...",
    "...kcccck...",
    "...kyyyyk...",
    "...kcccck...",
    "...kcccck...",
    "...kGGGGk...",
    "...kGwwGk...",
    "...kkkkkk..."
  ],
  bot: [
    ".....rr.....",
    ".....kk.....",
    "..kkkkkkkk..",
    ".kggggggggk.",
    ".kgbbggbbgk.",
    ".kgbwggwbgk.",
    ".kgbbggbbgk.",
    ".kggggggggk.",
    ".kgkkkkkkgk.",
    ".kggggggggk.",
    "..kkkkkkkk..",
    "...kk..kk..."
  ],
  bolt: [
    "......kkkk..",
    ".....kyyyk..",
    "....kyyyk...",
    "...kyyyk....",
    "..kyyyyyyk..",
    "..kkkkyyyk..",
    ".....kyyk...",
    "....kyyk....",
    "...kyyk.....",
    "..kyyk......",
    "..kyk.......",
    "..kk........"
  ],
  star: [
    ".....kk.....",
    "....kyyk....",
    "....kyyk....",
    "kkkkkyykkkkk",
    "kyyyyyyyyyyk",
    ".kyyyyyyyyk.",
    "..kyyyyyyk..",
    "..kyyyyyyk..",
    ".kyyykkyyyk.",
    ".kyykkkkyyk.",
    ".kyk....kyk.",
    "..k......k.."
  ],
  book: [
    ".kkkkkkkkkk.",
    ".kBBBBBBBBk.",
    ".kBbbbbbbBk.",
    ".kBbbyybbBk.",
    ".kBbbyybbBk.",
    ".kBbbbbbbBk.",
    ".kBbwwwwbBk.",
    ".kBbbbbbbBk.",
    ".kBBBBBBBBk.",
    ".kwwwwwwwwk.",
    ".kggggggggk.",
    ".kkkkkkkkkk."
  ],
  chart: [
    "k...........",
    "k.......rr..",
    "k.......rr..",
    "k.......rr..",
    "k....bb.rr..",
    "k....bb.rr..",
    "k....bb.rr..",
    "k.yy.bb.rr..",
    "k.yy.bb.rr..",
    "k.yy.bb.rr..",
    "kkkkkkkkkkkk",
    "............"
  ],
  gift: [
    "...kk..kk...",
    "..kyykkyyk..",
    "...kkyykk...",
    "kkkkkyykkkkk",
    "krrrryyrrrrk",
    "kkkkkyykkkkk",
    ".krrryyrrrk.",
    ".krrryyrrrk.",
    ".kRRRyyRRRk.",
    ".krrryyrrrk.",
    ".kRRRyyRRRk.",
    ".kkkkkkkkkk."
  ]
};
/* SPRITES-END */

const PALETTE = {
  k: "#2a2a38", w: "#fcfcfc", g: "#c8c8d4", G: "#8c8ca0",
  r: "#e84848", R: "#a82838", b: "#5890e8", B: "#2c54a8",
  y: "#f8d048", Y: "#c8981c", n: "#58c058", N: "#2c7c3c",
  o: "#f89038", p: "#f8a8c0", c: "#60d8e8"
};

const TYPE_COLORS = ["#a8a878", "#f08030", "#6890f0", "#78c850", "#f8d030", "#f85888", "#a040a0", "#705898"];
const AVATAR_COLORS = ["#3f78d0", "#3b9c4c", "#d0467e", "#d04444", "#8a52b0", "#2a8c8c"];

const PIXEL = 16;
// names for each box, in order. Extra boxes (after 30 projects) fall back to "BOX 2", "BOX 3", ...
const BOX_NAMES = ["TCSS 490"];
const SLOTS_PER_BOX = 30;
const COLUMNS = 6;

/* ---------- helpers (no need to edit below) ---------- */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function hashOf(text) {
  let sum = 0;
  for (let i = 0; i < text.length; i++) sum += text.charCodeAt(i);
  return sum;
}

function drawSprite(name) {
  const rows = SPRITES[name];
  if (!rows) {
    // not one of the built-in sprites, so treat it as an emoji
    const span = el("span", "sprite emoji", name);
    span.setAttribute("aria-hidden", "true");
    return span;
  }
  const canvas = el("canvas", "sprite");
  // each sprite pixel is drawn 16x16 so the picture stays clean at any size
  canvas.width = 12 * PIXEL;
  canvas.height = 12 * PIXEL;
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  rows.forEach(function (row, y) {
    for (let x = 0; x < row.length; x++) {
      const color = PALETTE[row[x]];
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(x * PIXEL, y * PIXEL, PIXEL, PIXEL);
      }
    }
  });
  return canvas;
}

function spriteFor(card) {
  if (card.status === "hatching") return "hatching";
  if (card.status !== "done") return "egg";
  return card.icon || "site";
}

function padNumber(n) {
  return "No." + String(n).padStart(3, "0");
}

function workedWithText(card) {
  if (card.workedWith && card.workedWith.length) return card.workedWith.join(", ");
  return card.status === "done" ? "Solo" : "\u2014";
}

// text can contain links written like [words](https://example.com)
function richParagraph(text, className) {
  const p = el("p", className || "");
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  let last = 0;
  let m;
  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) p.appendChild(document.createTextNode(text.slice(last, m.index)));
    const a = el("a", "", m[1]);
    a.href = m[2];
    a.target = "_blank";
    a.rel = "noopener";
    p.appendChild(a);
    last = pattern.lastIndex;
  }
  if (last < text.length) p.appendChild(document.createTextNode(text.slice(last)));
  return p;
}

function addRow(list, label, value) {
  list.appendChild(el("dt", "", label));
  list.appendChild(el("dd", "", value));
}

/* ---------- the hover tab ---------- */

function renderTab(card) {
  const done = card.status === "done";
  const tab = el("div", "tab " + (done ? "done" : "idea"));

  const head = el("div", "tab-head");
  head.appendChild(el("span", "", padNumber(card.number)));
  head.appendChild(el("span", "", card.kind || ""));
  tab.appendChild(head);

  tab.appendChild(el("h3", "tab-title", card.title));

  const hatching = card.status === "hatching";
  if ((done || hatching) && card.link) {
    if (hatching) tab.appendChild(el("p", "nolink", "Hatching! Still being built."));
    const a = el("a", "open-link", (card.linkText || "Open project") + " \u25B6");
    a.href = card.link;
    tab.appendChild(a);
  } else {
    tab.appendChild(el("p", "nolink", done ? "No link yet" :
      hatching ? "Hatching! Still being built." : "Not built yet. This is still an egg."));
  }

  // a hatching card shows its summary (what's built so far) once it has one
  const body = (done || hatching) && card.summary ? card.summary : card.idea;
  if (body) tab.appendChild(richParagraph(body));

  const info = el("dl", "info");
  addRow(info, "Last updated", card.lastUpdated || "\u2014");
  addRow(info, "Worked with", workedWithText(card));
  tab.appendChild(info);

  // tags are shown as moves, always at least four slots like in the game
  tab.appendChild(el("h4", "", "MOVES"));
  const moves = el("ul", "moves");
  const tags = card.tags || [];
  const slotCount = Math.max(4, tags.length);
  for (let i = 0; i < slotCount; i++) {
    if (tags[i]) {
      const li = el("li", "move");
      const dot = el("span", "type");
      dot.style.background = TYPE_COLORS[hashOf(tags[i]) % TYPE_COLORS.length];
      li.appendChild(dot);
      li.appendChild(document.createTextNode(tags[i]));
      moves.appendChild(li);
    } else {
      moves.appendChild(el("li", "move empty", "-"));
    }
  }
  tab.appendChild(moves);

  if (done && card.reflection) {
    tab.appendChild(el("h4", "", "NOTES"));
    tab.appendChild(richParagraph(card.reflection, "reflection"));
  }

  return tab;
}

/* ---------- the box ---------- */

function renderSlot(card, position) {
  const col = position % COLUMNS;
  const row = Math.floor(position / COLUMNS);

  let classes = "slot";
  if (col >= COLUMNS / 2) classes += " flip";
  if (row >= 3) classes += " up";

  const slot = el("div", classes);
  slot.setAttribute("tabindex", "0");
  slot.setAttribute("role", "group");
  slot.setAttribute("aria-label", "Artifact " + card.number + ": " + card.title);

  slot.appendChild(el("span", "cursor"));
  slot.appendChild(drawSprite(spriteFor(card)));
  slot.appendChild(renderTab(card));
  return slot;
}

let currentBox = 0;

function closeAllTabs() {
  document.querySelectorAll(".slot.open").forEach(function (s) {
    s.classList.remove("open");
  });
}

function renderBox() {
  const grid = document.getElementById("box-grid");
  const pages = Math.max(1, Math.ceil(CARDS.length / SLOTS_PER_BOX));
  if (currentBox >= pages) currentBox = 0;

  grid.replaceChildren();
  const start = currentBox * SLOTS_PER_BOX;
  for (let i = 0; i < SLOTS_PER_BOX; i++) {
    const card = CARDS[start + i];
    grid.appendChild(card ? renderSlot(card, i) : el("div", "slot-empty"));
  }

  document.getElementById("box-name").textContent = BOX_NAMES[currentBox] || "BOX " + (currentBox + 1);
  document.getElementById("prev").disabled = pages <= 1;
  document.getElementById("next").disabled = pages <= 1;
}

function setupBoxControls() {
  const pages = function () { return Math.max(1, Math.ceil(CARDS.length / SLOTS_PER_BOX)); };

  document.getElementById("prev").addEventListener("click", function () {
    currentBox = (currentBox - 1 + pages()) % pages();
    renderBox();
  });
  document.getElementById("next").addEventListener("click", function () {
    currentBox = (currentBox + 1) % pages();
    renderBox();
  });

  // tapping a slot keeps its tab open (needed on phones); tapping elsewhere closes it
  document.addEventListener("click", function (e) {
    const slot = e.target.closest(".slot");
    if (e.target.closest("a")) return;
    const wasOpen = slot && slot.classList.contains("open");
    closeAllTabs();
    if (slot && !wasOpen) slot.classList.add("open");
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllTabs();
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    }
  });
}

/* ---------- party: people I've worked with ---------- */

function initialsOf(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) {
    return w[0].toUpperCase();
  }).join("");
}

function renderMember(person) {
  const member = el("details", "member");
  const summary = el("summary");

  const avatar = el("div", "pavatar", initialsOf(person.name));
  avatar.style.background = AVATAR_COLORS[hashOf(person.name) % AVATAR_COLORS.length];
  avatar.setAttribute("aria-hidden", "true");
  summary.appendChild(avatar);

  const text = el("div");
  text.appendChild(el("div", "mname", person.name));
  if (person.project) text.appendChild(el("div", "mproject", person.project));
  summary.appendChild(text);
  member.appendChild(summary);

  const body = el("div", "member-body");
  if (person.project) {
    body.appendChild(el("span", "mlabel", "Worked together on"));
    body.appendChild(el("p", "", person.project));
  }
  if (person.description) body.appendChild(el("p", "", person.description));
  if (person.link) {
    const a = el("a", "", person.linkText || "View project");
    a.href = person.link;
    body.appendChild(a);
  }
  member.appendChild(body);
  return member;
}

function renderParty() {
  const box = document.getElementById("party-list");
  if (COLLABORATORS.length === 0) {
    box.appendChild(el("p", "hint", "No one yet. People I build with will show up here."));
  } else {
    COLLABORATORS.forEach(function (person) { box.appendChild(renderMember(person)); });
  }
  document.querySelectorAll("[data-party-heading]").forEach(function (node) {
    node.textContent = "PARTY \u2014 " + COLLABORATORS.length;
  });
}

/* ---------- progress + start ---------- */

function renderProgress() {
  const segmentsEl = document.getElementById("segments");
  CARDS.forEach(function (card) {
    segmentsEl.appendChild(el("span", card.status === "done" ? "filled" : ""));
  });
  const built = CARDS.filter(function (c) { return c.status === "done"; }).length;
  document.querySelectorAll("[data-progress]").forEach(function (node) {
    node.textContent = built + " of " + CARDS.length + " hatched";
  });
}

renderBox();
setupBoxControls();
renderParty();
renderProgress();
