export const langs = ["en", "ko"] as const;
export type Lang = (typeof langs)[number];
export const isLang = (s: string): s is Lang => (langs as readonly string[]).includes(s);

// Results countdown: 72 hours from 2026-11-29T06:33:44Z
export const RESULTS_DEADLINE = "2026-12-02T06:33:44Z";

// Public Groble product page for the 27B tune (override with GROBLE_URL_27B)
export const GROBLE_27B = process.env.GROBLE_URL_27B ?? "https://www.groble.im/products/5c5TtU";

export const GITHUB ="https://github.com/bermuda-xrs/thinktrim";

type Dict = {
  meta: { title: string; description: string };
  nav: { how: string; tiers: string; service: string; faq: string; request: string };
  badge: string;
  hero: { title: string; sub: string; cta: string; gh: string };
  trace: {
    q: string; without: string; with: string; note: string;
    tags: { a: string; r: string; s: string };
    before: { k: "a" | "r"; t: string }[];
    after: { k: "a" | "s"; t: string }[];
  };
  problem: { label: string; title: string; body: string };
  how: { label: string; title: string; steps: { t: string; d: string }[]; note: string };
  tiers: { label: string; title: string; items: { name: string; tag: string; d: string }[] };
  endless: { label: string; title: string; body: string };
  service: {
    label: string; title: string; sendTitle: string; send: string[];
    getTitle: string; get: string[]; cta: string;
    price: { m27: string; a27: string; pay: string; m128: string; soon: string; note: string };
  };
  faq: { label: string; title: string; items: { q: string; a: string }[] };
  results: { label: string; title: string; body: string };
  footer: { contact: string; business: string; todoEmail: string; todoBiz: string; note: string };
  form: {
    title: string; sub: string; name: string; email: string; model: string; modelUrl: string;
    size: string; sizeHint: string; rights: string; useCase: string; tier: string;
    tierOpts: { v: string; l: string }[]; message: string; submit: string; sending: string;
    ok: string; err: string; rate: string; invalid: string; back: string;
  };
  legal: Record<"privacy" | "terms" | "refund", { title: string; body: string }>;
  legalTodo: string;
  skip: string;
};

const en: Dict = {
  meta: {
    title: "ThinkTrim — shorter thinking for local reasoning models",
    description:
      "ThinkTrim shortens the thinking of local reasoning models at runtime, without retraining or changing the model's weights. In development.",
  },
  nav: { how: "How it works", tiers: "Tiers", service: "Service", faq: "FAQ", request: "Request a tune" },
  badge: "In development",
  hero: {
    title: "Shorter thinking for local reasoning models.",
    sub: "ThinkTrim adjusts a model's internal activations at runtime so it stops re-checking answers it already has. No retraining. The weights are never changed.",
    cta: "Request a tune",
    gh: "GitHub",
  },
  trace: {
    q: "What is 17 × 24?",
    without: "Without ThinkTrim",
    with: "With ThinkTrim",
    note: "Illustration of the behaviour. Not a measurement.",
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
    body: "Local reasoning models often reach the right answer early, then keep going: re-verifying, second-guessing, re-deriving. Every extra token costs time and GPU. ThinkTrim is built to cut that part, and only that part.",
  },
  how: {
    label: "How it works",
    title: "Four steps, no weight changes.",
    steps: [
      { t: "Analyse", d: "Study the model's own reasoning traces to see where it re-checks settled answers." },
      { t: "Find directions", d: "Extract steering directions in the model's activation space that correspond to that behaviour." },
      { t: "Steer at boundaries", d: "Apply steering only at thought boundaries, scaled by how hard the question is." },
      { t: "Exit early", d: "Stop thinking once the answer is settled." },
    ],
    note: "The original model file is never modified. Turn ThinkTrim off and you get the original model back.",
  },
  tiers: {
    label: "Tiers",
    title: "Pick how deep it goes.",
    items: [
      { name: "Lite", tag: "llama.cpp", d: "A control vector loaded by llama.cpp. Simplest to run; fewer features." },
      { name: "Full", tag: "ThinkTrim server", d: "The ThinkTrim server with an OpenAI-compatible API. Boundary-aware steering, difficulty scaling and early exit." },
      { name: "Baked", tag: "Planned", d: "An edited model file with the changes built in. Planned, not available yet." },
    ],
  },
  endless: {
    label: "Endless (optional)",
    title: "Settings that keep improving, safely.",
    body: "Endless improves settings only during scheduled windows. Every change is checked against a fixed test set, with one-click rollback to the previous settings.",
  },
  service: {
    label: "Tuning service",
    title: "We tune it for your model.",
    sendTitle: "What you send",
    send: ["The model name and a link to it", "Its size and your intended use case", "Confirmation that you have the right to share it"],
    getTitle: "What you get",
    get: ["A model pack: a small file with steering vectors, probes and presets", "A report card for the tuned model"],
    price: {
      m27: "27B model", a27: "₩29,900", pay: "Pay with Groble",
      m128: "128B model", soon: "Coming soon",
      note: "Send a request first so we can confirm your model, then pay.",
    },
    cta: "Request a tune",
  },
  faq: {
    label: "FAQ",
    title: "Questions",
    items: [
      { q: "Does it change my model?", a: "No. The model file and weights are never modified. ThinkTrim works on activations at runtime; turn it off and the original model is restored." },
      { q: "Which models?", a: "Local reasoning models. The first target is Qwen3.8-27B. Tell us your model in the request form." },
      { q: "What hardware do I need?", a: "Lite runs in llama.cpp. Full runs the ThinkTrim server next to your model. Exact requirements will be published once measured." },
      { q: "When are results?", a: "Results will be done in 72 hours. We will publish them with how they were run." },
    ],
  },
  results: { label: "Results", title: "Benchmarks coming soon.", body: "In development. Results pending." },
  footer: {
    contact: "Contact",
    business: "Business information",
    todoEmail: "TODO: contact email",
    todoBiz: "TODO: business information",
    note: "ThinkTrim is in development. Results pending.",
  },
  form: {
    title: "Request a tune",
    sub: "Tell us about your model. We reply with a quote; payment happens after the quote.",
    name: "Name", email: "Email", model: "Model name", modelUrl: "Model link",
    size: "Model size", sizeHint: "e.g. 27B",
    rights: "I have the right to share this model",
    useCase: "Use case",
    tier: "Preferred tier",
    tierOpts: [
      { v: "lite", l: "Lite (llama.cpp control vector)" },
      { v: "full", l: "Full (ThinkTrim server)" },
      { v: "baked", l: "Baked (planned)" },
      { v: "unsure", l: "Not sure yet" },
    ],
    message: "Message (optional)",
    submit: "Send request", sending: "Sending…",
    ok: "Request received. We will reply by email with a quote.",
    err: "Something went wrong. Please try again later.",
    rate: "Too many requests. Please wait a few minutes.",
    invalid: "Please check the highlighted fields.",
    back: "Back to home",
  },
  legal: {
    privacy: { title: "Privacy Policy", body: "Placeholder. This page will describe what the request form collects (name, email, model details, message), how it is used, and how to ask for deletion." },
    terms: { title: "Terms of Service", body: "Placeholder. This page will describe the tuning service, the rights confirmation for shared models, delivery of the model pack and report card, and liability." },
    refund: { title: "Refund Policy", body: "Placeholder. This page will describe when a tuning fee can be refunded." },
  },
  legalTodo: "TODO: this page is a placeholder and must be written (and legally reviewed) before launch.",
  skip: "Skip to content",
};

