import type { Metadata } from "next";
import { RESUME_EN } from "../../../_site/resume-en";
import { ResumeView } from "../../../_site/resume-view";

/* 영문 이력서 — 한글본(/resume)과 같은 화면 · 같은 사실. 검색엔진에는 노출하지 않는다 */
export const metadata: Metadata = {
  title: "Resume · Portfolio",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

/** /resume/en — 인쇄하면 A4 (2 + 포트폴리오 수)쪽 */
export default function ResumeEnPage() {
  return <ResumeView r={RESUME_EN} />;
}
