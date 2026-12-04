/**
 * 영문 이력서 + 포트폴리오(/resume/en) 원고 — 한글본(resume.ts)의 번역본, A4 3쪽.
 * 사실·숫자·기간은 한글본과 똑같이 둔다. 한글본을 고치면 여기도 같이 고친다(새 사실을 여기에만 넣지 않는다).
 * 순서(경력·학력·자격·프로젝트)는 한글본과 같은 byNewest 기준 — 최신순.
 */
import { getProject } from "../_data/projects";
import { careerMonths } from "../_data/career";
import {
  AI_SETUP,
  CASES,
  CONTACTS,
  JOBS,
  PROJECT_SLUGS,
  byNewest,
  type Case,
  type Entry,
  type Job,
  type ResumeContent,
  type SideProject,
} from "./resume";

const months = careerMonths();
const CAREER_LENGTH_EN = `${Math.floor(months / 12)} yrs ${months % 12} mos`;

/** 한글본 경력 제목 → 영문. 시작월·기간은 한글본에서 그대로 가져온다 */
const JOB_EN: Record<string, Omit<Job, "period" | "start">> = {
  "신규 쇼핑몰 웹앱 · 앱·웹 공유 TypeScript 코어": {
    title: "New shopping web app · TypeScript core shared by app and web",
    lines: [
      "Separate price logic in app and web could charge one order two amounts, so while building the new Next.js web app I moved pricing into a TS core package shared by both, published to the internal registry.",
      "Matched exclusive and per-unit product coupons to the app; 759 unit tests raised coverage **42.0% → 69.3%**.",
    ],
  },
  "결제 중개 서비스 — 결제창 프론트엔드 담당": {
    title: "Payment intermediary service — checkout frontend owner",
    lines: [
      "Changing one PG meant editing the whole 569-line script, so I split per-PG error handling into **4 modules**.",
      "Built PayPal end to end; organized success · cancel · failure flows for 6 PGs; failure screen in 5 languages.",
    ],
  },
  "외부 시스템 연동 — 카페24 OAuth · 매장 주문 WebSocket": {
    title: "External integrations — Cafe24 OAuth · in-store order WebSocket",
    lines: ["Cafe24 OAuth popup · 30-odd product field mapping; blocking Excel uploads now report via WebSocket."],
  },
  "어드민 구조·기반 개선": {
    title: "Admin architecture & foundation",
    lines: [
      "Huge files were hard to read and every fix had a wide range to check. I led a refactor into Page · Component · Store · Use Case · Adapter · Entity, documenting Composable/Helper criteria and a spec-first rule.",
      // TODO(태환 확인): 한글본과 같은 질문 — 82개 테스트가 리팩토링 전에 깐 것인지, 회귀가 난 뒤 남긴 것인지
      "82 regression tests while cutting the largest file **1,224 → 499 lines (59%↓)** · 5-language i18n · Vite · Vitest.",
    ],
  },
  "커머스 어드민 — 금액이 걸린 도메인 구축": {
    title: "Commerce admin — building money-critical domains",
    lines: ["Stats show server values as-is so amounts never drift; built PG · MID, coupons, settlement, bundles."],
  },
};

const JOBS_EN: Job[] = JOBS.map((j) => {
  const en = JOB_EN[j.title];
  if (!en) throw new Error(`resume-en.ts: 영문 경력이 없습니다 — ${j.title}`);
  return { ...en, period: j.period.replace("현재", "present"), start: j.start };
});

const EDUCATION_EN: Entry[] = byNewest<Entry>([
  {
    name: "Baewha Women's Univ., Associate in Mobile Software",
    note: "Work-study dual program P-TECH · GPA 3.98 / 4.5",
    period: "2024.02 ~ 2026.02",
  },
  { name: "Gwangju Software Meister High School", note: null, period: "2020.03 ~ 2023.01" },
], (e) => e.period);

const AWARDS_EN: Entry[] = byNewest<Entry>([
  { name: "Work-Study Qualification SW Dev. L5_20V1", note: "National · NCS L5", period: "2025.12" },
  { name: "Craftsman Information Processing (now Programming)", note: null, period: "2021.10" },
  { name: "NAVER CLOVA Award, 2021 4-Meister-School Hackathon", note: null, period: "2021.11" },
], (a) => a.period);

