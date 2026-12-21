import { pautaliaResults as results } from "@/content/proof/pautalia";
import type { Locale } from "@/content/icp/registry";
import "./pautalia-results.css";

export function PautaliaResults({ locale = "en" }: { locale?: Locale }) {
  const bg = locale === "bg";
  const number = new Intl.NumberFormat(bg ? "bg-BG" : "en-GB");
  const metrics = [
    { value: `${number.format(results.pageViewsLowerBound)}+`, label: bg ? "преглеждания" : "views" },
    { value: `${results.conversionPercent}%`, label: bg ? "конверсия" : "conversion" },
    { value: bg ? "Десетки" : "Tens of", label: bg ? "запитвания" : "inquiries" },
  ];
  return <div className="pautalia-results">
    <dl className="pautalia-results-metrics">{metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
  </div>;
}
