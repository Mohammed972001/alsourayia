/**
 * Lead tracking, carried over from the live site (constitution VI). One capture-phase click listener
 * (src/components/Motion.tsx) handles every WhatsApp and call link:
 * - GA4 event `contact_click` (method, link_url, page_path, ad_source),
 * - the Google Ads conversion for that action,
 * - the TikTok pixel event `Contact` (plus `Lead` when the visitor wrote an area: LeadQuestions, QuantityCalc),
 * - and the WhatsApp text rewritten to say what the visitor looked at and where they came from
 *   («… في إعلانكم على جوجل / تيك توك / موقعكم», or «موقعكم بعد ترشيح شات جي بي تي»), with the second line on the parquet, rubber and medical pages.
 * Visitors from a TikTok ad answer two questions first (LEAD_QUESTIONS_EVENT below); GA4 gets
 * `lead_questions_open` and `lead_questions_done` for that step.
 * The tags themselves load only on the live build (src/components/Tags.tsx).
 */
import { whatsappNumberFor } from "./contact";

export const ADS_ID = "AW-18482544361";
export const GA4_ID = "G-VBQKQP75E9";
export const TIKTOK_PIXEL = "D7J6VRJC77U9I9C3789G";
const ADS_LABELS = { whatsapp: "ZyWkCIjwlp4dEOn9lO1E", call: "GTDECIvwlp4dEOn9lO1E" } as const;

export type ContactKind = keyof typeof ADS_LABELS;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, params?: Record<string, unknown>) => void };
  }
}

const AD_SOURCE_KEY = "ad_source";

/** Which ad, or ChatGPT (it adds utm_source=chatgpt.com to its links), brought this visit; remembered for the browser session. */
export function adSource(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    let source: string | null = null;
    if (params.has("gclid") || params.has("gbraid") || params.has("wbraid")) source = "google";
    else if (params.get("utm_source") === "google" && params.get("utm_medium") === "cpc") source = "google";
    else if (params.has("ttclid")) source = "tiktok";
    else if (params.get("utm_source") === "tiktok" && params.get("utm_medium") === "cpc") source = "tiktok";
    else if (params.get("utm_source") === "chatgpt.com" || document.referrer.startsWith("https://chatgpt.com/")) source = "chatgpt";
    if (source) sessionStorage.setItem(AD_SOURCE_KEY, source);
    return source ?? sessionStorage.getItem(AD_SOURCE_KEY);
  } catch {
    return null;
  }
}

/** Where the visitor saw us, in the words the shop reads in WhatsApp (owner, 2026-10-20). */
const WHERE: Record<string, string> = { google: "إعلانكم على جوجل", tiktok: "إعلانكم على تيك توك", chatgpt: "موقعكم بعد ترشيح شات جي بي تي" };

/**
 * Visitors from a TikTok ad answer two questions (area, district) before WhatsApp opens
 * (src/components/LeadQuestions.tsx; owner feedback 2026-12-13: many TikTok contacts sent the ready-made
 * message and went silent). Their first WhatsApp tap fires this window event instead of opening the chat and
 * is not counted as a contact; the link inside the questions is.
 */
export const LEAD_QUESTIONS_EVENT = "lead-questions";
export type LeadQuestionsDetail = { href: string; keepText: boolean };

function canAskLeadQuestions(): boolean {
  return typeof HTMLDialogElement === "function" && document.querySelector("dialog[data-lead-questions]") !== null;
}

function whatsappMessage(original: string, source: string | null, keepText: boolean, details = ""): string {
  const where = (source && WHERE[source]) || "موقعكم";
  const more = details ? `\n${details}` : "";
  // A link marked data-keep-text (the quantity calculator) already says what is asked; only the source is added.
  if (keepText && original) return `${original} — عبر ${where}${more}`;
  const onProduct = window.location.pathname.startsWith("/products/");
  const product = onProduct ? document.querySelector("h1")?.textContent?.trim() : "";
  const wantsSample = original.includes("عينة");
  const want = wantsSample ? "طلب عينة مجانية" : product ? "الاستفسار" : "الاستفسار عن منتجاتكم";
  return `${product ? `السلام عليكم، شاهدت «${product}» في ${where} وأريد ${want}.` : `السلام عليكم، شاهدت ${where} وأريد ${want}.`}${more}`;
}

