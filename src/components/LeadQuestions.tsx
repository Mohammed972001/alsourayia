"use client";

import { useEffect, useId, useRef, useState } from "react";
import { leadQuestions as copy } from "@/content/lead";
import { adSource, LEAD_QUESTIONS_EVENT, whatsappUrl, type LeadQuestionsDetail } from "@/lib/tracking";
import { Icon } from "./Icon";

/** Western or Arabic-Indic digits; null when empty, NaN when it is not a usable area. */
function parseArea(value: string): number | null {
  const normalized = value.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[,٫]/g, ".").trim();
  if (normalized === "") return null;
  const n = Number(normalized);
  return Number.isFinite(n) && n > 0 && n <= 100000 ? n : NaN;
}

/**
 * Two questions before WhatsApp, for visitors who came from a TikTok ad (owner feedback, 2026-12-13: many
 * ad contacts sent the ready-made message and went silent). The tracker (src/lib/tracking.ts) stops their
 * WhatsApp tap and fires LEAD_QUESTIONS_EVENT; the chat opens from the link here once the area and the
 * district are written, and only then is the tap counted as a contact. The dialog is empty in the server
 * HTML: its text is rendered on the first open.
 */
export function LeadQuestions() {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const areaInput = useRef<HTMLInputElement>(null);
  const [origin, setOrigin] = useState<LeadQuestionsDetail | null>(null);
  const [area, setArea] = useState("");
  const [district, setDistrict] = useState("");
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const open = (event: Event) => {
      setChecked(false);
      setOrigin({ ...(event as CustomEvent<LeadQuestionsDetail>).detail });
    };
    window.addEventListener(LEAD_QUESTIONS_EVENT, open);
    return () => window.removeEventListener(LEAD_QUESTIONS_EVENT, open);
  }, []);

  useEffect(() => {
    const el = dialog.current;
    if (!origin || !el || el.open) return;
    el.showModal();
    areaInput.current?.focus();
  }, [origin]);

  const size = parseArea(area);
  const place = district.trim().replace(/\s+/g, " ");
  const areaOk = size !== null && !Number.isNaN(size);
  const placeOk = place.length >= 2;
  const ready = areaOk && placeOk;
  const areaBad = Number.isNaN(size) || (checked && !areaOk);
  const placeBad = checked && !placeOk;
  const details = ready ? `${copy.areaLine(size)}\n${copy.districtLine(place)}` : "";
  const href = origin ? (ready ? whatsappUrl(origin.href, adSource(), origin.keepText, details).url : origin.href) : undefined;

  return (
    <dialog
      ref={dialog}
      className="lead-q"
      data-lead-questions
      aria-labelledby={origin ? `${id}-title` : undefined}
      onClick={(e) => {
        // The dialog has no padding of its own, so a click on the element itself is a click on the backdrop.
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      {origin && (
        <div className="lead-q__body">
          <button type="button" className="lead-q__close" aria-label={copy.close} onClick={() => dialog.current?.close()}>
            <Icon name="close" size={20} />
          </button>
          <h2 id={`${id}-title`} className="lead-q__title">
            {copy.title}
          </h2>
          <p className="lead-q__lead">{copy.lead}</p>

          <div className={`field${areaBad ? " field--error" : ""}`}>
            <label htmlFor={`${id}-area`}>{copy.area.label}</label>
            <input
              ref={areaInput}
              id={`${id}-area`}
              inputMode="decimal"
              autoComplete="off"
              placeholder={copy.area.placeholder}
              value={area}
              onChange={(e) => setArea(e.target.value)}
              aria-invalid={areaBad}
              aria-describedby={areaBad ? `${id}-area-err` : undefined}
            />
            {areaBad && (
              <p id={`${id}-area-err`} className="field__error">
                {copy.area.error}
              </p>
            )}
          </div>

          <div className={`field${placeBad ? " field--error" : ""}`}>
            <label htmlFor={`${id}-district`}>{copy.district.label}</label>
            <input
              id={`${id}-district`}
              autoComplete="off"
              maxLength={60}
              placeholder={copy.district.placeholder}
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              aria-invalid={placeBad}
              aria-describedby={placeBad ? `${id}-district-err` : undefined}
            />
            {placeBad && (
              <p id={`${id}-district-err`} className="field__error">
                {copy.district.error}
              </p>
            )}
          </div>

          {/* A real link, so the chat opens the same way as every other WhatsApp link on the site. While it
              waits (aria-disabled) the tracker ignores the tap; data-lead-details marks it as answered. */}
          <a
            className="btn btn--wa btn--lg lead-q__send"
            href={href}
            aria-disabled={!ready}
            data-lead-details={details}
            onClick={(e) => {
              if (!ready) {
                e.preventDefault();
                setChecked(true);
                return;
              }
              window.setTimeout(() => dialog.current?.close(), 400);
            }}
          >
            <Icon name="whatsapp" size={20} />
            <span>{copy.send}</span>
          </a>
          <p className="lead-q__note">{copy.note}</p>
        </div>
      )}
    </dialog>
  );
}
