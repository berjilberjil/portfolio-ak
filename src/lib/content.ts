export type Category = "games" | "fintech" | "web" | "learning";

export const categories: Record<Category, { label: string; color: string }> = {
  games: { label: "Games", color: "var(--tomato)" },
  fintech: { label: "Fintech", color: "var(--mint)" },
  web: { label: "Web", color: "var(--cobalt)" },
  learning: { label: "Edtech", color: "var(--sun)" },
};

export const EMAIL = "aakashnkl@gmail.com";
export const GAMES_LINK = "https://t.me/TokenXGamesBot/games";

export const socials = [
  { label: "GitHub", href: "https://github.com/AakashAK01" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aakashsaravanannkl/" },
];

export type Game = {
  id: string;
  title: string;
  genre: string;
  pitch: string;
  detail: string;
  stack: string[];
  image: string;
};

export const games: Game[] = [
  {
    id: "turrent-run",
    title: "Turrent Run",
    genre: "Survival arena",
    pitch: "Place turrets, dodge fire, grab coins and outlast waves of mechs.",
    detail:
      "Flame physics, staged difficulty, coin pickups and live scoring synced to the TokenXGames backend. Opens instantly inside Telegram, nothing to install.",
    stack: ["Flame", "Flutter Web", "Telegram"],
    image: "/images/turrent-run.png",
  },
  {
    id: "tic-ton",
    title: "Tic Ton",
    genre: "Real-time PvP",
    pitch: "Tic-tac-toe against real opponents, with coins on the line.",
    detail:
      "Matchmaking rooms, live turn sync, coin bets and wallet integration, built as a Telegram WebApp with a competitive HUD.",
    stack: ["Flutter", "WebSockets", "TON"],
    image: "/images/ticton.png",
  },
  {
    id: "time-war",
    title: "Time War",
    genre: "Reflex duel",
    pitch: "Stop the clock closer to the target than the other player.",
    detail:
      "Bot ladders, room invites, coin stakes, audio feedback, a how-to-play flow, settings and leaderboards, all wired into TokenXGames auth and wallet. The clock at the top of this page is a tiny version of it.",
    stack: ["Flutter", "GetX", "Audio"],
    image: "/images/time-war.png",
  },
  {
    id: "quadgo",
    title: "QuadGo",
    genre: "Four-player board race",
    pitch: "Roll, race and capture with up to four players in one room.",
    detail:
      "Lobby and matchmaking UI on shared assets and the same coin economy, so a new title launches straight into the existing player base.",
    stack: ["Flutter", "Multiplayer", "HUD"],
    image:
      "https://res.cloudinary.com/dvwor589u/image/upload/q_auto/f_auto/v1779769420/quadgo-tn_eorpas.png",
  },
  {
    id: "rollix",
    title: "Rollix",
    genre: "Dice battles",
    pitch: "Head-to-head dice rounds, quick enough to play in a queue.",
    detail:
      "Shares lobby, matchmaking and wallet code with the rest of the roster, which kept each new game cheap to ship.",
    stack: ["Flutter", "Flame", "TON"],
    image: "/images/tokenx-dice.png",
  },
];

export type Product = {
  id: string;
  title: string;
  category: Category;
  summary: string;
  detail: string;
  stack: string[];
  image: string;
  links: { label: string; href: string }[];
  /** No longer live; kept for the work. */
  retired?: boolean;
};

export const flagship = {
  title: "Bulkpe",
  pitch:
    "Banking and payments for Indian businesses in one web app: current accounts, collections, payouts and the APIs to automate them. It's the product I work on every day, and the one I'd show you first.",
  features: [
    "Current accounts, collections and payouts",
    "API playground with client code in 40+ languages",
    "Keyboard shortcuts for operators",
    "MCA filings download for vendor checks",
  ],
  stack: ["Next.js", "Flutter Web", "Flutter"],
  image: "/images/bulkpe-three-phone.webp",
  app: "https://app.bulkpe.in/",
};

export const products: Product[] = [
  {
    id: "bulkpe-web",
    title: "Bulkpe web app",
    category: "fintech",
    summary: "Collections, payouts and current accounts for small businesses.",
    detail:
      "The web side of Bulkpe, used by Indian SMBs for current accounts, payouts and day-to-day finance operations. Built to stay quick as the number of accounts and transactions grows.",
    stack: ["Next.js", "Flutter Web"],
    image: "/images/bulkpe-three-phone.webp",
    links: [{ label: "Open the app", href: "https://app.bulkpe.in/" }],
  },
  {
    id: "blynk",
    title: "Blynk",
    category: "fintech",
    summary: "Paid vendors and utility bills with a credit card.",
    detail:
      "Blynk, formerly Bulkpe, let businesses pay vendors and bills by credit card at 1% and keep the card rewards. I built the Flutter screens for the payment flow, from picking a payee to the receipt.",
    stack: ["Flutter", "Payments"],
    image: "/images/blynk.png",
    links: [],
    retired: true,
  },
  {
    id: "billo",
    title: "BillO",
    category: "fintech",
    summary: "Bulk bill payments with cashback across 25+ services.",
    detail:
      "Electricity, mobile, water, gas and more in one tap, with cashback on every payment. A Flutter app running on Bulkpe's BBPS rails.",
    stack: ["Flutter", "BBPS"],
    image: "/images/billO.png",
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.bulkpe.billO&hl=en_IN",
      },
    ],
  },
  {
    id: "tokenx-site",
    title: "TokenXGames site",
    category: "web",
    summary: "Game discovery site with trailers, game pages and news.",
    detail:
      "Next.js site with a trailer carousel, a page per game (Turrent Run, Tic Ton, Rollix, QuadGo, Gemmon, Dotmino, PoolDash), news lanes and deep links that open each game in Telegram.",
    stack: ["Next.js", "Tailwind", "Video"],
    image:
      "https://res.cloudinary.com/dvwor589u/image/upload/q_auto/f_auto/v1779769698/ticton_uxj83i.png",
    links: [{ label: "Telegram channel", href: "https://t.me/tokenxgames" }],
  },
  {
    id: "dpcc",
    title: "DP Career Connect",
    category: "learning",
    summary: "Learning app and web app that ran live classes and quizzes.",
    detail:
      "Front end for DP Career Connect on mobile and web: live classes, quizzes and a study flow that loaded fast on budget phones.",
    stack: ["Flutter", "LMS"],
    image: "/images/dp-mockup.jpg",
    links: [],
    retired: true,
  },
];

