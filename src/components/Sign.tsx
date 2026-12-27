const GAP = 20;

/** 글자 하나를 w×h 상자에 굵기 s의 획으로 그린다. 상자 밖으로 나간 획은 안쪽 svg가 잘라 낸다. */
function strokes(char: string, w: number, h: number, s: number): string {
  const [l, t, r, b, x, m] = [s / 2, s / 2, w - s / 2, h - s / 2, w / 2, h / 2];
  const c = s * 0.4; // 모서리를 깎는 길이
  const bowl = `M${l} ${t}H${r - c}L${r} ${t + c}V${m - c}L${r - c} ${m}H${l}`;
  const paths: Record<string, string> = {
    K: `M${l} 0V${h}M${2 * w - l} ${-m}L${l} ${m}M${l} ${m}L${2 * w - l} ${h + m}`,
    M: `M${l} ${h}V0M${r} ${h}V0M${l} 0L${x} ${h * 0.72}L${r} 0`,
    "4": `M${w * 0.74} ${h}V${t}L${l} ${h * 0.68}H${w}`,
    B: `${bowl}M${r - c} ${m}L${r} ${m + c}V${b - c}L${r - c} ${b}H${l}M${l} 0V${h}`,
    R: `${bowl}M${r - c} ${m}L${r} ${m + c}V${h}M${l} 0V${h}`,
    O: `M${l + c} ${t}H${r - c}L${r} ${t + c}V${b - c}L${r - c} ${b}H${l + c}L${l} ${b - c}V${t + c}Z`,
    T: `M0 ${t}H${w}M${x} 0V${h}`,
    H: `M${l} 0V${h}M${r} 0V${h}M0 ${m}H${w}`,
    E: `M${l} 0V${h}M0 ${t}H${w}M0 ${m}H${w * 0.92}M0 ${b}H${w}`,
    S: `M${w} ${t}H${l + c}L${l} ${t + c}V${m - c}L${l + c} ${m}H${r - c}L${r} ${m + c}V${b - c}L${r - c} ${b}H0`,
  };
  return paths[char];
}

type SignProps = { rows: string[]; width: number; rowHeight: number; stroke: number; className?: string };

/** 회사 이름 간판. 줄마다 글자 폭을 늘려 양 끝을 맞춘다. 읽는 이름은 머리글에 따로 있다. */
export default function Sign({ rows, width, rowHeight: h, stroke, className }: SignProps) {
  return (
    <svg viewBox={`0 0 ${width} ${rows.length * (h + GAP) - GAP}`} preserveAspectRatio="xMinYMin" aria-hidden="true" className={className}>
      {rows.map((row, y) => {
        const w = (width - GAP * (row.length - 1)) / row.length;
        const before = rows.slice(0, y).join("").length;
        return [...row].map((char, i) => (
          <svg key={`${y}-${i}`} x={i * (w + GAP)} y={y * (h + GAP)} width={w} height={h}>
            {char === "4" && (
              <path d={`M${w * 0.74} ${stroke / 2}L${stroke / 2} ${h * 0.68}H${w * 0.74}Z`} className="fill-stamp" />
            )}
            <path
              d={strokes(char, w, h, stroke)}
              strokeWidth={stroke}
              strokeMiterlimit={10}
              className="sign-letter fill-none stroke-white"
              style={{ animationDelay: `${(before + i) * 60}ms` }}
            />
          </svg>
        ));
      })}
    </svg>
  );
}
