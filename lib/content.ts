export const langs = ["en"] as const;
export type Lang = (typeof langs)[number];
export const isLang = (s: string): s is Lang => (langs as readonly string[]).includes(s);

// Public Groble product page for the app (override with GROBLE_URL_APP)
export const GROBLE_APP = process.env.GROBLE_URL_APP ?? "https://groble.im/products/5c5TtU";

type Block = { t: string; d: string };

type Dict = {
  meta: { title: string; description: string };
  nav: { how: string; editions: string; app: string; faq: string; get: string };
  badge: string;
  hero: { title: string; sub: string; cta: string };
  trace: {
    q: string; without: string; with: string; note: string;
    tags: { a: string; r: string; s: string };
    before: { k: "a" | "r"; t: string }[];
    after: { k: "a" | "s"; t: string }[];
  };
  problem: { label: string; title: string; body: string };
  how: { label: string; title: string; steps: Block[]; note: string };
  editions: { label: string; title: string; items: { name: string; tag: string; d: string }[]; note: string };
  app: { label: string; title: string; body: string; tabs: Block[]; needsTitle: string; needs: string[]; privacy: string };
  endless: { label: string; title: string; body: string };
  get: { label: string; title: string; body: string; price: string; buy: string; soon: string };
  faq: { label: string; title: string; items: { q: string; a: string }[] };
  footer: { contact: string; business: string; todoEmail: string; todoBiz: string; note: string };
  legal: Record<"privacy" | "terms" | "refund", { title: string }>;
  legalTodo: string;
  back: string;
  skip: string;
};

