import { PROPNET } from "@/data/results";

const xSmall = (v: number) => 12 + (v - 0.5) * 652;
const x = (v: number) => 175 + (v - 0.5) * 760;

export default function PropNetChart() {
  return (
    <figure className="figure">
      <svg className="chart-large" viewBox="0 0 600 300" role="img" aria-label={`ROC-AUC by model. ${PROPNET.map((p) => `${p.model}, ${p.note}: ${p.mean} plus or minus ${p.std}`).join(". ")}.`}>
        {[0.5, 0.6, 0.7, 0.8, 0.9, 1].map((t) => (
          <g key={t}>
            <path d={`M${x(t)} 8V262`} className="chart-rule" />
            <text x={x(t)} y="286" textAnchor="middle" className="chart-axis">{t.toFixed(1)}</text>
          </g>
        ))}
        {PROPNET.map((p, i) => {
          const cy = 38 + i * 63;
          return (
            <g key={p.model} className={i === 0 ? "range range-key" : "range"}>
              <text x="0" y={cy - 1} className="num">{p.model}</text>
              <text x="0" y={cy + 18} className="chart-axis">{p.note}</text>
              <path d={`M${x(p.mean - p.std)} ${cy}H${Math.min(x(1), x(p.mean + p.std))}`} />
              <circle cx={x(p.mean)} cy={cy} r="7" />
              <text x={x(p.mean)} y={cy - 15} textAnchor="middle" className="num">{p.mean}</text>
            </g>
          );
        })}
      </svg>
      <svg className="chart-small" viewBox="0 0 350 300" aria-hidden="true">
        {[0.5, 0.75, 1].map((t) => (
          <text key={t} x={xSmall(t)} y="292" textAnchor="middle" className="chart-axis">{t}</text>
        ))}
        {PROPNET.map((p, i) => {
          const cy = 40 + i * 66;
          return (
            <g key={p.model} className={i === 0 ? "range range-key" : "range"}>
              <text x="0" y={cy - 18}><tspan className="num">{p.model}</tspan> {p.note}</text>
              <text x="350" y={cy - 18} textAnchor="end" className="num">{p.mean}</text>
              <path className="chart-rule track" d={`M${xSmall(0.5)} ${cy}H${xSmall(1)}`} />
              <path d={`M${xSmall(p.mean - p.std)} ${cy}H${Math.min(xSmall(1), xSmall(p.mean + p.std))}`} />
              <circle cx={xSmall(p.mean)} cy={cy} r="7" />
            </g>
          );
        })}
      </svg>
      <figcaption>ROC-AUC on held-out news stories: 1.0 is perfect, 0.5 is a coin flip. Bars show the spread over five training runs.</figcaption>
    </figure>
  );
}
