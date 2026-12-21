import { ArrowIcon } from "@/components/site/arrow-icon";
import Image from "next/image";
import type { IcpProfile, Locale } from "@/content/icp/registry";
export function SolutionVisual({ profile, locale }: { profile: IcpProfile; locale: Locale }) {
  const { visual } = profile.copy[locale];
  const bg = locale === "bg";
  if (profile.id === "property-developers") return <figure className="icp-property-visual">
    <div className="icp-property-photo"><Image src="/work/pautalia-exterior.jpg" alt={bg ? "Архитектурно представяне на Pautalia Residence от съществуващото портфолио" : "Architectural presentation of Pautalia Residence from the existing portfolio"} width={1600} height={1000} sizes="(max-width: 900px) 100vw, 48vw" priority /></div>
    <div className="icp-property-caption"><span className="icp-small-label">{bg ? "От портфолиото" : "From the portfolio"}</span><h2>{visual.title}</h2><p>{visual.detail}</p></div>
    <ol className="icp-visual-steps">{visual.steps.map((step, i) => <li key={step}><span>0{i + 1}</span>{step}</li>)}</ol>
  </figure>;
  return <figure className={`icp-concept icp-concept-${profile.id}`}>
    <div className="icp-concept-top"><span className="icp-small-label">{bg ? "Илюстративна концепция" : "Illustrative concept"}</span><span aria-hidden="true" className="icp-pulse"><ArrowIcon /></span></div>
    <h2>{visual.title}</h2>
    {profile.id === "real-estate" ? <div className="icp-listing-drawing" aria-hidden="true"><div className="icp-building"><i /><i /><i /><i /><i /><i /></div><div><span>{bg ? "Имот" : "Property"}</span><ArrowIcon direction="right" /><span>{bg ? "Брокер" : "Agent"}</span></div></div> : null}
    {profile.id === "hospitality" ? <div className="icp-room-drawing" aria-hidden="true"><div /><span><ArrowIcon /></span></div> : null}
    {profile.id === "fitness-wellness" ? <div className="icp-schedule-drawing" aria-hidden="true"><span>01</span><span>02</span><span>03</span><span>✓</span></div> : null}
    <ol className="icp-workflow">{visual.steps.map((step, i) => <li key={step}><span className="icp-step-number">0{i + 1}</span><span>{step}</span>{i < 2 ? <span className="icp-step-arrow" aria-hidden="true"><ArrowIcon direction="down" /></span> : <span className="icp-step-arrow" aria-hidden="true">✓</span>}</li>)}</ol>
    <figcaption>{visual.detail}</figcaption>
  </figure>;
}
