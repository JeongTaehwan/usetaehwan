import type { Metadata } from "next";
import { RESUME_KO } from "../../_site/resume";
import { ResumeView } from "../../_site/resume-view";

/* 지원서 첨부용 인쇄 페이지 — 검색엔진에는 노출하지 않는다. 영문본은 /resume/en */
export const metadata: Metadata = {
  title: "정태환 이력서 · 포트폴리오",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

/** /resume — 화면에서는 종이 미리보기, 인쇄하면 A4 (2 + 포트폴리오 수)쪽 */
export default function ResumePage() {
  return <ResumeView r={RESUME_KO} />;
}
