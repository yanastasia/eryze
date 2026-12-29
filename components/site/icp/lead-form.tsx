"use client";
import { ArrowIcon } from "@/components/site/arrow-icon";
import { useEffect, useId, useRef, useState, type FormEvent, type HTMLInputTypeAttribute } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { type IcpId, type Locale } from "@/content/icp/registry";
import type { FieldErrors } from "@/lib/acquisition/validation";
import { useAcquisition } from "./acquisition-provider";
const labels = {
  en: { company: "Business / company", name: "Your name", email: "Work email", website: "Website (optional)", message: "What would you like to improve?", contactMethod: "How should we respond?", phone: "Callback number", contactTime: "Preferred time & timezone (optional)", emailOption: "By email", callback: "Request a callback", submit: "Send inquiry", sending: "Sending…", emailFallback: "Prepare an email instead", privacy: "How we handle your inquiry", notice: "We use these details to respond to your inquiry. Please do not include sensitive personal information. No marketing subscription is required.", success: "Your inquiry has been received. Keep this reference:", failure: "We could not confirm receipt. Your details are still here. Retry with the same details, or prepare an email instead.", limited: "Too many attempts. Please wait a minute and retry, or email us.", conflict: "This request reference was already used with different details. Please use the email option so we can reconcile your inquiry.", invalid: "Please check the highlighted fields.", unconfigured: "Online delivery is not configured for this preview. Nothing has been sent. You can prepare an email with your details below.", prepared: "Your email app should open. Send the message there to complete your inquiry; nothing has been submitted by this form.", required: "Enter 2–160 characters (name: up to 120).", emailError: "Enter a valid email address.", messageError: "Enter 10–4,000 characters.", urlError: "Enter a domain or a full website address.", phoneError: "Enter a phone number, including country code.", timeError: "Use up to 160 characters.", fax: "Leave this field empty", request: "Project inquiry", assessment: "Website assessment", type: "Request type" },
  bg: { company: "Фирма / бизнес", name: "Вашето име", email: "Служебен имейл", website: "Уебсайт (по избор)", message: "Какво бихте искали да подобрите?", contactMethod: "Как предпочитате да Ви отговорим?", phone: "Телефон за обратно обаждане", contactTime: "Удобно време и часова зона (по избор)", emailOption: "По имейл", callback: "Обратно обаждане", submit: "Изпратете запитване", sending: "Изпращане…", emailFallback: "Подгответе имейл", privacy: "Как обработваме запитването Ви", notice: "Използваме данните, за да отговорим на запитването Ви. Не включвайте чувствителна лична информация. Не се изисква абонамент за маркетинг.", success: "Запитването Ви е получено. Запазете този номер:", failure: "Не успяхме да потвърдим получаването. Данните Ви са запазени във формата. Опитайте отново със същите данни или подгответе имейл.", limited: "Твърде много опити. Изчакайте минута и опитайте отново или ни пишете по имейл.", conflict: "Този номер вече е използван с други данни. Моля, използвайте имейл, за да уточним запитването Ви.", invalid: "Проверете отбелязаните полета.", unconfigured: "Изпращането през сайта не е настроено за този преглед. Нищо не е изпратено. Можете да подготвите имейл с данните от формата.", prepared: "Приложението Ви за имейл трябва да се отвори. Изпратете съобщението оттам, за да завършите запитването. Формата не е изпратила данни.", required: "Въведете 2–160 знака (за име: до 120).", emailError: "Въведете валиден имейл адрес.", messageError: "Въведете между 10 и 4 000 знака.", urlError: "Въведете домейн или пълен адрес на сайта.", phoneError: "Въведете телефонен номер с код на държавата.", timeError: "Използвайте до 160 знака.", fax: "Оставете това поле празно", request: "Запитване за проект", assessment: "Оценка на уебсайт", type: "Вид запитване" },
};

type AnswerField = Exclude<keyof FieldErrors, "form">;
type Question = AnswerField | "offer" | "contactMethod";
type Answers = Record<AnswerField, string> & {
  offer: "inquiry" | "assessment";
  contactMethod: "email" | "callback";
};
type TextQuestion = {
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
  minLength?: number;
  maxLength: number;
};
const textQuestions: Record<Exclude<AnswerField, "message">, TextQuestion> = {
  company: { autoComplete: "organization", minLength: 2, maxLength: 160 },
  name: { autoComplete: "name", minLength: 2, maxLength: 120 },
  email: { type: "email", autoComplete: "email", minLength: 1, maxLength: 254 },
  website: { type: "text", autoComplete: "url", maxLength: 500 },
  phone: { type: "tel", autoComplete: "tel", minLength: 7, maxLength: 30 },
  contactTime: { maxLength: 160 },
};
const baseQuestions = ["company", "name", "email", "website"] as const;
const reviewQuestions = [...baseQuestions, "message"] as const;
const inquiryQuestions = [...baseQuestions, "offer", "message", "contactMethod"] as const;
const callbackQuestions = [...inquiryQuestions, "phone", "contactTime"] as const;
const navigationCopy = {
  en: { next: "Next", back: "Back", skip: "Skip", progress: (step: number, total: number) => `Question ${step} of ${total}` },
  bg: { next: "Напред", back: "Назад", skip: "Пропуснете", progress: (step: number, total: number) => `Въпрос ${step} от ${total}` },
};