export const apiPost = {
  embed: "https://www.linkedin.com/embed/feed/update/urn:li:share:7229053706892140544",
  href: "https://www.linkedin.com/feed/update/urn:li:share:7229053706892140544",
};

export type Demo = {
  title: string;
  text: string;
  credit?: string;
  href: string;
  linkLabel: string;
  media:
    | { kind: "youtube"; id: string }
    | { kind: "video"; src: string; poster: string; fallbackEmbed: string };
};

export const bulkpeDemos: Demo[] = [
  {
    title: "Keyboard shortcuts",
    text: "Shortcuts across Bulkpe's dashboards so operators stop hunting through menus for the things they do fifty times a day.",
    href: "https://www.youtube.com/watch?v=nOUPGFeymGg",
    linkLabel: "Open on YouTube",
    media: { kind: "youtube", id: "nOUPGFeymGg" },
  },
  {
    title: "MCA filings download",
    text: "Day 30 of a 30-day shipping challenge: pull company filings from MCA for vendor due diligence in one click.",
    credit: "Demo from Saurabh Bhatnagar's post, co-founder at Bulkpe.",
    href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7206267300151259136",
    linkLabel: "Open the post",
    media: {
      kind: "video",
      src: "https://dms.licdn.com/playlist/vid/v2/D5605AQFJpFreqZJUsg/mp4-720p-30fp-crf28/mp4-720p-30fp-crf28/0/1718108049254?e=2147483647&v=beta&t=RcAVChiglsYhY6YjoGtupO_17VEl8dNLPuCSGY5RpOw",
      poster:
        "https://media.licdn.com/dms/image/v2/D5605AQFJpFreqZJUsg/videocover-high/videocover-high/0/1718108027143?e=2147483647&v=beta&t=tvWW-TQzL2NkSTwwwk3K69N80GDESd9HKzv_JWnyl_0",
      fallbackEmbed:
        "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7206267300151259136",
    },
  },
  {
    title: "Bulkpe 2025 Wrapped",
    text: "A story-style year in review inside the Bulkpe dashboard. One tap walks a customer through their 2025: days with Bulkpe, transactions, money moved, their biggest day and month. It ends on a card they can download and share. The team built it in two days.",
    href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7411301098520555520",
    linkLabel: "Open the post",
    media: {
      kind: "video",
      src: "https://dms.licdn.com/playlist/vid/v2/D5605AQFTtDQ0w9qXOg/mp4-720p-30fp-crf28/B56ZtlSIKOJsCI-/0/1766930812751?e=2147483647&v=beta&t=T88C6D4GMrXNxkzuUhBsaGWG4K86n3iFrSQ3XPpA2BU",
      poster:
        "https://media.licdn.com/dms/image/v2/D5605AQFTtDQ0w9qXOg/videocover-high/B56ZtlSIKOJsBU-/0/1766930811066?e=2147483647&v=beta&t=IMC12NyUzUzSQO1Z0CyotITsstJlFcM-3lfRal03xe4",
      fallbackEmbed:
        "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7411301098520555520",
    },
  },
];

