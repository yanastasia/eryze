"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { attributionFromSearch, sanitizeAttribution, type Attribution, type Consent } from "@/lib/acquisition/attribution";
import { emitAcquisitionEvent, type AcquisitionEventName, type AcquisitionEvent } from "@/lib/acquisition/events";
import { getProfile, type Locale } from "@/content/icp/registry";

type EventDetails = Pick<AcquisitionEvent, "placement" | "target" | "leadId">;
type AcquisitionContextValue = { attribution: Attribution; consent: Consent; track: (name: AcquisitionEventName, details?: EventDetails, stableId?: string) => void };
const AcquisitionContext = createContext<AcquisitionContextValue>({ attribution: {}, consent: "necessary", track: () => undefined });
export function useAcquisition() { return useContext(AcquisitionContext); }
const consentKey = "eryze:consent:v1";
const attributionKey = "eryze:campaign:v1";
export function AcquisitionProvider({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  const path = usePathname();
  const [consent, setConsent] = useState<Consent>("necessary");
  const [attribution, setAttribution] = useState<Attribution>({});
  const [showChoice, setShowChoice] = useState(false);
  const seen = useRef(new Set<string>());
  useEffect(() => {
    const timer = window.setTimeout(() => {
    try {
      const saved = localStorage.getItem(consentKey);
      setShowChoice(saved !== "necessary" && saved !== "measurement");
      if (saved === "measurement") {
        setConsent("measurement");
        const stored: unknown = JSON.parse(sessionStorage.getItem(attributionKey) || "{}");
        const first = sanitizeAttribution(stored);
        const next = Object.keys(first).length ? first : attributionFromSearch(window.location.search);
        setAttribution(next);
        sessionStorage.setItem(attributionKey, JSON.stringify(next));
      }
    } catch { /* Storage is optional: the site and form remain usable. */ }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  const choose = (choice: Consent) => {
    setConsent(choice); setShowChoice(false);
    try {
      localStorage.setItem(consentKey, choice);
      if (choice === "measurement") {
        const first = sanitizeAttribution(JSON.parse(sessionStorage.getItem(attributionKey) || "{}"));
        const next = Object.keys(first).length ? first : attributionFromSearch(window.location.search);
        setAttribution(next); sessionStorage.setItem(attributionKey, JSON.stringify(next));
      } else { setAttribution({}); sessionStorage.removeItem(attributionKey); }
    } catch { if (choice === "necessary") setAttribution({}); }
  };
  const profile = getProfile(path.split("/").filter(Boolean).at(-1) ?? "");
  const track = useCallback((name: AcquisitionEventName, details: EventDetails = {}, stableId?: string) => {
    if (consent !== "measurement") return;
    const eventId = stableId ?? crypto.randomUUID();
    if (seen.current.has(eventId)) return;
    seen.current.add(eventId);
    emitAcquisitionEvent({ version: 1, eventId, name, timestamp: new Date().toISOString(), pagePath: path, locale, icpId: profile?.id, attribution, ...details }, true);
  }, [consent, path, locale, profile?.id, attribution]);
  const eligible = path.startsWith("/bg") || path === "/contact" || Boolean(profile);
  useEffect(() => { if (eligible) track("landing_view", {}, `view:${path}`); }, [path, track, eligible]);
  const bg = locale === "bg";
  return <AcquisitionContext.Provider value={{ attribution, consent, track }}>
    {children}
    {eligible ? <aside className="icp-consent" aria-label={bg ? "Настройки за измерване" : "Measurement preferences"}>
      {showChoice ? <>
        <p>{bg ? "Сайтът и запитванията работят без измерване. По Ваш избор можем да запазим източника на посещението за тази сесия и да отчитаме действията без данни от формата. Не се зареждат рекламни инструменти." : "The site and inquiries work without measurement. If you allow it, we can retain campaign source for this session and measure actions without form details. No advertising tools are loaded."}</p>
        <div className="icp-consent-actions">
          <button type="button" onClick={() => choose("necessary")}>{bg ? "Само необходимото" : "Necessary only"}</button>
          <button type="button" onClick={() => choose("measurement")}>{bg ? "Разрешавам измерване" : "Allow measurement"}</button>
        </div>
      </> : <button className="icp-preferences" onClick={() => setShowChoice(true)} type="button">{bg ? "Настройки за измерване" : "Measurement preferences"}</button>}
    </aside> : null}
  </AcquisitionContext.Provider>;
}
