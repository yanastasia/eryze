import { getCampaignVariant } from "../../content/icp/campaign-variants";
import { isIcpId, type IcpId, type Locale } from "../../content/icp/registry";
import { sanitizeAttribution, type Attribution, type Consent } from "./attribution";
export type Inquiry = {
  company: string; name: string; email: string; message: string; website?: string;
  contactMethod: "email" | "callback"; phone?: string; contactTime?: string;
  icpId?: IcpId; locale: Locale; pagePath: string; offer: "inquiry" | "assessment";
  consent: Consent; attribution: Attribution; idempotencyKey: string;
};
export type FieldErrors = Partial<Record<"company" | "name" | "email" | "message" | "website" | "phone" | "contactTime" | "form", string>>;
export const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export function validateInquiry(input: unknown): { ok: true; value: Inquiry } | { ok: false; errors: FieldErrors } {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { ok: false, errors: { form: "invalid" } };
  const get = (key: string): unknown => Reflect.get(input, key);
  const text = (key: string) => typeof get(key) === "string" ? (get(key) as string).trim().normalize("NFC") : "";
  const errors: FieldErrors = {};
  const company = text("company"), name = text("name"), email = text("email").toLowerCase(), message = text("message");
  if (company.length < 2 || company.length > 160 || /[\r\n\x00-\x1f]/.test(company)) errors.company = "required";
  if (name.length < 2 || name.length > 120 || /[\r\n\x00-\x1f]/.test(name)) errors.name = "required";
  if (email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) errors.email = "email";
  if (message.length < 10 || message.length > 4000 || /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(message)) errors.message = "message";
  const websiteInput = text("website");
  const bareWebsite = /^[\p{L}\p{N}.-]+\.[\p{L}][\p{L}\p{N}-]*(?::\d+)?(?:[/?#][^\s]*)?$/u;
  const website = bareWebsite.test(websiteInput) ? `https://${websiteInput}` : websiteInput;
  if (website) {
    try { const url = new URL(website); if (!/^https?:\/\//i.test(website) || !["http:", "https:"].includes(url.protocol) || url.username || url.password || website.length > 500) errors.website = "url"; }
    catch { errors.website = "url"; }
  }
  const contactMethod = get("contactMethod"), phone = text("phone"), contactTime = text("contactTime");
  if (contactMethod !== "email" && contactMethod !== "callback") errors.form = "invalid";
  if (contactMethod === "callback" && !/^\+?[\d ()-]{7,30}$/.test(phone)) errors.phone = "phone";
  if (contactTime.length > 160) errors.contactTime = "length";
  const locale = get("locale"), icpId = get("icpId"), pagePath = text("pagePath"), offer = get("offer"), consent = get("consent");
  if (locale !== "en" && locale !== "bg") errors.form = "invalid";
  if (icpId !== undefined && icpId !== "" && !isIcpId(icpId)) errors.form = "invalid";
  const prefix = locale === "bg" ? "/bg" : "";
  const slug = pagePath.slice(prefix.length + 1);
  const profile = getCampaignVariant(slug)?.profile ?? slug;
  const validLanding = isIcpId(icpId) && profile === icpId && pagePath === `${prefix}/${slug}`;
  if (pagePath !== `${prefix}/contact` && !validLanding) errors.form = "invalid";
  if (offer !== "inquiry" && offer !== "assessment") errors.form = "invalid";
  if (consent !== "necessary" && consent !== "measurement") errors.form = "invalid";
  const idempotencyKey = text("idempotencyKey");
  if (!uuidPattern.test(idempotencyKey)) errors.form = "invalid";
  if (text("fax") || !Number.isFinite(get("startedAt")) || Date.now() - Number(get("startedAt")) < 1500 || Number(get("startedAt")) > Date.now()) errors.form = "spam";
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { company, name, email, message, website: website || undefined,
    contactMethod: contactMethod as Inquiry["contactMethod"], ...(contactMethod === "callback" ? { phone, contactTime: contactTime || undefined } : {}),
    locale: locale as Locale, icpId: isIcpId(icpId) ? icpId : undefined, pagePath, offer: offer as Inquiry["offer"],
    consent: consent as Consent, attribution: consent === "measurement" ? sanitizeAttribution(get("attribution")) : {}, idempotencyKey,
  } };
}