/** 프로젝트 — 한글본 projects.ts 의 hook · stat 번역 */
const PROJECT_EN: Record<string, { name: string; hook: string; stat?: { value: string; label: string }; ai?: string }> = {
  ask: {
    name: "Ask Taehwan",
    hook: "So the LLM never makes things up about my portfolio, citation numbers and figures are verified in code — and when the scores looked bad, I fixed the measurement tool first.",
    stat: { value: "78% → 98.1%", label: "citation accuracy (LLM judge)" },
    ai: "Claude Haiku (only for question classification, relevance grading and answer writing) · Gemini embeddings",
  },
  "usetaehwan-ui": {
    name: "useTaehwan()/ui",
    hook: "Locking a design-system API up front is easy to get wrong, so I validated it on this site first, then extracted it into a package published on npm.",
    stat: { value: "2 products", label: "Orbit and Gak share the package with their own themes" },
  },
  gak: {
    name: "Gak",
    hook: "The external data API allowed only 100 requests a day, so I captured real responses once and replayed them during development.",
    stat: { value: "0", label: "real API calls during development after capture" },
    ai: "Anthropic API (only turns server-computed metrics into sentences) · roles split between an implementation AI (Claude Code) and a verification AI from another vendor",
  },
  oneureodi: {
    name: "Oneureodi",
    hook: "Handing web research to a single LLM call took over 20 seconds, so I split extraction by source and ran it concurrently.",
    stat: { value: "20s+ → 3–5s", label: "web research extraction per recommendation (free-tier model)" },
    ai: "Gemini (only for structuring unstructured text and picking a course among candidates) · Tavily web search",
  },
  orbit: {
    name: "Orbit",
    hook: "Sessions vanished after login only on iOS Safari; an /api proxy made the API same-origin and fixed it.",
  },
};

const link = (slug: string, label: string) => getProject(slug)?.detail?.links?.find((l) => l.label === label)?.href;
const en = (slug: string) => {
  const p = PROJECT_EN[slug];
  if (!p) throw new Error(`resume-en.ts: 영문 프로젝트가 없습니다 — ${slug}`);
  return p;
};

const SIDE_PROJECTS_EN: SideProject[] = PROJECT_SLUGS.map((slug) => {
  const p = getProject(slug)!;
  const e = en(slug);
  return { slug, name: e.name, period: p.year.replace("현재", "present"), hook: e.hook, stat: e.stat, href: link(slug, "GitHub"), live: link(slug, "Live") };
});

const PROJECT_TECH_EN = PROJECT_SLUGS.map((slug) => ({ name: en(slug).name, stack: getProject(slug)!.tags.join(" · "), ai: en(slug).ai }));

const ASK = CASES.find((c) => c.slug === "ask")!;

const CASES_EN: Case[] = [
  {
    ...ASK,
    kind: "Personal · AI service",
    title: "Ask Taehwan",
    tagline: "No evidence, no answer — a portfolio RAG chatbot",
    meta: "2026.10 · planning · full stack",
    problem:
      "An LLM must not invent plausible answers to questions about my portfolio. Yet in the first measurement, citation accuracy (LLM judge) was 78% (39/50).",
    decision:
      "The LLM works in only three places; code checks citation numbers and figures before any answer goes out. When scores looked bad, I checked the measurement first.",
    build: [
      "Verify the measurement first — of 11 judge-FALSE cases I checked by hand, 10 were judge errors (it never saw source titles · sections). Same input as generation + 3-run majority vote: 98.1% (51/52).",
      "8 → 15 candidates dropped citation accuracy to 85.7%; a generation prompt (a source number per fact, no claims about scope) restored 98.1% (52/53) · item recall 11/11. A human blind-reviewed 20 of the 52 judge-TRUE pairs: 20/20 agreed (2 fixed after re-checking criteria).",
      "Confirmed on a holdout committed before tuning — it passed the pre-set bar (citations 95%+ · p95 under 10 s) on holdout-2 (8 questions · 1 run) with citations 15/15 · p95 6.96 s, so I adopted it.",
      "Production won't start with missing/default DB, secret or model keys; logs show only set/unset.",
      "Limitation — grading drops correct sources on multi-source questions (holdout-2 item recall 2/4).",
    ],
    results: [
      { v: "78% → 98.1%", l: "LLM-judge citation accuracy, after the fix" },
      { v: "10 / 11", l: "judge FALSEs that were judge errors, by hand" },
      { v: "5/5 · 4/4", l: "PII · off-topic refusals · injection (30 Qs)" },
      { v: "$0.00079", l: "avg generation cost per question (30 Qs)" },
    ],
    stack: "Python · FastAPI · LangGraph · PostgreSQL(pgvector, Neon) · Gemini embeddings · Claude Haiku · SSE · Docker · Railway · Next.js",
    flow: {
      caption:
        "One question's flow — LLM in three places · on a failed code check, one rewrite, then verified sentences only (fallback) · branches: refuse / no_evidence",
      steps: [
        { t: "pre_guard", s: "PII rules", kind: "code" },
        { t: "classify", s: "LLM", kind: "llm" },
        { t: "retrieve", s: "pgvector top-15", kind: "store" },
        { t: "grade", s: "LLM", kind: "llm" },
        { t: "generate", s: "LLM", kind: "llm" },
        { t: "verify", s: "code · citations · numbers", kind: "code" },
        { t: "finalize", s: "verified answer + sources", kind: "code" },
      ],
    },
  },
];

