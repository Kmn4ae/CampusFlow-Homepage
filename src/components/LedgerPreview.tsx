const RECEIPT = [
  ["생수 40개", "16,000"],
  ["과자 모둠 5개", "24,500"],
  ["종이컵 4줄", "8,000"],
];

const ROWS = [
  { date: "3.04", name: "전년도 이월금", amount: "+1,240,000" },
  { date: "3.06", name: "개강총회 다과", amount: "−48,500", fromReceipt: true },
  { date: "3.09", name: "학생회비", amount: "+30,000" },
  { date: "3.11", name: "현수막 제작", amount: "−66,000" },
];

/** 영수증 한 장이 장부 한 줄이 되는 모습. 숫자는 모두 예시이고 합계가 서로 맞는다. */
export default function LedgerPreview() {
  return (
    <figure>
      <div className="sm:pl-24">
        <div className="relative z-10 w-56 -rotate-2 bg-paper px-5 py-5 text-xs shadow-[0_8px_24px_rgb(23_32_27/0.12)] sm:-ml-24">
          <p className="text-center text-sm font-medium">영수증</p>
          <dl className="mt-3 space-y-1 border-t border-dashed border-ink-muted pt-3 tabular-nums">
            {RECEIPT.map(([name, price]) => (
              <div key={name} className="flex justify-between">
                <dt>{name}</dt>
                <dd>{price}</dd>
              </div>
            ))}
            <div className="mt-3 flex justify-between border-t border-dashed border-ink-muted pt-3 text-sm font-bold">
              <dt>합계</dt>
              <dd>48,500</dd>
            </div>
          </dl>
        </div>

        <div className="-mt-8 rounded-xl border border-line bg-paper px-4 pb-4 pt-14 sm:px-6 sm:pb-6">
          <table className="w-full text-sm tabular-nums">
            <caption className="sr-only">학생회 장부 예시</caption>
            <thead className="text-left text-xs text-ink-muted">
              <tr className="border-b border-ledger">
                <th className="w-14 py-2 pl-2 font-medium">날짜</th>
                <th className="py-2 font-medium">내용</th>
                <th className="py-2 pr-2 text-right font-medium">금액(원)</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.date} className={`h-12 border-b border-line ${row.fromReceipt ? "bg-ledger-soft font-medium" : ""}`}>
                  <td className="pl-2 text-ink-muted">{row.date}</td>
                  <td>
                    <span className="flex items-center gap-2">
                      {row.name}
                      {row.fromReceipt && (
                        <span className="grid size-9 shrink-0 -rotate-12 place-items-center rounded-full border-2 border-stamp text-xs font-bold text-stamp">
                          승인
                        </span>
                      )}
                    </span>
                  </td>
                  <td className="pr-2 text-right">{row.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <dl className="mt-4 grid grid-cols-3 gap-2 px-2 text-xs tabular-nums sm:text-sm">
            <div>
              <dt className="text-ink-muted">장부 잔액</dt>
              <dd className="mt-1">1,155,500원</dd>
            </div>
            <div>
              <dt className="text-ink-muted">은행 잔액</dt>
              <dd className="mt-1">1,155,500원</dd>
            </div>
            <div className="text-right">
              <dt className="text-ink-muted">차액</dt>
              <dd className="mt-1 font-bold text-ledger">0원</dd>
            </div>
          </dl>
        </div>
      </div>
      <figcaption className="mt-3 text-right text-xs text-ink-muted">이해를 돕기 위한 예시이며 실제 화면과 다릅니다.</figcaption>
    </figure>
  );
}
