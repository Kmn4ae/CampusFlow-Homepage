import type { ReactNode } from "react";
import LedgerPreview from "@/components/LedgerPreview";
import Sign from "@/components/Sign";

const CONTACT_EMAIL = "contact.km4brothers@gmail.com";
const WRAP = "mx-auto max-w-[90rem] px-6 lg:px-12";

const PRINCIPLES: { title: string; body: string; example: ReactNode }[] = [
  {
    title: "필요 없는 정보는 남기지 않습니다",
    body: "은행 거래내역 파일은 읽기만 하고 저장하지 않습니다. 계좌번호는 가져오지 않습니다.",
    example: (
      <>
        <span>계좌번호</span>
        <span role="img" aria-label="가려짐" className="h-6 w-40 bg-ink" />
      </>
    ),
  },
  {
    title: "확인한 것만 반영합니다",
    body: "기계가 읽은 값도 사람이 확인합니다. 담당 임원이 승인한 거래만 장부 합계에 들어갑니다.",
    example: (
      <>
        <span>개강총회 다과</span>
        <span className="-rotate-6 border-2 border-stamp px-3 py-1 font-bold text-stamp">승인</span>
      </>
    ),
  },
  {
    title: "공개하기 전에 사람을 가립니다",
    body: "학우에게 공개하는 결산 자료에는 학생 개인정보가 들어가지 않습니다.",
    example: (
      <>
        <span className="flex items-center gap-2">
          <span role="img" aria-label="이름 가려짐" className="h-6 w-16 bg-ink" />
          학생회비
        </span>
        <span>30,000원</span>
      </>
    ),
  },
  {
    title: "다음 사람까지 생각합니다",
    body: "한 해를 마감하면 남은 돈이 다음 해 장부의 이월금으로 넘어갑니다.",
    example: (
      <>
        <span>2027년 이월금</span>
        <span>1,155,500원</span>
      </>
    ),
  },
];

