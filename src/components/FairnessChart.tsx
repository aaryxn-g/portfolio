import { FAIRNESS } from "@/data/results";

const y = (v: number) => 30 + (95 - v) * 4.6;
// Two labels on the right would touch; move them apart slightly.
const NUDGE: Record<string, number> = { Caucasian: -5, Asian: 6 };

export default function FairnessChart() {
  return (
    <figure className="figure">
      <svg className="chart-large" viewBox="0 0 600 410" role="img" aria-label={`Accuracy by group before and after retraining. ${FAIRNESS.map((f) => `${f.group}: ${f.before.toFixed(1)}% to ${f.after.toFixed(1)}%`).join(". ")}.`}>
        <path d="M190 20V376M412 20V376" className="chart-rule" />
        {FAIRNESS.map((f) => {
          const key = f.group === "African American";
          return (
            <g key={f.group} className={key ? "slope slope-key" : "slope"}>
              <path d={`M190 ${y(f.before)}L412 ${y(f.after)}`} />
              <circle cx="190" cy={y(f.before)} r="5" />
              <circle cx="412" cy={y(f.after)} r="5" />
              <text x="176" y={y(f.before) + 5} textAnchor="end">{f.group} <tspan className="num">{Math.round(f.before)}%</tspan></text>
              <text x="426" y={y(f.after) + 5 + (NUDGE[f.group] ?? 0)}><tspan className="num">{Math.round(f.after)}%</tspan> {f.group}</text>
            </g>
          );
        })}
        <text x="190" y="400" textAnchor="middle" className="chart-axis">Standard training</text>
        <text x="412" y="400" textAnchor="middle" className="chart-axis">Fairness-aware training</text>
      </svg>
      <svg className="chart-small" viewBox="0 0 350 410" aria-hidden="true">
        <path d="M44 20V376M174 20V376" className="chart-rule" />
        {FAIRNESS.map((f) => (
          <g key={f.group} className={f.group === "African American" ? "slope slope-key" : "slope"}>
            <path d={`M44 ${y(f.before)}L174 ${y(f.after)}`} />
            <circle cx="44" cy={y(f.before)} r="5" />
            <circle cx="174" cy={y(f.after)} r="5" />
            <text x="34" y={y(f.before) + 5} textAnchor="end" className="num">{Math.round(f.before)}%</text>
            <text x="186" y={y(f.after) + 5 + (NUDGE[f.group] ?? 0)}><tspan className="num">{Math.round(f.after)}%</tspan> {f.group}</text>
          </g>
        ))}
        <text x="0" y="400" className="chart-axis">Standard</text>
        <text x="174" y="400" textAnchor="middle" className="chart-axis">Fairness-aware</text>
      </svg>
      <figcaption>Accuracy for each group in the UTKFace test set. Group names are the ones the dataset uses.</figcaption>
    </figure>
  );
}