/**
 * The chat URL for this visitor: the message says what they looked at and where they came from (plus the
 * answers from LeadQuestions, when given), and second-line pages get the second number. `chat` is the same
 * URL without the text.
 */
export function whatsappUrl(href: string, source: string | null, keepText: boolean, details = ""): { url: string; chat: string } {
  try {
    const url = new URL(href);
    if (url.hostname === "wa.me") url.pathname = `/${whatsappNumberFor(window.location.pathname)}`;
    const original = url.searchParams.get("text") ?? "";
    url.searchParams.delete("text");
    // encodeURIComponent, not searchParams.set: WhatsApp shows a "+" from form encoding as a plus sign.
    const rest = url.searchParams.toString();
    const chat = `${url.origin}${url.pathname}`;
    return { url: `${chat}?${rest ? `${rest}&` : ""}text=${encodeURIComponent(whatsappMessage(original, source, keepText, details))}`, chat };
  } catch {
    return { url: href, chat: href };
  }
}

/** Rewrites the message (and the number on second-line pages); returns the chat URL without the text. */
function rewriteWhatsApp(link: HTMLAnchorElement, source: string | null): string {
  // The link inside LeadQuestions is already built by whatsappUrl; only the chat URL is needed for the report.
  if (link.hasAttribute("data-lead-details")) return link.href.split("?")[0];
  const { url, chat } = whatsappUrl(link.href, source, link.hasAttribute("data-keep-text"));
  link.href = url;
  return chat;
}

function track(kind: ContactKind, meta: Record<string, unknown>, answered: boolean): void {
  window.ttq?.track("Contact", { content_type: "product", content_id: meta.page_path, contact_method: kind });
  // The visitor wrote the area and the district (LeadQuestions) or a measured size (QuantityCalc). `Lead` is the
  // current name of the old `SubmitForm` event: the pixel renames SubmitForm to Lead before sending.
  if (answered) window.ttq?.track("Lead", { content_type: "product", content_id: meta.page_path });
  if (typeof window.gtag !== "function") return;
  window.gtag("event", "contact_click", { method: kind, ...meta });
  window.gtag("event", "conversion", { send_to: `${ADS_ID}/${ADS_LABELS[kind]}` });
}

/** The click handler (capture phase: runs before the browser leaves for WhatsApp or the dialer). */
export function onContactClick(event: MouseEvent, source: string | null): void {
  const link = (event.target as Element | null)?.closest?.("a:not([data-credit])") as HTMLAnchorElement | null;
  const href = link?.getAttribute("href");
  if (!link || !href) return;
  let kind: ContactKind | null = null;
  if (href.startsWith("tel:")) kind = "call";
  else if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) kind = "whatsapp";
  if (!kind) return;
  // A waiting button (the calculator or the questions before they are filled in) is not a contact.
  if (link.getAttribute("aria-disabled") === "true") return;
  const page = window.location.pathname;
  const answered = link.hasAttribute("data-lead-details");
  const measured = link.hasAttribute("data-lead-ready");
  if (kind === "whatsapp" && source === "tiktok" && !answered && !measured && canAskLeadQuestions()) {
    event.preventDefault();
    const detail: LeadQuestionsDetail = { href: link.href, keepText: link.hasAttribute("data-keep-text") };
    window.dispatchEvent(new CustomEvent(LEAD_QUESTIONS_EVENT, { detail }));
    window.gtag?.("event", "lead_questions_open", { page_path: page, ad_source: source });
    return;
  }
  // GA4 keeps only 100 characters of link_url, so WhatsApp reports the chat number without the text.
  const linkUrl = kind === "whatsapp" ? rewriteWhatsApp(link, source) : href;
  if (answered) window.gtag?.("event", "lead_questions_done", { page_path: page, ...(source ? { ad_source: source } : {}) });
  track(kind, { link_url: linkUrl, page_path: page, ...(source ? { ad_source: source } : {}) }, answered || measured);
}