const ko: Dict = {
  meta: {
    title: "ThinkTrim — 로컬 추론 모델의 생각을 짧게",
    description:
      "ThinkTrim은 재학습이나 가중치 변경 없이, 실행 중에 로컬 추론 모델의 생각 길이를 줄입니다. 개발 중입니다.",
  },
  nav: { how: "작동 방식", tiers: "단계", service: "서비스", faq: "FAQ", request: "튜닝 요청" },
  badge: "개발 중",
  hero: {
    title: "로컬 추론 모델의 생각을 더 짧게.",
    sub: "ThinkTrim은 실행 중에 모델 내부 활성값을 조정해, 이미 찾은 답을 다시 검토하는 일을 줄입니다. 재학습 없이, 가중치는 바꾸지 않습니다.",
    cta: "튜닝 요청",
    gh: "GitHub",
  },
  trace: {
    q: "17 × 24는 얼마인가?",
    without: "ThinkTrim 없이",
    with: "ThinkTrim 적용",
    note: "동작을 보여주는 예시이며 측정값이 아닙니다.",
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
    body: "로컬 추론 모델은 정답에 일찍 도달하고도 다시 검증하고, 의심하고, 재계산하는 경우가 많습니다. 토큰이 늘면 시간과 GPU 비용이 듭니다. ThinkTrim은 바로 그 부분만 줄이기 위해 만들고 있습니다.",
  },
  how: {
    label: "작동 방식",
    title: "네 단계, 가중치 변경 없음.",
    steps: [
      { t: "분석", d: "모델 자신의 추론 기록을 분석해, 정해진 답을 다시 확인하는 지점을 찾습니다." },
      { t: "방향 찾기", d: "그 행동에 해당하는 활성 공간의 조정 방향(steering vector)을 추출합니다." },
      { t: "경계에서 조정", d: "생각의 경계에서만, 질문의 난이도에 따라 세기를 달리해 조정합니다." },
      { t: "조기 종료", d: "답이 확정되면 생각을 멈춥니다." },
    ],
    note: "원본 모델 파일은 절대 수정되지 않습니다. ThinkTrim을 끄면 원래 모델 그대로입니다.",
  },
  tiers: {
    label: "단계",
    title: "적용 깊이를 고르세요.",
    items: [
      { name: "Lite", tag: "llama.cpp", d: "llama.cpp에서 불러오는 컨트롤 벡터. 가장 간단하지만 기능은 적습니다." },
      { name: "Full", tag: "ThinkTrim 서버", d: "OpenAI 호환 API를 제공하는 ThinkTrim 서버. 경계 인식 조정, 난이도별 세기, 조기 종료를 지원합니다." },
      { name: "Baked", tag: "계획 중", d: "변경 사항을 반영한 수정된 모델 파일. 계획 단계이며 아직 제공되지 않습니다." },
    ],
  },
  endless: {
    label: "Endless (선택)",
    title: "안전하게 계속 좋아지는 설정.",
    body: "Endless는 예약된 시간대에만 설정을 개선합니다. 모든 변경은 고정된 테스트 세트로 검증되며, 한 번의 클릭으로 이전 설정으로 되돌릴 수 있습니다.",
  },
  service: {
    label: "튜닝 서비스",
    title: "고객님의 모델에 맞춰 튜닝합니다.",
    sendTitle: "보내주실 것",
    send: ["모델 이름과 링크", "모델 크기와 사용 목적", "해당 모델을 공유할 권리가 있다는 확인"],
    getTitle: "받으실 것",
    get: ["모델 팩: 조정 벡터, 프로브, 프리셋이 담긴 작은 파일", "튜닝된 모델의 성적표(리포트 카드)"],
    price: {
      m27: "27B 모델", a27: "₩29,900", pay: "그로블에서 결제",
      m128: "128B 모델", soon: "출시 예정",
      note: "먼저 요청을 보내 주시면 모델을 확인한 뒤 결제하시면 됩니다.",
    },
    cta: "튜닝 요청",
  },
  faq: {
    label: "FAQ",
    title: "자주 묻는 질문",
    items: [
      { q: "내 모델이 바뀌나요?", a: "아니요. 모델 파일과 가중치는 수정되지 않습니다. ThinkTrim은 실행 중 활성값에만 작용하며, 끄면 원래 모델로 돌아옵니다." },
      { q: "어떤 모델을 지원하나요?", a: "로컬 추론 모델입니다. 첫 대상은 Qwen3.8-27B입니다. 요청 양식에 사용하시는 모델을 알려주세요." },
      { q: "어떤 하드웨어가 필요한가요?", a: "Lite는 llama.cpp에서 동작하고, Full은 모델 옆에서 ThinkTrim 서버를 실행합니다. 정확한 요구 사양은 측정 후 공개합니다." },
      { q: "결과는 언제 나오나요?", a: "결과는 72시간 안에 나옵니다. 측정 방법과 함께 공개하겠습니다." },
    ],
  },
  results: { label: "결과", title: "벤치마크 공개 예정.", body: "개발 중입니다. 결과 대기 중." },
  footer: {
    contact: "문의",
    business: "사업자 정보",
    todoEmail: "TODO: 연락처 이메일",
    todoBiz: "TODO: 사업자 정보",
    note: "ThinkTrim은 개발 중입니다. 결과 대기 중.",
  },
  form: {
    title: "튜닝 요청",
    sub: "모델에 대해 알려주세요. 견적을 이메일로 보내드리며, 결제는 견적 이후에 진행됩니다.",
    name: "이름", email: "이메일", model: "모델 이름", modelUrl: "모델 링크",
    size: "모델 크기", sizeHint: "예: 27B",
    rights: "이 모델을 공유할 권리가 있습니다",
    useCase: "사용 목적",
    tier: "희망 단계",
    tierOpts: [
      { v: "lite", l: "Lite (llama.cpp 컨트롤 벡터)" },
      { v: "full", l: "Full (ThinkTrim 서버)" },
      { v: "baked", l: "Baked (계획 중)" },
      { v: "unsure", l: "아직 모르겠음" },
    ],
    message: "메시지 (선택)",
    submit: "요청 보내기", sending: "보내는 중…",
    ok: "요청이 접수되었습니다. 이메일로 견적을 보내드리겠습니다.",
    err: "문제가 발생했습니다. 잠시 후 다시 시도해 주세요.",
    rate: "요청이 너무 많습니다. 몇 분 후 다시 시도해 주세요.",
    invalid: "표시된 항목을 확인해 주세요.",
    back: "홈으로",
  },
  legal: {
    privacy: { title: "개인정보처리방침", body: "임시 페이지입니다. 요청 양식이 수집하는 정보(이름, 이메일, 모델 정보, 메시지), 이용 목적, 삭제 요청 방법을 안내할 예정입니다." },
    terms: { title: "이용약관", body: "임시 페이지입니다. 튜닝 서비스, 공유 모델에 대한 권리 확인, 모델 팩과 리포트 카드 제공, 책임 범위를 안내할 예정입니다." },
    refund: { title: "환불 정책", body: "임시 페이지입니다. 튜닝 비용을 환불받을 수 있는 경우를 안내할 예정입니다." },
  },
  legalTodo: "TODO: 이 페이지는 임시이며, 출시 전에 작성 및 법률 검토가 필요합니다.",
  skip: "본문으로 건너뛰기",
};

export const t = (l: Lang): Dict => (l === "ko" ? ko : en);