const FEATURES = [
  { title: "영수증", body: "사진이나 PDF를 올리면 금액, 날짜, 지급처를 읽어 거래 작성 칸을 채웁니다." },
  { title: "승인", body: "거래는 확인과 승인 단계를 거치고, 누가 언제 처리했는지 남습니다." },
  { title: "은행 대조", body: "KB국민은행 거래내역 PDF를 읽어 장부와 맞춰 봅니다." },
  { title: "결산", body: "엑셀과 PDF 결산 자료를 내려받습니다." },
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-20 bg-white font-medium text-ink focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:px-5 focus:py-3"
      >
        본문으로 건너뛰기
      </a>

      <header className="bg-ink text-white">
        <div className={`${WRAP} flex h-20 items-center justify-between gap-4`}>
          <span translate="no" className="whitespace-nowrap font-bold">KM4 BROTHERS</span>
          <nav aria-label="주 메뉴" className="flex gap-5 text-sm text-on-ink-muted sm:gap-8">
            <a href="#company" className="py-3 transition-colors hover:text-white">회사</a>
            <a href="#product" className="py-3 transition-colors hover:text-white">제품</a>
            <a href="#contact" className="py-3 transition-colors hover:text-white">문의</a>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="bg-ink text-white">
          <div className={`${WRAP} flex flex-col justify-between gap-12 pb-16 pt-4 lg:min-h-[calc(100svh-5rem)] lg:pb-12`}>
            <Sign rows={["KM4", "BRO", "THERS"]} width={600} rowHeight={210} stroke={44} className="w-full sm:hidden" />
            <Sign
              rows={["KM4", "BROTHERS"]}
              width={1344}
              rowHeight={195}
              stroke={44}
              className="hidden w-full sm:block lg:max-h-[max(16rem,calc(100svh-20rem))]"
            />
            <div className="grid items-end gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-12">
              <h1 className="text-4xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl sm:leading-tight [@media(min-width:80rem)_and_(min-height:52rem)]:text-6xl [@media(min-width:80rem)_and_(min-height:52rem)]:leading-tight">
                정형화시킬 수 있는 기술을 제공하는 소프트웨어 기업입니다
              </h1>
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-sm leading-relaxed text-on-ink-muted">
                  지금은 학생회 회계 서비스 CampusFlow를 만들고 있습니다.
                </p>
                <a
                  href="#product"
                  className="inline-flex h-12 shrink-0 items-center bg-white px-5 font-medium text-ink transition-colors hover:bg-line"
                >
                  제품 보기
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="company" className="bg-paper">
          <div className={`${WRAP} py-24 lg:py-40`}>
            <h2 className="max-w-4xl text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-5xl sm:leading-tight">
              사람이 바뀌어도 기록은 이어져야 합니다
            </h2>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-ink-muted lg:ml-auto lg:mt-16 lg:text-xl lg:leading-relaxed">
              학생회는 해마다 임원이 바뀌고, 돈의 기록은 그때마다 끊기기 쉽습니다. KM4&nbsp;BROTHERS는 그 기록이 다음 해로 이어지게 하려고 CampusFlow를 설계하고 개발합니다.
            </p>
          </div>

          <div className={`${WRAP} pb-24 lg:pb-40`}>
            <h2 className="text-2xl font-bold">만들 때 지키는 것</h2>
            <ul className="mt-8 border-t-2 border-ink">
              {PRINCIPLES.map(({ title, body, example }) => (
                <li key={title} className="grid gap-4 border-b border-line py-8 lg:grid-cols-[1.2fr_1fr_22rem] lg:items-center lg:gap-12 lg:py-10">
                  <h3 className="text-2xl font-bold leading-snug tracking-[-0.01em] lg:text-3xl lg:leading-snug">{title}</h3>
                  <p className="max-w-md leading-relaxed text-ink-muted">{body}</p>
                  <div className="mt-2 flex h-20 items-center justify-between gap-4 bg-wash px-5 tabular-nums lg:mt-0">{example}</div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-muted">표시와 금액은 이해를 돕기 위한 예시입니다.</p>
          </div>
        </section>

        <section id="product" className="bg-wash">
          <div className={`${WRAP} py-24 lg:py-32`}>
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div>
                <h2 translate="no" className="text-5xl font-bold tracking-[-0.03em] sm:text-7xl">CampusFlow</h2>
                <p className="mt-6 max-w-md text-xl font-medium leading-relaxed">학생회 장부를 영수증부터 결산까지 잇는 회계 서비스</p>
                <p className="mt-4 max-w-md leading-relaxed text-ink-muted">
                  학생회비, 행사, 예산도 같은 장부에서 관리합니다. 지금 출시를 준비하고 있습니다.
                </p>
              </div>
              <LedgerPreview />
            </div>
            <dl className="mt-20 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map(({ title, body }) => (
                <div key={title} className="border-t-2 border-ink pt-4">
                  <dt className="text-lg font-bold">{title}</dt>
                  <dd className="mt-2 leading-relaxed text-ink-muted">{body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="contact" className="bg-ink text-white">
          <div className={`${WRAP} py-24 lg:py-40`}>
            <h2 className="text-2xl font-bold">문의</h2>
            <p className="mt-4 leading-relaxed text-on-ink-muted">회사와 제품에 대한 이야기는 메일로 보내 주세요.</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              translate="no"
              className="mt-10 inline-block text-[clamp(1.25rem,5.4vw,4.75rem)] font-bold leading-tight tracking-[-0.03em] underline decoration-stamp decoration-[0.08em] underline-offset-[0.2em] transition-colors hover:text-on-ink-muted"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-sm text-on-ink-muted">
        <div className={`${WRAP} py-8`}>
          © 2026 <span translate="no">KM4 BROTHERS</span>. All rights reserved.
        </div>
      </footer>
    </>
  );
}
