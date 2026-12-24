export type Shot = { src: string; alt: string; ratio: number };
export type Project = {
  slug: string;
  title: string;
  /** One sentence: what it is and who it helps. */
  line: string;
  /** Month it was built, from Edwin's CV. */
  date?: string;
  /** Where it was made, and whether alone. */
  made?: string;
  /** One checked fact, shown on the home page. */
  proof?: string;
  stack: string[];
  /** Picture the keys of the 3D board rise into; drawn in public/engineering/board.js. */
  scene: string;
  cover?: Shot;
  /** The first link is the main one. */
  links: { label: string; href: string }[];
  sections: { title: string; text: string }[];
  shots?: Shot[];
};

const GITHUB = "https://github.com/Edwin-Aby";
const picture = (slug: string, name: string, ratio: number, alt: string): Shot => ({ src: `/engineering/${slug}/${name}.jpg`, ratio, alt });

export const game = { title: "T-Rex Runner", href: "https://edwin-aby.github.io/TREX-GAME/" };

// Every number here comes from the project's own README or test results. Order here is the order on the site.
export const projects: Project[] = [
  {
    slug: "itc-recon-agent", title: "ITC Recon Agent",
    line: "An AI agent that checks a business’s purchase records against its GST records, and claims tax credit only after a person approves.",
    date: "Dec 2026", made: "Forge-a-thon finale, Techfest IIT Bombay", stack: ["Node.js", "TrueForge SDK", "MCP"], scene: "ledger",
    proof: "Passes 13 of 13 test cases, about 14 seconds each.",
    links: [{ label: "Read the code", href: `${GITHUB}/itc-recon-agent` }],
    sections: [
      { title: "The problem", text: "Every month a business can claim tax credit only for invoices its suppliers have also reported. Accountants match the two lists by hand. A mistake means penalties, or money left unclaimed." },
      { title: "How it works", text: "The agent reads both files, matches every invoice, and reports what is safe to claim and what is at risk. Fixed code does all the arithmetic. The AI model plans, explains and asks, but never works out a number." },
      { title: "Why it can be trusted", text: "Every figure points to its file and row. If a file is missing a column, the agent stops and asks. The posting tool refuses any amount other than the one that was computed, and nothing is sent or posted without approval." },
      { title: "How it was tested", text: "Thirteen cases, from a clean month to messy ones with duplicates, invalid tax numbers and missing invoices. All pass, both in the engine alone and end to end with a model. The data is made up, and no real filings are involved." },
    ],
  },
  {
    slug: "chit-settle-agent", title: "Chit Settle Agent",
    line: "Our finalist project: an AI agent that settles a chit fund’s monthly auction, and pays only after a person approves.",
    date: "Dec 2026", made: "Built by Team Hooligans (John Titus, Kevin Mathew and Edwin Aby) for the Forge-a-thon finale, Techfest IIT Bombay", stack: ["Node.js", "TrueForge SDK", "MCP", "Claude"], scene: "rupee",
    proof: "Passes all 62 graded cases, 500 random groups and 50 attack checks.",
    cover: { src: "/engineering/chit-settle-agent/desk.jpg", ratio: 1.6, alt: "The Settlement Desk: a chat with the agent on the left, and on the right the winner, every figure with its source row, and the checks that passed." },
    links: [{ label: "Read the code", href: `${GITHUB}/chit-settle-agent` }],
    sections: [
      { title: "The problem", text: "A chit fund is a savings group. Every month members pay into a pot, and whoever bids the largest discount takes it. The organiser checks who may bid, works out everyone’s dues and pays the winner, by hand, for every group. A mistake pays the wrong person or breaks the law." },
      { title: "How it works", text: "You say “Settle this auction” in a chat. Fixed code does every rupee of the maths and shows the file and row behind each figure. Bids are rejected with the section of the Chit Funds Act that rules them out. The AI model explains, but never does the arithmetic." },
      { title: "Why it can be trusted", text: "A second agent works everything out again with separate code, and nothing is paid unless the two agree. The payout and the notices each wait for a person to approve. An instruction hidden in a bid is flagged and kept away from the model." },
      { title: "How it was tested", text: "It passes all 62 graded cases, 500 random groups and 50 attack checks. The full agent passes one case of each of the 27 types, in about 10 seconds each. All data is made up, and no real money moves." },
    ],
    shots: [{ src: "/engineering/chit-settle-agent/approval.jpg", ratio: 1.6, alt: "The approval bar asking to pay ₹18,000 to ticket 4, with Approve and Deny buttons." }],
  },
  {
    slug: "dayflow", title: "DayFlow",
    line: "An Android planner that understands “Gym tomorrow 6pm 45m” and puts it on your day.",
    date: "Nov 2026", stack: ["Kotlin", "Jetpack Compose"], scene: "day",
    proof: "Every change is built and released automatically.",
    cover: picture("dayflow", "cover", 5 / 3, "Three DayFlow screens: the day in light and dark, and the focus timer."),
    links: [{ label: "Download the app", href: `${GITHUB}/DayFlow/releases/latest` }, { label: "Read the code", href: `${GITHUB}/DayFlow` }],
    sections: [
      { title: "What it does", text: "Type a whole task on one line and DayFlow shows how it understood the date, time, length and tag before you save it. With no time given, the task goes into your next free slot." },
      { title: "Made for a real day", text: "There is a focus timer, habit streaks, repeating tasks and a home screen widget you can tick things off from. Swiping completes a task or moves it to tomorrow, and both can be undone." },
      { title: "How it ships", text: "Every change to the main branch is built automatically and published as an app you can download. Backups are a file you keep, with no passwords inside." },
    ],
    shots: [
      picture("dayflow", "today-light", 9 / 20, "The Today screen in light mode, with the next task and daily progress."),
      picture("dayflow", "today", 9 / 20, "The Today screen in dark mode."),
      picture("dayflow", "swipe-undo", 9 / 20, "A task being swiped, with an undo message below."),
      picture("dayflow", "focus", 9 / 20, "The focus timer set to twenty-five minutes."),
    ],
  },
  {
    slug: "countless", title: "Countless",
    line: "Money for people who find numbers hard. It turns ₹480 into “about 4 lunches”.",
    date: "Dec 2026", made: "Built alone at TechX CogniCraft 2026", stack: ["JavaScript", "Node.js", "Express"], scene: "price",
    proof: "Works in English and Malayalam.",
    cover: picture("countless", "cover", 5 / 3, "Countless showing that 480 rupees is about 4 lunches."),
    links: [{ label: "Try the demo", href: "https://realvalue-3afswvtj.manus.space/" }, { label: "Read the code", href: `${GITHUB}/Countless` }],
    sections: [
      { title: "Who it is for", text: "People with dyscalculia, and anyone who finds a price easier to feel as lunches, cups of chai or rides. It works in English and Malayalam, and can read the answer aloud." },
      { title: "What it does", text: "Compare a price with familiar things, count change with Indian notes and coins, check a UPI amount for an extra or missing zero, or scan a bill with the camera." },
      { title: "How it treats your data", text: "Settings, budget and purchases stay on the phone. Questions are worked out on the device first, and AI is used only when that isn’t enough or when a photo needs reading." },
    ],
  },
  {
    slug: "trex-runner", title: "T-Rex Runner",
    line: "Chrome’s offline dinosaur game, rebuilt in 3D with seven worlds and a boss fight.",
    date: "Dec 2026", stack: ["JavaScript", "Three.js", "Android"], scene: "dino",
    proof: "Plays in the browser, offline, and as an Android app.",
    cover: picture("trex-runner", "cover", 16 / 9, "A blocky green dinosaur running through a glowing red lava world."),
    links: [{ label: "Play it", href: game.href }, { label: "Get the Android app", href: `${GITHUB}/TREX-GAME/releases/latest` }, { label: "Read the code", href: `${GITHUB}/TREX-GAME` }],
    sections: [
      { title: "What it is", text: "You jump, duck and collect coins while the world changes around you, from a sunny desert to a neon city, snow, lava and candy. Coins, close calls and smashes multiply the score." },
      { title: "What makes it a game", text: "A flying boss throws fireballs until it tires. Twenty coins charge a roar that turns the dinosaur giant for six seconds. There are missions, levels, a daily gift and outfits, all paid for with coins from the game and never with real money." },
      { title: "How it runs", text: "It is plain JavaScript and Three.js, so it opens in a browser on a phone or a computer with nothing to install. It also works offline, and the same game is packaged as an Android app." },
    ],
    shots: [
      picture("trex-runner", "boss", 2, "The boss fight: a purple flying creature throwing a fireball at the dinosaur."),
      picture("trex-runner", "mega-rex", 2, "The dinosaur grown giant and breathing fire."),
      picture("trex-runner", "rocket", 2, "The dinosaur riding a rocket along a trail of coins."),
      picture("trex-runner", "world-neon-night", 2, "The dinosaur running through a blue and purple neon world."),
    ],
  },
  {
    slug: "speculative-engine", title: "Speculative Engine",
    line: "A VS Code extension that tries three AI coding strategies at once and recommends the best one.",
    date: "Nov 2026", made: "TrueFoundry Forge-a-thon entry", stack: ["TypeScript", "VS Code API"], scene: "race",
    proof: "Scores each result on four criteria.",
    links: [{ label: "Read the code", href: `${GITHUB}/speculative-engine` }],
    sections: [
      { title: "The idea", text: "Asking an AI for code usually gives you one answer, and you go back and forth from there. This asks for three at the same time: the smallest version, the most robust one and the fastest one." },
      { title: "How it works", text: "The three run in parallel inside VS Code. Each is scored on success, running time, coverage and test results. A chat panel shows them side by side and recommends one, and you choose." },
    ],
  },
  {
    slug: "nebula-hub", title: "Nebula Hub",
    line: "A plugin that gives Claude Code four animated themes and a side panel for your work.",
    date: "Dec 2026", stack: ["JavaScript", "TypeScript"], scene: "sky",
    proof: "Runs on your own computer, with no network calls.",
    cover: picture("nebula-hub", "cover", 5 / 3, "The four Nebula Hub backgrounds: Nebula, Sunset, Ocean and Matrix."),
    links: [{ label: "Install it", href: `${GITHUB}/nebula-hub#install` }, { label: "Read the code", href: `${GITHUB}/nebula-hub` }],
    sections: [
      { title: "What it does", text: "The side panel keeps quick prompts, the current checklist, your own tasks, project status and git one click away. The themes drift slowly behind it, in light and dark." },
      { title: "How it behaves", text: "Everything runs on your own computer. It makes no network calls, collects nothing and needs no keys." },
    ],
    shots: [picture("nebula-hub", "themes", 2000 / 737, "All the Nebula Hub themes in dark and light.")],
  },
  {
    slug: "vehicle-parking", title: "Vehicle Parking",
    line: "A parking system where people reserve a slot on a map, and the fee is worked out when they leave.",
    date: "Sep 2026", made: "A group project for our college database course", stack: ["PHP", "MySQL", "JavaScript"], scene: "park",
    proof: "Eight linked database tables behind it.",
    links: [{ label: "Read the code", href: `${GITHUB}/Vehicle-Parking-Management-System/tree/database-expansion` }],
    sections: [
      { title: "What it does", text: "A driver picks a location on a map, sees which slots are free for a car or a bike, and reserves one. Staff record vehicles coming in and going out, and take the payment at the end." },
      { title: "How it works", text: "Owners, vehicles, locations, slots, rates, bookings, visits and payments each have their own table, linked so that a payment can’t exist without a visit. A booking locks the slot while it checks it, and is undone completely if any step fails." },
      { title: "My part", text: "I set up the database and wrote back-end code for owners, vehicles, slots, locations, bookings, and entry and exit. My classmates worked on the web pages, billing and other parts of the back end." },
    ],
  },
];

export const award = { place: "6th of 14", title: "Finalist, TrueFoundry Forge-a-thon", where: "Techfest, IIT Bombay", date: "Dec 2026", what: "finalist teams at the TrueFoundry Forge-a-thon, Techfest IIT Bombay. More than 1,000 people took part across all rounds." };

// Kept as Edwin words it on his CV: what he knows himself, and what he builds with the help of AI tools.
export const toolkit = [
  { label: "Programming", items: ["C", "C++", "Python", "SQL"] },
  { label: "AI-assisted development", items: ["JavaScript", "TypeScript", "Kotlin", "PHP", "Node.js", "Express", "Next.js"] },
  { label: "AI and agents", items: ["TrueForge SDK", "Model Context Protocol", "Gemini and OpenRouter APIs", "Prompt engineering"] },
  { label: "Core concepts", items: ["Data structures", "Object-oriented programming", "Databases", "REST APIs", "Unit testing"] },
  { label: "Tools", items: ["Git", "GitHub", "Vercel", "VS Code", "XAMPP"] },
];