export type JuryPost = {
  event: string;
  where: string;
  note: string;
  embed: string;
  href: string;
};

export const juryQuote = {
  text: "A special thanks to Aakash S. for being an incredibly supportive judge. Your encouragement, constructive feedback, and positive attitude gave us the confidence to present our idea with conviction, even when we were nervous.",
  name: "Yogalakshmi S",
  role: "Team Next Gen Makers, FinBehaviour Hackathon 2026",
};

export const juryPosts: JuryPost[] = [
  {
    event: "Blaze A Trail 4.0",
    where: "St. Joseph's College of Engineering, Aug 2026",
    note: "My post from the 24-hour hackathon",
    embed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7491434294129786880",
    href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7491434294129786880",
  },
  {
    event: "FinBehaviour Hackathon 2026",
    where: "Shiv Nadar University, Chennai, Aug 2026",
    note: "Bulkpe's wrap-up of the evaluation panel",
    embed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7492855269564076032",
    href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7492855269564076032",
  },
  {
    event: "FinBehaviour Hackathon 2026",
    where: "Team Next Gen Makers, SpendWise AI",
    note: "A team I judged, writing about the day",
    embed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7492971719947706368",
    href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7492971719947706368",
  },
];

export type SkillGroup = "app" | "game" | "web" | "backend";

export const skillColors: Record<SkillGroup, { bg: string; fg: string }> = {
  app: { bg: "var(--cobalt)", fg: "#ffffff" },
  game: { bg: "var(--tomato)", fg: "var(--ink)" },
  web: { bg: "var(--sun)", fg: "var(--ink)" },
  backend: { bg: "var(--mint)", fg: "var(--ink)" },
};

export const skills: { name: string; group: SkillGroup }[] = [
  { name: "Flutter", group: "app" },
  { name: "Dart", group: "app" },
  { name: "Flame", group: "game" },
  { name: "GetX", group: "app" },
  { name: "TON Connect", group: "game" },
  { name: "Telegram Mini Apps", group: "game" },
  { name: "WebSockets", group: "backend" },
  { name: "Next.js", group: "web" },
  { name: "React", group: "web" },
  { name: "TypeScript", group: "web" },
  { name: "Tailwind", group: "web" },
  { name: "Node.js", group: "backend" },
  { name: "Go", group: "backend" },
  { name: "Firebase", group: "backend" },
  { name: "MongoDB", group: "backend" },
  { name: "Dio", group: "app" },
  { name: "Git", group: "backend" },
  { name: "Figma", group: "web" },
];

export const services = [
  "Flutter apps for Android, iOS and the web",
  "Web apps and dashboards in Next.js and React",
  "APIs and backends in Node.js",
  "Games and Telegram Mini Apps",
  "Payment and checkout flows",
  "Marketing and product sites",
];
