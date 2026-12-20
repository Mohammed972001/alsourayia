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
to work it are in `CLAUDE.md` («Goal»). «Before»: Search Console, 2026-09-01 to 2026-12-05. «Now»: 2026-12-06 to
2026-12-18, read on 2026-12-20. Both show the closest query to the main term on the product page, with its
impressions in brackets for «Now». Guides: live guides whose `productIds` include the product (80 in all).

| Product page | Main term | Before | Now | Guides | Next step |
|---|---|---|---|---|---|
| `/products/mosque-carpets` | موكيت مساجد | 54 (موكيت مسجد), 73.9 (فرش مصلى) | 27.5 (موكيت مساجد, 2), 78 (فرش مسجد, 2) | 10 | Hold; read again 2027-01-03 |
| `/products/office-carpet` | موكيت مكاتب | 84.5 (موكيت مكاتب), 73 (موكيت مكتبي) | 48.5 (موكيت مكاتب مربعات, 2), 70.7 (موكيت مكتبي, 3) | 8 | Hold; read again 2027-01-03 |
| `/products/mokite` | موكيت ارضيات | 75 (موكيت ارضيات), 81.7 (موكيت) | no named query; the home page shows for موكيت ارضيات at 68 (2) | 14 | Page impressions 17 → 2: watch first |
| `/products/parket` | باركيه ارضيات | 63 (باركيه خشب سعر المتر), 75.3 (اسعار الباركية) | 73.5 (باركيه خشب, 2) | 9 | Page impressions 19 → 5 while the parquet hub went 0 → 19: watch for the hub taking its terms |
| `/products/water-resistant-carpet` | باركيه ضد الماء | 76 (باركيه مطابخ) | 74 (باركيه ضد الماء, 1) | 14 | Hold |
| `/products/vinyl-roll` | مشمع باركيه | 49 (مشمع باركيه) | no data; the page average of 6.8 includes generic queries (صور، صوره), not the term | 13 | Hold |
| `/products/hospital-flooring` | فينيل طبي | 71.7 (فينيل طبي) | 43.7 (فينيل مستشفيات, 3) | 8 | Hold |
| `/products/rabal-gem` | ربل جيم | 66 (ارضية ربل) | 64 (ارضيات ربل, 1) | 10 | Hold |
| `/products/non-slip-rubber` | ربل حمامات | no data | no data | 12 | No impressions yet |
| `/products/foam-flooring` | فوم ارضيات للاطفال | no data | 70 (فوم ارضيات, 1), 66 (ارضيات اطفال, 1) | 9 | First impressions; hold |
| `/products/horse-rubber` | ربل خيل | 60 (ربل مطاط) | no data | 8 | No impressions yet |
| `/products/artificial-grass` | عشب صناعي | no data | 70 (عشب صناعي رول, 1) | 9 | First impressions; hold |

Reading of 2026-12-20: no product is on page one, and one to three impressions per query prove no trend either way.
«Hold» means no title, content or link change until the guides are crawled (46 of 103 URLs indexed on
2026-12-18) and Google's January 2027 core update has finished.
