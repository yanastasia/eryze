"use client";

import { useEffect, useRef } from "react";
import { analyticsAction, analyticsPage } from "@/lib/acquisition/analytics";
import type { Attribution } from "@/lib/acquisition/attribution";
import type { AcquisitionEvent } from "@/lib/acquisition/events";

type GoogleTag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: GoogleTag };

let initializedId: string | undefined;

function enableTag(id: string, page: ReturnType<typeof analyticsPage>): GoogleTag {
  const browser = window as AnalyticsWindow;
  Reflect.set(browser, `ga-disable-${id}`, false);
  browser.dataLayer ??= [];
  browser.gtag ??= function googleTag(..._args: unknown[]) { browser.dataLayer?.push(arguments); };
  const gtag = browser.gtag;
  if (initializedId !== id) {
    gtag("consent", "default", {
      analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    });
    gtag("consent", "update", { analytics_storage: "granted" });
    gtag("js", new Date());
    gtag("config", id, { ...page, send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    script.referrerPolicy = "origin";
    document.head.append(script);
    initializedId = id;
  } else {
    gtag("consent", "update", { analytics_storage: "granted" });
  }
  return gtag;
}

export function Ga4Measurement({ id, allowed, path, attribution }: {
  id?: string; allowed: boolean; path: string; attribution: Attribution;
}) {
  const lastView = useRef("");
  const campaign = useRef(attribution);
  useEffect(() => { campaign.current = attribution; }, [attribution]);

  useEffect(() => {
    if (!id || !allowed) return;
    const gtag = enableTag(id, analyticsPage(window.location.pathname, window.location.origin, document.referrer, campaign.current));
    const onAction = (event: Event) => {
      const { detail } = event as CustomEvent<AcquisitionEvent>;
      if (!detail) return;
      const action = analyticsAction(detail);
      if (!action) return;
      const page = analyticsPage(detail.pagePath, window.location.origin, document.referrer, detail.attribution);
      gtag("event", action.name, { ...action.fields, ...page, send_to: id });
    };
    window.addEventListener("eryze:acquisition", onAction);
    return () => {
      window.removeEventListener("eryze:acquisition", onAction);
      Reflect.set(window, `ga-disable-${id}`, true);
    };
  }, [id, allowed]);

  useEffect(() => {
    if (!id || !allowed || lastView.current === path) return;
    lastView.current = path;
    const page = analyticsPage(path, window.location.origin, document.referrer, campaign.current);
    (window as AnalyticsWindow).gtag?.("event", "page_view", { ...page, send_to: id });
  }, [id, allowed, path]);

  return null;
}