export const RESUME_EN: ResumeContent = {
  lang: "en",
  labels: {
    name: "Taehwan Jeong",
    nameAlt: "Donny",
    subtitle: "Frontend Engineer · AI-based applications",
    footer: "Taehwan Jeong · Resume · Portfolio",
    pageAria: (n) => `Page ${n}`,
    stack: "Skills",
    jobs: "Experience · Education · Certifications",
    education: "Education",
    awards: "Certifications · Awards",
    projects: "Projects",
    tech: "Tech · AI usage",
    talks: "Talks",
    portfolio: "Portfolio",
    pageRef: (n) => `p. ${n}`,
    quote: (s) => `"${s}"`,
    sourceNote: "Figures come from test records, repo docs and internal analytics · More at",
    problem: "PROBLEM",
    decision: "MY CALL",
    build: "Build",
    results: "Results",
    structure: "Architecture",
    techLine: "Tech",
    external: "External system",
  },
  contacts: CONTACTS,
  summary: [
    "Hi, I'm Taehwan Jeong, a developer who has been the commerce admin frontend lead since July 2023.",
    "Frontend is my main area, but I build what sits behind the screen to know why it works, not just that it works.",
    "These days I spend more time deciding what to build and checking the results than writing code — knowing it was built right matters as much as building it fast.",
  ].join(" "),
  stack: [
    { k: "Frontend", v: "React, TypeScript, Next.js, Vue 3 · Pinia, Tailwind · testing with Vitest, Cypress, Playwright" },
    { k: "AI tools", v: "Claude Code · Codex, Claude · Gemini API, agent workflows" },
    { k: "Infra", v: "GitLab CI, GitHub Actions, Vercel" },
    { k: "Other", v: "Python · FastAPI · LangGraph · PostgreSQL(pgvector), NestJS, Spring Boot, pytest" },
  ],
  company: {
    // TODO(태환 확인): 영문 회사명·직급 표기 — docs/portfolio-content.md 의 「셀메이트(Sellmate)」를 따랐고, 선임은 Senior Engineer 로 옮겼다
    name: "Sellmate Co., Ltd.",
    role: "Development Group · Senior Engineer",
    period: `2022.11 ~ present (${CAREER_LENGTH_EN})`,
    about:
      "On a Japan-market commerce platform (brand admin · web app · payments): commerce admin frontend lead since 2023.07, developer on the web app and checkout. 2 brands · 4 markets · 5 languages on one codebase. The new web app is used by about 94% of active users.",
  },
  lead: {
    title: "Lead role",
    period: "2023.07 –",
    lines: [
      "Onboarding, work assignment and code review for the 2 developers (frontend · backend) who joined later, plus technical decisions;",
      "the lead role covers the commerce admin; on the new web app and checkout I contribute as a developer.",
    ],
  },
  jobs: JOBS_EN,
  education: EDUCATION_EN,
  awards: AWARDS_EN,
  sideProjects: SIDE_PROJECTS_EN,
  projectTech: PROJECT_TECH_EN,
  aiSetup: {
    title: "AI in practice — running a personal skills repository",
    repo: AI_SETUP.repo,
    lines: [
      "Rules a machine can judge (no direct push to main · no force push · no git stash) moved from prompts into hooks, so they are enforced without exceptions and without spending tokens.",
      "Each role has a fixed model (judgment opus · research sonnet · tallying haiku), so simple jobs like tallying never run on an expensive model.",
      "A lint check caps the text loaded on every turn, so growing from 7 to 12 skills kept the constant cost flat (total descriptions 2,300 → 2,335 characters).",
    ],
  },
  talks: [
    {
      title: "Automating E2E tests with Claude Code",
      venue: "Internal AI practice sharing session #7 · 2026.05",
      body: "Shared a scenario method that first pins the reference app's file:line as ground truth for an E2E baseline",
    },
    {
      title: "Browser rendering and SSR · CSR",
      venue: "D², company-wide developer conference · speaker for the frontend team · 2024",
      body: "",
    },
  ],
  cases: CASES_EN,
};
