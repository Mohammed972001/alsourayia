# Keyword clusters (spec 001 T025, T026, FR-011)

One target URL per cluster. Secondary pages link to the target and do not compete for its main term.
Baseline: Search Console, 2026-10-04 to 2026-10-31 (28 days). Almost nothing outside the brand has data yet,
so most lines are «no data»; read them again at weeks 4 and 8.

| Cluster | Terms | Target URL | Baseline | Secondary pages |
|---|---|---|---|---|
| Brand | موكيت السريع، السريع للموكيت | `/` | السريع للموكيت 50.4 (9 impressions) | `/about`, `/contact` |
| Parquet | باركيه ارضيات، باركيه الرياض، تركيب باركيه | `/products/category/parquet` | no data | `/products/parket` |
| Water-resistant parquet | باركيه ضد الماء، باركيه SPC | `/products/water-resistant-carpet` | no data | `/guides/spc-vs-vinyl-parquet` |
| Rubber | ارضيات مطاط، ربل، ربل جيم، ربل حمامات | `/products/category/rubber-flooring` | page 6.6 (7 impressions) | `/products/rabal-gem`, `/products/non-slip-rubber` |
| Medical vinyl | فينيل طبي، فينيل مستشفيات، ارضيات المستشفيات | `/products/hospital-flooring` | no data | none |
| Vinyl look | مشمع باركيه، بديل الباركيه | `/products/vinyl-roll` | page 3.7 (9 impressions) | `/guides/spc-vs-vinyl-parquet` |
| Mosque | موكيت مساجد، سجاد مساجد | `/products/mosque-carpets` | page 14.2 (10 impressions) | `/products/vinyl-mosque` |
| Office | موكيت مكاتب، بلاط موكيت | `/products/office-carpet` | page 52.6 (7 impressions) | `/products/office-flooring` |
| Home carpet | موكيت غرف ومجالس، موكيت تركي | `/products/mokite` | page 7.3 (10 impressions) | `/products/turky-mshager` |

`spec.md` FR-011 counts eight clusters; water-resistant parquet has its own line here because it has its own
page and its own terms. Foam was left to the sister site until the owner put it back in this range; since then `/products/foam-flooring` targets «فوم ارضيات للاطفال» (see the goal table below).

## Old URLs with impressions (16 months, checked live on 2026-11-02)

Every URL Search Console has shown is a live page or a 308 to its target:

| Old URL | Answer | Target |
|---|---|---|
| `/products/category/vinyl` | 308 | `/products/vinyl-roll` |
| `/products/category/carpet` | 308 | `/products/mokite` |
| `/products/category/hospital-flooring` | 308 | `/products/hospital-flooring` |
| `/products/category/non-slip-rubber` | 308 | `/products/category/rubber-flooring` |
| `/products/category/office-carpet` | 308 | `/products/office-carpet` |
| `/products/category/turkish-carpet` | 308 | `/products/turky-mshager` |

**Not built on purpose:** T025's catch-all from unknown `/products/category/:slug` to `/products`. Nothing with
impressions needs it, and sending unknown URLs to a list page is a soft 404. Unknown slugs stay real 404s.

## Goal: page one for every product (the user, 2026-12-06)

Every product page must reach Google's first page (top 10) in Saudi Arabia for its main term. The rule and how
to work it are in `CLAUDE.md` («Goal»). Positions below: Search Console, 2026-09-01 to 2026-12-05, closest
query to the main term on the product page (most have only a handful of impressions). Guides: live guides whose
`productIds` include the product, after commit «content(guides): six product guides».

| Product page | Main term | Position now | Guides | Next step |
|---|---|---|---|---|
| `/products/mosque-carpets` | موكيت مساجد | 54 (موكيت مسجد), 73.9 (فرش مصلى) | 6 | Price-led title from 2026-12-06; measure 12-20 |
| `/products/office-carpet` | موكيت مكاتب | 84.5 (موكيت مكاتب), 73 (موكيت مكتبي) | 5 | Price-led title; tiles-count guide |
| `/products/mokite` | موكيت ارضيات | 75 (موكيت ارضيات), 81.7 (موكيت) | 10 | Price-led title; enough guides |
| `/products/parket` | باركيه ارضيات | 63 (باركيه خشب سعر المتر), 75.3 (اسعار الباركية) | 4 | Price-led title; measure 12-20 |
| `/products/water-resistant-carpet` | باركيه ضد الماء | 76 (باركيه مطابخ) | 7 | Enough guides; watch the title |
| `/products/vinyl-roll` | مشمع باركيه | 49 (مشمع باركيه) | 9 | Closest to page one; price-led title |
| `/products/hospital-flooring` | فينيل طبي | 71.7 (فينيل طبي) | 3 | Homogeneous vs heterogeneous guide |
| `/products/rabal-gem` | ربل جيم | 66 (ارضية ربل) | 3 | Home gym guide |
| `/products/non-slip-rubber` | ربل حمامات | no data | 3 | Non-slip bathroom guide |
| `/products/foam-flooring` | فوم ارضيات للاطفال | no data | 3 | Price in title and data from 12-06 |
| `/products/horse-rubber` | ربل خيل | 60 (ربل مطاط) | 1 | Stable guide; needs two more |
| `/products/artificial-grass` | عشب صناعي | no data | 3 | Natural vs artificial guide |
