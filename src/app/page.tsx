import LedgerPreview from "@/components/LedgerPreview";

const CONTACT_EMAIL = "contact.km4brothers@gmail.com";

const FEATURES = [
  { title: "영수증", body: "사진이나 PDF를 올리면 금액, 날짜, 지급처를 읽어 거래 작성 칸을 채웁니다." },
  { title: "승인", body: "작성한 거래는 담당 임원의 승인을 거쳐 장부에 반영됩니다." },
  { title: "은행 대조", body: "KB국민은행 거래내역 PDF를 읽어 장부와 맞춰 봅니다. 계좌번호는 가져오지 않습니다." },
  { title: "결산", body: "엑셀과 PDF 결산 자료를 내려받습니다. 학우 공개용에는 학생 개인정보가 들어가지 않습니다." },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 lg:px-8">
      <a
        href="#main"
        className="sr-only z-20 rounded-lg bg-ledger font-medium text-white focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:px-5 focus:py-3"
      >
        본문으로 건너뛰기
      </a>
      <header className="flex h-20 items-center justify-between gap-4">
        <span translate="no" className="whitespace-nowrap font-bold">KM4 BROTHERS</span>
        <nav aria-label="주 메뉴" className="flex gap-4 text-sm text-ink-muted sm:gap-8">
          <a href="#campusflow" translate="no" className="py-3 transition-colors hover:text-ink">CampusFlow</a>
          <a href="#company" className="py-3 transition-colors hover:text-ink">회사</a>
          <a href="#contact" className="py-3 transition-colors hover:text-ink">문의</a>
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="grid items-center gap-16 pb-24 pt-12 lg:min-h-[min(calc(100svh-5rem),48rem)] lg:grid-cols-[1fr_1.1fr] lg:pt-0">
          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-[-0.02em] sm:text-5xl sm:leading-tight">
              학생회 장부를 영수증부터 결산까지 잇습니다
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">
              KM4 BROTHERS는 학생회 회계 서비스 CampusFlow를 만듭니다. 지금 출시를 준비하고 있습니다.
            </p>
            <a
              href="#campusflow"
              className="mt-8 inline-flex h-12 items-center rounded-lg bg-ledger px-5 font-medium text-white transition-colors hover:bg-ledger-deep"
            >
              CampusFlow 살펴보기
            </a>
          </div>
          <LedgerPreview />
        </section>

        <section id="campusflow" className="grid gap-12 border-t border-ledger py-24 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-3xl font-bold leading-snug tracking-[-0.01em]">흩어진 회계 업무를 한 장부에서</h2>
            <p className="mt-4 max-w-sm leading-relaxed text-ink-muted">
              CampusFlow는 학생회비, 행사, 예산도 같은 장부에서 관리합니다.
            </p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {FEATURES.map(({ title, body }) => (
              <div key={title} className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr]">
                <dt className="font-bold">{title}</dt>
                <dd className="leading-relaxed text-ink-muted">{body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="company" className="grid gap-4 border-t border-ledger py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
          <h2 className="text-3xl font-bold leading-snug tracking-[-0.01em]">회사</h2>
          <p className="max-w-xl text-lg leading-relaxed">
            KM4 BROTHERS는 CampusFlow를 직접 설계하고 개발합니다. 학생회 임원이 바뀌어도 돈의 기록이 다음 해로 이어지게 하는 것이 목표입니다.
          </p>
        </section>

        <section id="contact" className="grid gap-4 border-t border-ledger py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
          <h2 className="text-3xl font-bold leading-snug tracking-[-0.01em]">문의</h2>
          <div>
            <p className="text-lg leading-relaxed">CampusFlow 도입이 궁금하면 메일을 보내 주세요.</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              translate="no"
              className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-ledger px-5 font-medium text-white transition-colors hover:bg-ledger-deep"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8 text-sm text-ink-muted">© 2026 <span translate="no">KM4 BROTHERS</span>. All rights reserved.</footer>
    </div>
  );
}
