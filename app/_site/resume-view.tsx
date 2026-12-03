import { Fragment } from "react";
import { anchors } from "./anchors";
import { SITE_URL, type Case, type FlowNode, type FlowStep, type Job, type ResumeContent, type ResumeLabels } from "./resume";

/* 이력서 · 포트폴리오 화면 — 한글본(/resume)과 영문본(/resume/en)이 같은 화면에 원고만 바꿔 넣는다 */

/** "**굵게**" 표기만 해석한다 */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="r-strong">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function Sheet({
  page,
  total,
  t,
  id,
  className,
  children,
}: {
  page: number;
  total: number;
  t: ResumeLabels;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`sheet ${className ?? ""}`} aria-label={t.pageAria(page)}>
      {children}
      <footer className="sheet-foot">
        <span>{t.footer}</span>
        <span>
          {page} / {total}
        </span>
      </footer>
    </section>
  );
}

function Label({
  id,
  children,
  className,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2 id={id} className={`r-label ${className ?? ""}`}>
      {children}
    </h2>
  );
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="r-link" target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

/* ───────── 1쪽 이력서 · 2쪽 프로젝트 ───────── */

/** 「경력 · 학력 · 자격」 안의 작은 제목 */
function Sub({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h3 className={`text-[9pt] font-bold tracking-[0.04em] text-mute ${className ?? ""}`}>{children}</h3>;
}

const dot =
  "relative text-ink-2 before:absolute before:top-[0.72em] before:-left-3 before:h-[3px] before:w-[3px] before:rounded-full before:bg-mute";

function Jobs({ jobs }: { jobs: Job[] }) {
  return (
    <ol data-jobs className="mt-1.5 flex flex-col gap-1.5">
      {jobs.map((j, i) => (
        <li key={j.title}>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-bold">
              <span className="mr-1.5 text-[var(--brick)]">{i + 1}</span>
              {j.title}
            </h3>
            <p className="shrink-0 text-[9pt] text-mute">{j.period}</p>
          </div>
          <ul className="mt-0.5 flex flex-col gap-0.5 pl-4">
            {j.lines.map((l) => (
              <li key={l} className={dot}>
                <Rich text={l} />
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function ResumeFirst({ r, total }: { r: ResumeContent; total: number }) {
  const t = r.labels;
  return (
    <Sheet page={1} total={total} t={t}>
      <header className="flex items-end justify-between gap-6 border-b-2 border-[var(--brick)] pb-3">
        <div>
          <h1 className="text-[24pt] leading-none font-bold tracking-[-0.02em]">
            {t.name}{" "}
            <span className="text-[13pt] font-medium text-mute">{t.nameAlt}</span>
          </h1>
          <p className="mt-2 text-[11pt] font-medium text-ink-2">{t.subtitle}</p>
        </div>
        <ul className="flex flex-col items-end gap-0.5 text-[9.5pt]">
          {r.contacts.map((c) => (
            <li key={c.href}>
              <Ext href={c.href}>{c.label}</Ext>
            </li>
          ))}
        </ul>
      </header>

      <p id={anchors.resume.summary} className="mt-3 text-ink-2">
        {r.summary}
      </p>

      <Label id={anchors.resume.stack} className="mt-3">
        {t.stack}
      </Label>
      <dl className="mt-1.5 grid grid-cols-[4.2rem_minmax(0,1fr)] gap-x-3">
        {r.stack.map((s) => (
          <div key={s.k} className="contents">
            <dt className="font-bold text-ink">{s.k}</dt>
            <dd className="text-ink-2">{s.v}</dd>
          </div>
        ))}
      </dl>

      <Label id={anchors.resume.jobs} className="mt-3">
        {t.jobs}
      </Label>
      <div className="mt-2 flex items-baseline justify-between gap-4">
        <p className="text-[11pt] font-bold">
          {r.company.name}{" "}
          <span className="font-medium text-ink-2">· {r.company.role}</span>
        </p>
        <p className="shrink-0 text-[9.5pt] text-mute">{r.company.period}</p>
      </div>
      <p className="mt-0.5 text-ink-2">{r.company.about}</p>

      {/* 리드 역할 — 경력 목록보다 먼저 */}
      <div id={anchors.resume.lead} className="mt-1.5 grid grid-cols-[4.2rem_minmax(0,1fr)] gap-x-3 border-t border-line pt-1.5">
        <p className="font-bold text-ink">{r.lead.title}</p>
        <p className="text-ink-2">
          <span className="text-mute">{r.lead.period} </span>
          {r.lead.lines.join(" ")}
        </p>
      </div>

      <Jobs jobs={r.jobs} />

      <div className="mt-2 grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-x-6">
        <div id={anchors.resume.education}>
          <Sub>{t.education}</Sub>
          <ul className="mt-0.5 flex flex-col gap-0.5">
            {r.education.map((e) => (
              <li key={e.name}>
                <p className="flex items-baseline justify-between gap-3">
                  <span className="font-medium">{e.name}</span>
                  <span className="shrink-0 text-[9pt] text-mute">{e.period.split(" ~ ")[1]}</span>
                </p>
                {e.note && <p className="text-[9pt] text-mute">{e.note}</p>}
              </li>
            ))}
            {r.military && (
              <li className="flex items-baseline justify-between gap-3">
                <span className="font-medium">{r.military.label}</span>
                <span className="shrink-0 text-[9pt] text-mute">{r.military.value}</span>
              </li>
            )}
          </ul>
        </div>
        <div id={anchors.resume.awards}>
          <Sub>{t.awards}</Sub>
          <ul className="mt-0.5 flex flex-col gap-0.5">
            {r.awards.map((a) => (
              <li key={a.name} className="flex items-baseline justify-between gap-3">
                <span className="font-medium">
                  {a.name}
                  {a.note && <span className="font-normal text-mute"> · {a.note}</span>}
                </span>
                <span className="shrink-0 text-[9pt] text-mute">{a.period}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Sheet>
  );
}

function ResumeSecond({ r, total }: { r: ResumeContent; total: number }) {
  const t = r.labels;
  return (
    <Sheet page={2} total={total} t={t}>
      <Label id={anchors.resume.projects}>{t.projects}</Label>
      <ul className="mt-2 flex flex-col gap-2">
        {r.sideProjects.map((p) => (
          <li key={p.slug}>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-bold">{p.name}</h3>
              <p className="shrink-0 text-[9pt] text-mute">
                {p.period}
                {p.live && (
                  <>
                    {" · "}
                    <Ext href={p.live}>Live</Ext>
                  </>
                )}
                {p.href && (
                  <>
                    {" · "}
                    <Ext href={p.href}>GitHub</Ext>
                  </>
                )}
              </p>
            </div>
            <p className="mt-0.5 text-ink-2">
              {p.hook}
              {p.stat && (
                <span className="ml-1.5 whitespace-nowrap">
                  <strong className="r-strong">{p.stat.value}</strong>
                  <span className="text-[9pt] text-mute"> {p.stat.label}</span>
                </span>
              )}
            </p>
          </li>
        ))}
      </ul>

      <Label id={anchors.resume.tech} className="mt-4">
        {t.tech}
      </Label>
      <dl className="mt-2 grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-3 gap-y-0.5 text-[9pt] leading-[1.55]">
        {r.projectTech.map((p) => (
          <div key={p.name} className="contents">
            <dt className="font-bold text-ink">{p.name}</dt>
            <dd className="text-ink-2">
              {p.stack}
              {p.ai && <span className="text-mute"> — AI: {p.ai}</span>}
            </dd>
          </div>
        ))}
      </dl>

      <aside id={anchors.resume.aiSetup} className="mt-3 rounded-lg border border-[var(--brick)] bg-[var(--brick-soft)] px-4 py-2.5">
        <p className="flex items-baseline justify-between gap-4">
          <span className="text-[9pt] font-bold tracking-[0.04em] text-[var(--brick)]">{r.aiSetup.title}</span>
          <span className="text-[9pt]">
            <Ext href={r.aiSetup.repo.href}>{r.aiSetup.repo.label}</Ext>
          </span>
        </p>
        <ul className="mt-1 flex flex-col gap-0.5 pl-4">
          {r.aiSetup.lines.map((l) => (
            <li key={l} className={dot}>
              {l}
            </li>
          ))}
        </ul>
      </aside>

      <div id={anchors.resume.talks} className="mt-3">
        <Sub>{t.talks}</Sub>
        <ul className="mt-0.5 flex flex-col gap-0.5">
          {r.talks.map((k) => (
            <li key={k.title}>
              <span className="font-bold">{t.quote(k.title)}</span>
              <span className="text-[9pt] text-mute"> · {k.venue}</span>
              {k.body && <span className="text-ink-2"> — {k.body}</span>}
            </li>
          ))}
        </ul>
      </div>

      <Label className="mt-4">{t.portfolio}</Label>
      <ol className="mt-1 flex flex-col gap-0.5">
        {r.cases.map((c, i) => (
          <li key={c.slug} className="flex items-baseline gap-2">
            <span className="shrink-0 font-bold text-[var(--brick)]">{c.no}</span>
            <span className="font-bold">{c.title}</span>
            <span className="text-ink-2">— {c.tagline}</span>
            <span className="ml-auto shrink-0 text-[9pt] text-mute">{t.pageRef(i + 3)}</span>
          </li>
        ))}
      </ol>
      <p className="mt-1 text-[9pt] text-mute">
        {t.sourceNote} <Ext href={SITE_URL}>usetaehwan.page</Ext>
      </p>
    </Sheet>
  );
}

/* ───────── 3쪽~ 포트폴리오 ───────── */

function Node({ n }: { n: FlowNode }) {
  return (
    <div className="flow-node" data-kind={n.kind ?? "code"}>
      <b>{n.t}</b>
      {n.s && <span>{n.s}</span>}
    </div>
  );
}

function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <div className="flow">
      {steps.map((st, i) => (
        <span key={i} className="flow-step">
          {i > 0 && (
            <span className="flow-arrow" aria-hidden>
              →
            </span>
          )}
          {Array.isArray(st) ? (
            <span className="flow-par">
              {st.map((n) => (
                <Node key={n.t} n={n} />
              ))}
            </span>
          ) : (
            <Node n={st} />
          )}
        </span>
      ))}
    </div>
  );
}

function CasePage({ c, page, total, t }: { c: Case; page: number; total: number; t: ResumeLabels }) {
  const kinds = new Set(c.flow.steps.flat().map((n) => n.kind));
  const gap = c.dense ? "mt-4" : "mt-5";
  return (
    <Sheet page={page} total={total} t={t} id={anchors.resume.case(c.slug)} className="sheet-case">
      <header className="border-b-2 border-[var(--brick)] pb-3">
        <div className="flex items-baseline justify-between gap-4 text-[9pt] text-mute">
          <span>
            <span className="font-bold text-[var(--brick)]">
              PORTFOLIO {c.no}
            </span>{" "}
            · {c.kind}
          </span>
          <span>
            {c.meta}
            {c.links?.map((l) => (
              <Fragment key={l.href}>
                {" · "}
                <Ext href={l.href}>{l.label}</Ext>
              </Fragment>
            ))}
          </span>
        </div>
        <h1 className="mt-1.5 text-[19pt] leading-tight font-bold tracking-[-0.02em]">
          {c.title}
        </h1>
        <p className="mt-1 text-[11pt] font-medium text-ink-2">{c.tagline}</p>
      </header>

      <div className={`${gap} grid grid-cols-2 gap-3`}>
        <div className="rounded-lg border border-line px-4 py-3.5">
          <p className="text-[9pt] font-bold tracking-[0.06em] text-mute">
            {t.problem}
          </p>
          <p className="mt-1 text-ink-2">{c.problem}</p>
        </div>
        <div className="rounded-lg border border-[var(--brick)] px-4 py-3.5">
          <p className="text-[9pt] font-bold tracking-[0.06em] text-[var(--brick)]">
            {t.decision}
          </p>
          <p className="mt-1 text-ink">{c.decision}</p>
        </div>
      </div>

      <Label className={gap}>{t.build}</Label>
      <ul className="mt-2.5 flex flex-col gap-1.5">
        {c.build.map((b) => (
          <li
            key={b}
            className="relative pl-4 text-ink-2 before:absolute before:top-[0.72em] before:left-1 before:h-[3px] before:w-[3px] before:rounded-full before:bg-[var(--brick)]"
          >
            {b}
          </li>
        ))}
      </ul>

      <Label className={gap}>{t.results}</Label>
      <dl className="mt-2.5 grid grid-cols-4 gap-px overflow-hidden rounded-lg border border-line bg-line">
        {c.results.map((res) => (
          <div key={res.l} className="flex flex-col bg-white px-3.5 py-3">
            <dd className="text-[14pt] leading-tight font-bold tracking-[-0.01em] text-ink">
              {res.v}
            </dd>
            <dt className="mt-1 text-[9.5pt] leading-[1.45] text-mute">{res.l}</dt>
          </div>
        ))}
      </dl>

      <Label className={gap}>{t.structure}</Label>
      <figure className="mt-2.5 rounded-lg bg-hover px-4 py-4">
        <Flow steps={c.flow.steps} />
        <figcaption className="mt-3 text-[9pt] text-mute">
          {c.flow.caption}
          {kinds.has("llm") && (
            <span className="ml-2 inline-flex items-center gap-1">
              <span
                className="inline-block h-2 w-2 rounded-sm border border-[var(--brick)] bg-[var(--brick-soft)]"
                aria-hidden
              />{" "}
              LLM
            </span>
          )}
          {kinds.has("ext") && (
            <span className="ml-2 inline-flex items-center gap-1">
              <span
                className="inline-block h-2 w-2 rounded-sm border border-dashed border-line-2"
                aria-hidden
              />{" "}
              {t.external}
            </span>
          )}
        </figcaption>
      </figure>

      <p className={`${gap} text-ink-2`}>
        <span className="font-bold text-ink">{t.techLine} · </span>
        {c.stack}
      </p>
    </Sheet>
  );
}

/** 화면에서는 종이 미리보기, 인쇄하면 A4 (2 + 포트폴리오 수)쪽 */
export function ResumeView({ r }: { r: ResumeContent }) {
  const total = 2 + r.cases.length;
  return (
    <main className="resume" lang={r.lang}>
      <ResumeFirst r={r} total={total} />
      <ResumeSecond r={r} total={total} />
      {r.cases.map((c, i) => (
        <CasePage key={c.slug} c={c} page={i + 3} total={total} t={r.labels} />
      ))}
    </main>
  );
}
