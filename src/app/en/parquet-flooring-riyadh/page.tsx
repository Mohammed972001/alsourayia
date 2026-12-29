import type { Metadata } from "next";
import Link from "next/link";
import { CompareTable } from "@/components/CompareTable";
import { FaqList } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { hoursEn, parquetEn as page } from "@/content/en";
import { mainPhoneText, shopLineEn, site } from "@/content/site";
import { telHref, whatsappHref } from "@/lib/contact";
import { faqNode, graph, pageMetadata, webPageNode } from "@/lib/seo";

// The first English page (the owner, 2026-12-28). The root layout stays Arabic (constitution V, amended 2026-12-29):
// this page's own content is wrapped in lang="en" dir="ltr", and hreflang pairs it with the Arabic parquet hub.

export const metadata: Metadata = pageMetadata({ title: page.seoTitle, description: page.seoDescription, path: page.path, image: "vinyl-12", lang: "en" });

/** Arabic names inside English text, marked so they are read and shaped as Arabic. The text itself is unchanged. */
function withArabic(text: string) {
  return text.split(/([\u0600-\u06FF]+(?:\s+[\u0600-\u06FF]+)*)/).map((part, i) =>
    i % 2 ? (
      <span key={i} lang="ar" dir="rtl">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

// The WhatsApp text stays Arabic: the shop reads it, and the tracker rewrites it at tap time (constitution VI).
const PRODUCT_AR = "الباركيه";

export default function ParquetEnglishPage() {
  const { prices, answers, faq, more, contact } = page;
  return (
    <div lang="en" dir="ltr">
      <JsonLd data={graph(webPageNode(page.path, page.seoTitle, page.seoDescription, "WebPage", "en"), faqNode([...answers.items, ...faq]))} />

      <section className="page-hero page-hero--media page-hero--compact" aria-labelledby="page-title">
        <div className="container page-hero__inner">
          <div className="page-hero__copy">
            <p className="eyebrow page-hero__eyebrow">{page.eyebrow}</p>
            <h1 id="page-title" className="page-hero__title">
              {page.h1}
            </h1>
            <p className="page-hero__lead">{page.lead}</p>
            <p className="page-hero__note">{withArabic(shopLineEn())}</p>
            <div className="page-hero__actions">
              <a className="btn btn--primary" href={whatsappHref(PRODUCT_AR)} data-wa>
                <Icon name="whatsapp" size={20} />
                <span>{contact.whatsapp}</span>
              </a>
              <a className="btn btn--ghost" href={telHref()}>
                <Icon name="phone" size={20} />
                <span>
                  {contact.call} {mainPhoneText}
                </span>
              </a>
            </div>
          </div>
          <div className="page-hero__media" aria-hidden="true">
            <figure className="page-hero__photo page-hero__photo--a">
              <Photo name="spc-02" alt="" sizes="(min-width: 64rem) 30vw, 70vw" priority />
            </figure>
            <figure className="page-hero__photo page-hero__photo--b">
              <Photo name="vinyl-12" alt="" sizes="(min-width: 64rem) 14vw, 36vw" />
            </figure>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="en-prices-title">
        <div className="container">
          <h2 id="en-prices-title" className="blk-title">
            {prices.title}
          </h2>
          <p className="blk-intro">{prices.intro}</p>
          <CompareTable caption={prices.caption} columns={prices.types.map((t) => t.name)} rows={prices.rows} corner={prices.corner} />
        </div>
      </section>

      <section className="section section--sand qa-section" aria-labelledby="en-answers-title">
        <div className="container qa-section__inner">
          <h2 id="en-answers-title" className="blk-title">
            {answers.title}
          </h2>
          <FaqList items={answers.items} openAll />
        </div>
      </section>

      <section className="section qa-section" aria-labelledby="en-faq-title">
        <div className="container qa-section__inner">
          <h2 id="en-faq-title" className="blk-title">
            {page.faqTitle}
          </h2>
          <FaqList items={faq} />
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="en-contact-title">
        <div className="container">
          <h2 id="en-contact-title" className="blk-title">
            {contact.title}
          </h2>
          <p className="blk-intro">
            {contact.addressLabel}: {site.addressEn}. {contact.hoursLabel} {hoursEn}.
          </p>
          <div className="page-hero__actions">
            <a className="btn btn--primary" href={whatsappHref(PRODUCT_AR)} data-wa>
              <Icon name="whatsapp" size={20} />
              <span>{contact.whatsapp}</span>
            </a>
            <a className="btn btn--ghost" href={whatsappHref(PRODUCT_AR, true)} data-wa>
              <Icon name="sample" size={20} />
              <span>{contact.sample}</span>
            </a>
            <a className="btn btn--ghost" href={telHref()}>
              <Icon name="phone" size={20} />
              <span>
                {contact.call} {mainPhoneText}
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="en-more-title">
        <div className="container">
          <h2 id="en-more-title" className="blk-title">
            {more.title}
          </h2>
          <ul className="guide-list">
            {more.links.map((l) => (
              <li key={l.path}>
                <Link className="text-link" href={l.path} hrefLang="ar">
                  {l.label}
                </Link>{" "}
                {more.note}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