export function LeadForm({ locale, icpId, pagePath, offer = "inquiry", intakeReady = false }: {
  locale: Locale; icpId?: IcpId; pagePath: string; offer?: "inquiry" | "assessment"; intakeReady?: boolean;
}) {
  const l = labels[locale], navigation = navigationCopy[locale], id = useId();
  const { attribution, consent, track } = useAcquisition();
  const videoReview = offer === "assessment";
  const reviewLabel = locale === "bg" ? "Заявете видео преглед" : "Request a video review";
  const reviewNextStep = locale === "bg"
    ? "До два работни дни ще получите кратко видео по имейл."
    : "We’ll email you a short video within two business days.";
  const [answers, setAnswers] = useState<Answers>({
    company: "", name: "", email: "", website: "", message: "", phone: "", contactTime: "",
    offer, contactMethod: "email",
  });
  const [step, setStep] = useState(0);
  const [pending, setPending] = useState(false);
  const [receipt, setReceipt] = useState<string>();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState("");
  const key = useRef<string | null>(null);
  const startedAt = useRef(0);
  const hasStarted = useRef(false);
  const submitting = useRef(false);
  const focusQuestion = useRef(false);
  const questionRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const questions: readonly Question[] = videoReview ? reviewQuestions : answers.contactMethod === "callback" ? callbackQuestions : inquiryQuestions;
  const question = questions[step];
  const lastQuestion = step === questions.length - 1;
  const callback = answers.contactMethod === "callback";

  useEffect(() => { startedAt.current = Date.now(); }, []);
  useEffect(() => {
    if (receipt) statusRef.current?.focus();
    else if (!pending && focusQuestion.current) {
      focusQuestion.current = false;
      questionRef.current?.querySelector<HTMLElement>("input, select, textarea")?.focus();
    }
  }, [step, pending, receipt]);

  function firstInteraction() {
    if (hasStarted.current) return;
    hasStarted.current = true;
    track("inquiry_started", { placement: "form" });
  }

  function goToStep(next: number) {
    focusQuestion.current = true;
    setStatus("");
    setStep(next);
  }

  function updateAnswer<Field extends Question>(field: Field, value: Answers[Field]) {
    setAnswers(previous => ({ ...previous, [field]: value }));
    if (field !== "offer" && field !== "contactMethod") {
      setErrors(previous => ({ ...previous, [field]: undefined }));
    }
  }

  function inquiryAnswers() {
    const { phone, contactTime, ...details } = answers;
    return callback ? { ...details, phone, contactTime } : details;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || receipt) return;
    if (!lastQuestion) {
      goToStep(step + 1);
      return;
    }

    key.current ??= crypto.randomUUID();
    const body = {
      ...inquiryAnswers(), icpId, locale, pagePath, consent, attribution,
      fax: new FormData(event.currentTarget).get("fax"),
      startedAt: startedAt.current, idempotencyKey: key.current,
    };
    submitting.current = true;
    setPending(true);
    setErrors({});
    setStatus("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(32000),
      });
      const result: unknown = await response.json();
      if (!result || typeof result !== "object") throw new Error("invalid_response");
      if (response.ok && Reflect.get(result, "accepted") === true && typeof Reflect.get(result, "leadId") === "string") {
        const leadId = String(Reflect.get(result, "leadId"));
        setReceipt(leadId);
        if (Reflect.get(result, "duplicate") === false) {
          track(callback ? "callback_requested" : "inquiry_submitted", { placement: "form", leadId }, `lead:${leadId}`);
        }
      } else if (response.status === 422) {
        const fields: unknown = Reflect.get(result, "fields");
        const safeErrors: FieldErrors = {};
        if (fields && typeof fields === "object") {
          for (const field of questions) {
            if (field !== "offer" && field !== "contactMethod" && Reflect.get(fields, field)) safeErrors[field] = "invalid";
          }
        }
        setErrors(safeErrors);
        const firstError = questions.findIndex(field => field !== "offer" && field !== "contactMethod" && safeErrors[field]);
        if (firstError >= 0) goToStep(firstError);
        setStatus(l.invalid);
      } else {
        setStatus(response.status === 429 ? l.limited : response.status === 409 ? l.conflict : Reflect.get(result, "error") === "unconfigured" ? l.unconfigured : l.failure);
      }
    } catch {
      setStatus(l.failure);
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  function prepareEmail() {
    const subject = videoReview ? reviewLabel : l.request;
    const body = [
      subject, `ICP: ${icpId ?? "general"} / ${locale}`,
      ...Object.entries(inquiryAnswers()).map(([field, value]) => `${field}: ${value}`),
    ].join("\n");
    setStatus(l.prepared);
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`${subject} — Eryze Studio`)}&body=${encodeURIComponent(body)}`;
  }

  const inputId = `${id}-${question}`;
  const errorMessages: Record<AnswerField, string> = {
    company: l.required, name: l.required, email: l.emailError, message: l.messageError,
    website: l.urlError, phone: l.phoneError, contactTime: l.timeError,
  };
  const hasError = question !== "offer" && question !== "contactMethod" && Boolean(errors[question]);
  const fieldProps = {
    id: inputId,
    name: question,
    "aria-invalid": hasError,
    "aria-describedby": hasError ? `${inputId}-error` : undefined,
  };
  const questionLabel = question === "offer" ? l.type : l[question];
  const optional = question === "website" || question === "contactTime";
  const nextLabel = optional && !answers[question].trim() ? navigation.skip : navigation.next;

  function answerControl() {
    switch (question) {
      case "offer":
        return <select {...fieldProps} value={answers.offer} onChange={event => updateAnswer("offer", event.target.value === "assessment" ? "assessment" : "inquiry")}>
          <option value="inquiry">{l.request}</option>
          <option value="assessment">{l.assessment}</option>
        </select>;
      case "contactMethod":
        return <select {...fieldProps} value={answers.contactMethod} onChange={event => updateAnswer("contactMethod", event.target.value === "callback" ? "callback" : "email")}>
          <option value="email">{l.emailOption}</option>
          <option value="callback">{l.callback}</option>
        </select>;
      case "message":
        return <textarea {...fieldProps} value={answers.message} onChange={event => updateAnswer("message", event.target.value)} required minLength={10} maxLength={4000} rows={4} />;
      default:
        return <input {...fieldProps} {...textQuestions[question]} value={answers[question]}
          onChange={event => updateAnswer(question, event.target.value)} required={!optional}
          inputMode={question === "website" ? "url" : undefined}
          placeholder={question === "website" ? (locale === "bg" ? "firma.bg" : "company.example") : undefined} />;
    }
  }

  return <form className="icp-lead-form" onSubmit={submit} onFocus={firstInteraction}>
    {!receipt ? <>
      {!intakeReady ? <p className="icp-delivery-notice">{l.unconfigured}</p> : null}
      <fieldset disabled={pending} className="icp-form-fields">
        <p className="icp-form-progress" aria-live="polite">{navigation.progress(step + 1, questions.length)}</p>
        <div className="icp-form-question" ref={questionRef} key={question}>
          <label htmlFor={inputId}>{questionLabel}</label>
          {answerControl()}
          {hasError && <span id={`${inputId}-error`} className="icp-field-error">{errorMessages[question]}</span>}
        </div>
        <label className="icp-honeypot" aria-hidden="true">{l.fax}<input name="fax" autoComplete="off" tabIndex={-1} /></label>
        <div className="icp-form-navigation">
          {step > 0 && <button type="button" className="icp-text-link" onClick={() => goToStep(step - 1)}>{navigation.back}</button>}
          <button className="icp-button" type="submit">
            {pending ? l.sending : lastQuestion ? (videoReview ? reviewLabel : l.submit) : nextLabel}<ArrowIcon />
          </button>
        </div>
        <p className="icp-form-notice">{l.notice} <Link href={locale === "bg" ? "/bg/privacy" : "/privacy"}>{l.privacy}</Link></p>
      </fieldset>
    </> : null}
    <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="icp-form-status">
      {receipt ? `${l.success} ${receipt}${videoReview ? ` ${reviewNextStep}` : ""}` : status}
    </div>
    {!receipt ? <div className="icp-email-fallback">
      <button type="button" className="icp-text-link" disabled={pending} onClick={prepareEmail}><span className="icp-link-label">{l.emailFallback}</span><ArrowIcon /></button>
      <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
    </div> : null}
  </form>;
}
