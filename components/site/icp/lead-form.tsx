"use client";
import { ArrowIcon } from "@/components/site/arrow-icon";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { type IcpId, type Locale } from "@/content/icp/registry";
import type { FieldErrors } from "@/lib/acquisition/validation";
import { useAcquisition } from "./acquisition-provider";
const labels = {
  en: { company: "Business / company", name: "Your name", email: "Work email", website: "Website (optional)", message: "What would you like to improve?", contactMethod: "How should we respond?", phone: "Callback number", contactTime: "Preferred time & timezone (optional)", emailOption: "By email", callback: "Request a callback", submit: "Send inquiry", sending: "Sending…", emailFallback: "Prepare an email instead", privacy: "How we handle your inquiry", notice: "We use these details to respond to your inquiry. Please do not include sensitive personal information. No marketing subscription is required.", success: "Your inquiry has been received. Keep this reference:", failure: "We could not confirm receipt. Your details are still here. Retry with the same details, or prepare an email instead.", limited: "Too many attempts. Please wait a minute and retry, or email us.", conflict: "This request reference was already used with different details. Please use the email option so we can reconcile your inquiry.", invalid: "Please check the highlighted fields.", unconfigured: "Online delivery is not configured for this preview. Nothing has been sent. You can prepare an email with your details below.", prepared: "Your email app should open. Send the message there to complete your inquiry; nothing has been submitted by this form.", required: "Enter 2–160 characters (name: up to 120).", emailError: "Enter a valid email address.", messageError: "Enter 10–4,000 characters.", urlError: "Enter a domain or a full website address.", phoneError: "Enter a phone number, including country code.", timeError: "Use up to 160 characters.", fax: "Leave this field empty", request: "Project inquiry", assessment: "Website assessment", type: "Request type" },
  bg: { company: "Фирма / бизнес", name: "Вашето име", email: "Служебен имейл", website: "Уебсайт (по избор)", message: "Какво бихте искали да подобрите?", contactMethod: "Как предпочитате да Ви отговорим?", phone: "Телефон за обратно обаждане", contactTime: "Удобно време и часова зона (по избор)", emailOption: "По имейл", callback: "Обратно обаждане", submit: "Изпратете запитване", sending: "Изпращане…", emailFallback: "Подгответе имейл", privacy: "Как обработваме запитването Ви", notice: "Използваме данните, за да отговорим на запитването Ви. Не включвайте чувствителна лична информация. Не се изисква абонамент за маркетинг.", success: "Запитването Ви е получено. Запазете този номер:", failure: "Не успяхме да потвърдим получаването. Данните Ви са запазени във формата. Опитайте отново със същите данни или подгответе имейл.", limited: "Твърде много опити. Изчакайте минута и опитайте отново или ни пишете по имейл.", conflict: "Този номер вече е използван с други данни. Моля, използвайте имейл, за да уточним запитването Ви.", invalid: "Проверете отбелязаните полета.", unconfigured: "Изпращането през сайта не е настроено за този преглед. Нищо не е изпратено. Можете да подготвите имейл с данните от формата.", prepared: "Приложението Ви за имейл трябва да се отвори. Изпратете съобщението оттам, за да завършите запитването. Формата не е изпратила данни.", required: "Въведете 2–160 знака (за име: до 120).", emailError: "Въведете валиден имейл адрес.", messageError: "Въведете между 10 и 4 000 знака.", urlError: "Въведете домейн или пълен адрес на сайта.", phoneError: "Въведете телефонен номер с код на държавата.", timeError: "Използвайте до 160 знака.", fax: "Оставете това поле празно", request: "Запитване за проект", assessment: "Оценка на уебсайт", type: "Вид запитване" },
};
export function LeadForm({ locale, icpId, pagePath, offer = "inquiry", intakeReady = false }: {
  locale: Locale; icpId?: IcpId; pagePath: string; offer?: "inquiry" | "assessment"; intakeReady?: boolean;
}) {
  const l = labels[locale], id = useId(), { attribution, consent, track } = useAcquisition();
  const videoReview = offer === "assessment";
  const reviewLabel = locale === "bg" ? "Заявете видео преглед" : "Request a video review";
  const reviewNextStep = locale === "bg"
    ? "До два работни дни ще получите кратко видео по имейл."
    : "We’ll email you a short video within two business days.";
  const [method, setMethod] = useState("email"), [pending, setPending] = useState(false), [receipt, setReceipt] = useState<string>();
  const [errors, setErrors] = useState<FieldErrors>({}), [status, setStatus] = useState("");
  const key = useRef<string | null>(null), startedAt = useRef(0), hasStarted = useRef(false), statusRef = useRef<HTMLDivElement>(null);
  useEffect(() => { startedAt.current = Date.now(); }, []);
  const firstInteraction = () => { if (!hasStarted.current) { hasStarted.current = true; track("inquiry_started", { placement: "form" }); } };
  const messageFor = (field: keyof FieldErrors) => field === "email" ? l.emailError : field === "message" ? l.messageError : field === "website" ? l.urlError : field === "phone" ? l.phoneError : field === "contactTime" ? l.timeError : l.required;
  const inputProps = (field: keyof FieldErrors) => ({ id: `${id}-${field}`, name: field, "aria-invalid": Boolean(errors[field]), "aria-describedby": errors[field] ? `${id}-${field}-error` : undefined });
  const error = (field: keyof FieldErrors) => errors[field] ? <span id={`${id}-${field}-error`} className="icp-field-error">{messageFor(field)}</span> : null;
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); if (pending || receipt) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    key.current ??= crypto.randomUUID();
    const body = { ...Object.fromEntries(data), icpId, locale, pagePath, consent, attribution, startedAt: startedAt.current, idempotencyKey: key.current };
    setPending(true); setErrors({}); setStatus("");
    try {
      const response = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(32000) });
      const result: unknown = await response.json();
      if (!result || typeof result !== "object") throw new Error("invalid_response");
      if (response.ok && Reflect.get(result, "accepted") === true && typeof Reflect.get(result, "leadId") === "string") {
        const leadId = String(Reflect.get(result, "leadId")); setReceipt(leadId);
        // One accepted callback is one primary candidate, not a second inquiry conversion.
        if (Reflect.get(result, "duplicate") === false) track(method === "callback" ? "callback_requested" : "inquiry_submitted", { placement: "form", leadId }, `lead:${leadId}`);
      } else if (response.status === 422) {
        const fields: unknown = Reflect.get(result, "fields");
        const safeErrors: FieldErrors = {};
        if (fields && typeof fields === "object") for (const field of ["company", "name", "email", "message", "website", "phone", "contactTime"] as const) if (Reflect.get(fields, field)) safeErrors[field] = "invalid";
        setErrors(safeErrors); setStatus(l.invalid);
        const first = Object.keys(safeErrors)[0];
        if (first) form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      } else { setStatus(response.status === 429 ? l.limited : response.status === 409 ? l.conflict : Reflect.get(result, "error") === "unconfigured" ? l.unconfigured : l.failure); }
    } catch { setStatus(l.failure); }
    finally { setPending(false); }
  };
  const prepareEmail = (form: HTMLFormElement) => {
    const values = new FormData(form);
    const subject = videoReview ? reviewLabel : l.request;
    const body = [subject, `ICP: ${icpId ?? "general"} / ${locale}`, ...["company", "name", "email", "website", "offer", "message", "contactMethod", ...(method === "callback" ? ["phone", "contactTime"] : [])].map(field => `${field}: ${String(values.get(field) ?? "")}`)].join("\n");
    setStatus(l.prepared);
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`${subject} — Eryze Studio`)}&body=${encodeURIComponent(body)}`;
  };
  useEffect(() => { if (receipt) statusRef.current?.focus(); }, [receipt]);
  return <form className="icp-lead-form" onSubmit={submit} onFocus={firstInteraction}>
    {!intakeReady ? <p className="icp-delivery-notice">{l.unconfigured}</p> : null}
    <fieldset disabled={pending || Boolean(receipt)} className="icp-form-fields">
      <div className="icp-form-row"><label htmlFor={`${id}-company`}>{l.company}<input {...inputProps("company")} autoComplete="organization" required minLength={2} maxLength={160} />{error("company")}</label><label htmlFor={`${id}-name`}>{l.name}<input {...inputProps("name")} autoComplete="name" required minLength={2} maxLength={120} />{error("name")}</label></div>
      <div className="icp-form-row"><label htmlFor={`${id}-email`}>{l.email}<input {...inputProps("email")} autoComplete="email" type="email" required maxLength={254} />{error("email")}</label><label htmlFor={`${id}-website`}>{l.website}<input {...inputProps("website")} autoComplete="url" inputMode="url" maxLength={500} placeholder={locale === "bg" ? "firma.bg" : "company.example"} />{error("website")}</label></div>
      {videoReview ? <input type="hidden" name="offer" value="assessment" /> : <label htmlFor={`${id}-offer`}>{l.type}<select id={`${id}-offer`} name="offer" defaultValue={offer}><option value="inquiry">{l.request}</option><option value="assessment">{l.assessment}</option></select></label>}
      <label htmlFor={`${id}-message`}>{l.message}<textarea {...inputProps("message")} required minLength={10} maxLength={4000} rows={4} />{error("message")}</label>
      {videoReview ? <input type="hidden" name="contactMethod" value="email" /> : <label htmlFor={`${id}-method`}>{l.contactMethod}<select id={`${id}-method`} name="contactMethod" value={method} onChange={event => setMethod(event.target.value)}><option value="email">{l.emailOption}</option><option value="callback">{l.callback}</option></select></label>}
      {method === "callback" ? <div className="icp-form-row"><label htmlFor={`${id}-phone`}>{l.phone}<input {...inputProps("phone")} type="tel" autoComplete="tel" required maxLength={30} />{error("phone")}</label><label htmlFor={`${id}-contactTime`}>{l.contactTime}<input {...inputProps("contactTime")} maxLength={160} />{error("contactTime")}</label></div> : null}
      <label className="icp-honeypot" aria-hidden="true">{l.fax}<input name="fax" autoComplete="off" tabIndex={-1} /></label>
      <p className="icp-form-notice">{l.notice} <Link href={locale === "bg" ? "/bg/privacy" : "/privacy"}>{l.privacy}</Link></p>
      <button className="icp-button" type="submit">{pending ? l.sending : videoReview ? reviewLabel : l.submit}<ArrowIcon /></button>
    </fieldset>
    <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="icp-form-status">{receipt ? `${l.success} ${receipt}${videoReview ? ` ${reviewNextStep}` : ""}` : status}</div>
    {!receipt ? <div className="icp-email-fallback"><button type="button" className="icp-text-link" disabled={pending} onClick={event => { if (event.currentTarget.form) prepareEmail(event.currentTarget.form); }}><span className="icp-link-label">{l.emailFallback}</span><ArrowIcon /></button><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div> : null}
  </form>;
}
