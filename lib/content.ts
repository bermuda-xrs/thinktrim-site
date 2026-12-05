export const langs = ["en", "ko"] as const;
export type Lang = (typeof langs)[number];
export const isLang = (s: string): s is Lang => (langs as readonly string[]).includes(s);

// Groble product page for the app. Empty until the product is on sale, so the page shows "Coming soon".
export const GROBLE_APP = process.env.GROBLE_URL_APP ?? "";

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
  results: { label: string; title: string; body: string };
  footer: { contact: string; business: string; todoEmail: string; todoBiz: string; note: string };
  legal: Record<"privacy" | "terms" | "refund", { title: string }>;
  legalTodo: string;
  back: string;
  skip: string;
};

const en: Dict = {
  meta: {
    title: "ThinkTrim — shorter thinking for local reasoning models",
    description: "ThinkTrim is a Windows app designed to shorten the thinking of Qwen reasoning models, without retraining them. In development.",
  },
  nav: { how: "How it works", editions: "Editions", app: "App", faq: "FAQ", get: "Get the app" },
  badge: "In development",
  hero: {
    title: "Shorter thinking for local reasoning models.",
    sub: "ThinkTrim is a Windows app designed to nudge a Qwen reasoning model so it re-checks less. No retraining. Runs on your computer, or on a cloud GPU you rent.",
    cta: "Get the app",
  },
  trace: {
    q: "What is 17 × 24?",
    without: "Without ThinkTrim",
    with: "With ThinkTrim",
    note: "Illustration of the intended behaviour. Not a measurement.",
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
    note: "Lite, Full Lite and Full leave the weights unchanged. Baked editions make an edited copy. No performance figures yet for any edition.",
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
    price: "₩29,000",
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
      { q: "How much faster is it?", a: "We don't know yet. ThinkTrim is in development and no performance figures have been published." },
    ],
  },
  results: { label: "Results", title: "Benchmarks coming soon.", body: "In development. Results pending." },
  footer: {
    contact: "Contact",
    business: "Business information",
    todoEmail: "TODO: contact email",
    todoBiz: "TODO: business information",
    note: "ThinkTrim is a working name. In development. Results pending.",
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

const ko: Dict = {
  meta: {
    title: "ThinkTrim — 로컬 추론 모델의 생각을 짧게",
    description: "ThinkTrim은 재학습 없이 Qwen 추론 모델의 생각을 짧게 만들도록 설계한 Windows 앱입니다. 개발 중입니다.",
  },
  nav: { how: "작동 방식", editions: "에디션", app: "앱", faq: "FAQ", get: "앱 받기" },
  badge: "개발 중",
  hero: {
    title: "로컬 추론 모델의 생각을 더 짧게.",
    sub: "ThinkTrim은 Qwen 추론 모델이 재확인을 덜 하도록 유도하게 설계한 Windows 앱입니다. 재학습 없이, 내 컴퓨터나 직접 빌린 클라우드 GPU에서 실행합니다.",
    cta: "앱 받기",
  },
  trace: {
    q: "17 × 24는 얼마인가?",
    without: "ThinkTrim 없이",
    with: "ThinkTrim 적용",
    note: "의도한 동작을 보여주는 예시이며 측정값이 아닙니다.",
    tags: { a: "답", r: "재확인", s: "종료" },
    before: [
      { k: "a", t: "17 × 24 = 408." },
      { k: "r", t: "잠깐, 다시 확인해 보자." },
      { k: "r", t: "17 × 20 = 340, 17 × 4 = 68, 340 + 68 = 408." },
      { k: "r", t: "순서를 바꿔서 한 번 더: 24 × 17 = 408." },
      { k: "a", t: "따라서 답은 408이다." },
    ],
    after: [
      { k: "a", t: "17 × 24 = 408." },
      { k: "s", t: "답이 확정됐다. 생각을 멈춘다." },
      { k: "a", t: "408" },
    ],
  },
  problem: {
    label: "문제",
    title: "추론 모델은 이미 찾은 답을 계속 다시 확인합니다.",
    body: "로컬 추론 모델은 답에 일찍 도달하고도 다시 검증하고, 의심하고, 재계산하는 경우가 많습니다. 토큰이 늘면 시간과 GPU 비용이 듭니다. ThinkTrim은 바로 그 부분을 줄이도록 설계했습니다.",
  },
  how: {
    label: "작동 방식",
    title: "재학습 대신, 방향만 살짝.",
    steps: [
      { t: "비교", d: "준비 과정에서 모델 자신의 추론을 살펴봅니다. 짧은 생각과 긴 생각, 풀이와 재확인을 비교합니다." },
      { t: "방향 찾기", d: "그 차이로부터 재확인에서 멀어지는 방향의 조정값을 만듭니다." },
      { t: "적용", d: "에디션에 따라 항상 켜 두거나, 모델 사본에 써 넣거나, 생각 중 문단이 바뀌는 지점에 적용합니다." },
      { t: "프리셋 선택", d: "준비된 에디션마다 Safe, Balanced, Fast 프리셋과 성적표가 생깁니다. 준비는 모델당 한 번입니다." },
    ],
    note: "원본 모델은 그대로 남습니다. Baked 계열은 별도의 사본에 변경을 써 넣습니다.",
  },
  editions: {
    label: "에디션",
    title: "다섯 가지 방식.",
    items: [
      { name: "Lite", tag: "상시 조정", d: "생각이 짧아지는 방향으로 하나의 조정을 항상 적용합니다. 가장 단순한 에디션입니다." },
      { name: "Baked Lite", tag: "가중치 사본", d: "Lite의 조정을 모델 가중치의 사본에 써 넣습니다." },
      { name: "Baked", tag: "사본, 넓은 탐색", d: "Baked Lite와 같되, 써 넣는 방법을 더 넓게 탐색합니다." },
      { name: "Full Lite", tag: "문단 경계", d: "생각 중 문단이 바뀌는 지점에서 조정하고, 답이 확정된 것으로 보이면 생각을 멈추도록 설계했습니다." },
      { name: "Full", tag: "질문별 세기", d: "Full Lite에 더해, 질문마다 조정 세기를 정합니다." },
    ],
    note: "Lite, Full Lite, Full은 가중치를 바꾸지 않습니다. Baked 계열은 수정된 사본을 만듭니다. 어떤 에디션도 아직 성능 수치가 없습니다.",
  },
  app: {
    label: "앱",
    title: "창 하나로, 명령어 없이.",
    body: "단순한 흑백 Windows 앱입니다. 작은 모델(Qwen3-0.6B)이 내장되어 있어, 아무것도 준비하지 않고 생각 모드를 써 볼 수 있습니다.",
    tabs: [
      { t: "Ask", d: "내장 모델에 전체·제한·생각 없음 모드로 질문하고 나란히 비교합니다. 또는 준비한 에디션을 프리셋과 함께 사용하고, 성적표를 보고, 답을 평가합니다." },
      { t: "Computer", d: "이 컴퓨터 또는 내 클라우드 GPU를 선택합니다. 하드웨어를 감지하고 버튼 하나로 엔진을 설치합니다." },
      { t: "Prepare", d: "Qwen 모델과 에디션, 빠른 크기 또는 표준 크기를 고릅니다. 예상치를 확인한 뒤 시작, 일시정지, 이어하기를 합니다." },
      { t: "Endless", d: "내 평가를 바탕으로 하는 선택적 업데이트입니다. 기본은 꺼짐입니다." },
      { t: "About", d: "버전과 라이선스." },
    ],
    needsTitle: "필요한 것",
    needs: [
      "Windows. Mac과 Linux 앱은 없습니다.",
      "내장 모델은 추가로 필요한 것이 없습니다.",
      "내 컴퓨터에서 에디션 준비: Python 3.11 이상, 수 GB의 다운로드, 모델에 맞는 메모리. 큰 모델은 큰 GPU가 필요합니다.",
      "클라우드: 직접 빌리고 비용을 내는 Linux 머신(Python 3.11 이상)과 SSH 키.",
      "Qwen 추론 모델만 지원합니다. 코딩 문제를 쓰려면 Docker Desktop 또는 샌드박스를 허용하는 Linux 머신도 필요합니다.",
    ],
    privacy: "내 컴퓨터에서 쓰면 질문은 컴퓨터 밖으로 나가지 않습니다. 클라우드 GPU를 쓰면 빌린 머신으로 전송됩니다.",
  },
  endless: {
    label: "Endless (선택)",
    title: "내 평가로 배우고, 언제든 되돌립니다.",
    body: "기본은 꺼짐입니다. 정한 시간대에, 새 평가가 200개 모이면 업데이트를 만들고, 안전 검사를 통과한 경우에만 적용합니다. 원래 상태로 되돌릴 수 있습니다. Lite, Full Lite, Full에서 사용합니다.",
  },
  get: {
    label: "앱 받기",
    title: "Windows용 ThinkTrim 앱.",
    body: "소스 코드는 오픈 소스(MIT)입니다. 구매 대상은 바로 설치할 수 있는 Windows 설치 파일(약 0.8GB)입니다. 코드 서명이 되어 있지 않아 실행할 때 Windows 경고가 표시될 수 있습니다.",
    price: "29,000원",
    buy: "그로블에서 구매",
    soon: "출시 예정",
  },
  faq: {
    label: "FAQ",
    title: "자주 묻는 질문",
    items: [
      { q: "내 모델이 바뀌나요?", a: "Lite, Full Lite, Full은 가중치를 바꾸지 않습니다. Baked Lite와 Baked는 사본에 변경을 써 넣습니다." },
      { q: "어떤 모델을 지원하나요?", a: "Qwen 추론 모델만 지원합니다. Qwen 모델은 Apache 2.0 라이선스이며, 저희가 만들었거나 Qwen 측이 보증하는 것이 아닙니다." },
      { q: "오픈 소스인데 왜 유료인가요?", a: "소스 코드는 MIT 라이선스입니다. 구매 대상은 바로 쓸 수 있게 만든 Windows 앱입니다." },
      { q: "완성된 모델 팩이 들어 있나요?", a: "아니요. 앱에서 에디션을 직접 준비합니다. 준비한 에디션은 .ttpack 파일 하나로 저장해 다른 컴퓨터에서 불러올 수 있으며, Full 팩은 엔진도 필요합니다." },
      { q: "얼마나 빨라지나요?", a: "아직 알 수 없습니다. ThinkTrim은 개발 중이며 공개한 성능 수치가 없습니다." },
    ],
  },
  results: { label: "결과", title: "벤치마크 공개 예정.", body: "개발 중입니다. 결과 대기 중." },
  footer: {
    contact: "문의",
    business: "사업자 정보",
    todoEmail: "TODO: 연락처 이메일",
    todoBiz: "TODO: 사업자 정보",
    note: "ThinkTrim은 가칭입니다. 개발 중이며 결과 대기 중입니다.",
  },
  legal: {
    privacy: { title: "개인정보처리방침" },
    terms: { title: "이용약관" },
    refund: { title: "환불 정책" },
  },
  legalTodo: "초안이며 법률 검토 전입니다. 출시 전에 모든 [TODO]를 채워야 합니다.",
  back: "홈으로",
  skip: "본문으로 건너뛰기",
};

export const t = (l: Lang): Dict => (l === "ko" ? ko : en);