const en: Dict = {
  meta: {
    title: "ThinkTrim — shorter thinking for local reasoning models",
    description: "ThinkTrim is a Windows app designed to shorten the thinking of Qwen reasoning models, without retraining them. Alpha release.",
  },
  nav: { how: "How it works", editions: "Editions", app: "App", faq: "FAQ", get: "Get the app" },
  badge: "Alpha",
  hero: {
    title: "Shorter thinking for local reasoning models.",
    sub: "ThinkTrim is a Windows app designed to nudge a Qwen reasoning model so it re-checks less. No retraining. Runs on your computer, or on a cloud GPU you rent.",
    cta: "Get the app",
  },
  trace: {
    q: "What is 17 × 24?",
    without: "Without ThinkTrim",
    with: "With ThinkTrim",
    note: "Illustration of the intended behaviour.",
    tags: { a: "answer", r: "re-check", s: "exit" },
    before: [
      { k: "a", t: "17 × 24 = 408." },
      { k: "r", t: "Wait, let me double-check." },
      { k: "r", t: "17 × 20 = 340, 17 × 4 = 68, 340 + 68 = 408." },
      { k: "r", t: "Once more the other way: 24 × 17 = 408." },
      { k: "a", t: "So the answer is 408." },
    ],
    after: [
      { k: "a", t: "17 × 24 = 408." },
      { k: "s", t: "Answer settled. Stop thinking." },
      { k: "a", t: "408" },
    ],
  },
  problem: {
    label: "Problem",
    title: "Reasoning models keep checking answers they already found.",
    body: "Local reasoning models often reach an answer early, then keep going: re-verifying, second-guessing, re-deriving. Every extra token costs time and GPU. ThinkTrim is designed to cut that part.",
  },
  how: {
    label: "How it works",
    title: "Nudge the model, don't retrain it.",
    steps: [
      { t: "Compare", d: "Preparation studies the model's own reasoning: short thinking against long, and doing the work against re-checking it." },
      { t: "Find a direction", d: "From that difference it builds a nudge inside the model, pointing away from re-checking." },
      { t: "Apply it", d: "Depending on the edition, the nudge is always on, written into a copy of the model, or applied at paragraph breaks while it thinks." },
      { t: "Choose a preset", d: "Each prepared edition gets Safe, Balanced and Fast presets and a report card. Preparation is done once per model." },
    ],
    note: "Your original model is kept. Baked editions write the change into a separate copy.",
  },
  editions: {
    label: "Editions",
    title: "Five ways to trim.",
    items: [
      { name: "Lite", tag: "Constant nudge", d: "One steady nudge toward shorter thinking, applied the whole time. The simplest edition." },
      { name: "Baked Lite", tag: "Copy of the weights", d: "The Lite nudge written into a copy of the model's weights." },
      { name: "Baked", tag: "Copy, wider search", d: "Like Baked Lite, with a wider search for how to write the change in." },
      { name: "Full Lite", tag: "Paragraph breaks", d: "Nudges at paragraph breaks while the model thinks, and is designed to stop thinking once the answer looks settled." },
      { name: "Full", tag: "Per question", d: "Full Lite, plus a nudge strength set for each question." },
    ],
    note: "Lite, Full Lite and Full leave the weights unchanged. Baked editions make an edited copy.",
  },
  app: {
    label: "App",
    title: "One window, no command line needed.",
    body: "A simple black-and-white Windows app. A small model (Qwen3-0.6B) is built in, so you can try thinking modes without preparing anything.",
    tabs: [
      { t: "Ask", d: "Chat with the built-in model using full, limited or no thinking, side by side. Or use a prepared edition with a preset, see its report card and rate answers." },
      { t: "Computer", d: "Choose this computer or your own cloud GPU. It detects your hardware and sets up the engine with one button." },
      { t: "Prepare", d: "Pick a Qwen model and an edition, quick or standard size. See an estimate, then start, pause and continue." },
      { t: "Endless", d: "Optional updates from your own ratings. Off by default." },
      { t: "About", d: "Version and licences." },
    ],
    needsTitle: "What you need",
    needs: [
      "Windows. No Mac or Linux app.",
      "The built-in model needs nothing else.",
      "To prepare editions on your computer: Python 3.11 or newer, several GB of downloads, and enough memory for the model. Large models need a large GPU.",
      "For cloud: a Linux machine you rent and pay for, with Python 3.11 or newer and your SSH key.",
      "Qwen reasoning models only. Coding questions also need Docker Desktop or a Linux machine that allows its sandbox.",
    ],
    privacy: "On your own computer, your questions stay there. With a cloud GPU, they are sent to the machine you rented.",
  },
  endless: {
    label: "Endless (optional)",
    title: "Learns from your ratings, with a way back.",
    body: "Off by default. In hours you choose, it updates from your ratings once there are 200 new ones, and applies an update only if it passes a safety check. You can go back to the original. For Lite, Full Lite and Full.",
  },
  get: {
    label: "Get the app",
    title: "The ThinkTrim app for Windows.",
    body: "The code is open source (MIT). What you buy is the ready-made Windows installer, about 0.8 GB. It is not code-signed, so Windows may warn you when you open it.",
    price: "₩31,500",
    buy: "Buy with Groble",
    soon: "Coming soon",
  },
  faq: {
    label: "FAQ",
    title: "Questions",
    items: [
      { q: "Does it change my model?", a: "Lite, Full Lite and Full do not change the weights. Baked Lite and Baked write the change into a copy." },
      { q: "Which models?", a: "Qwen reasoning models only. Qwen models are licensed under Apache 2.0 and are not made or endorsed by us." },
      { q: "Is it free if it is open source?", a: "The source code is MIT-licensed. The purchase is for the ready-made Windows app." },
      { q: "Are ready-made model packs included?", a: "No. You prepare an edition in the app. A prepared edition can be saved as one .ttpack file and loaded on another computer; Full packs also need the engine." },
    ],
  },
  footer: {
    contact: "Contact",
    business: "Business information",
    todoEmail: "TODO: contact email",
    todoBiz: "TODO: business information",
    note: "ThinkTrim alpha release.",
  },
  legal: {
    privacy: { title: "Privacy Policy" },
    terms: { title: "Terms of Service" },
    refund: { title: "Refund Policy" },
  },
  legalTodo: "DRAFT, not legally reviewed. Every [TODO] must be filled in before launch.",
  back: "Back to home",
  skip: "Skip to content",
};

// Korean version is saved on the `korean-version` branch
export const t = (_: Lang): Dict => en;
