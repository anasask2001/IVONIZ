# Case study audit and keyword map (30 Dec 2026)

Scope: the 14 pages at `/works/<slug>`, all generated from one template,
`src/app/works/[slug]/page.js`, with data in `src/lib/clients.js`.

Data sources used:
- Google Search Console, last 3 months, pages containing `/works`.
- Google autocomplete, checked for India, UAE, Saudi Arabia and Qatar.
- The live pages themselves.

Not available:
- **Semrush:** no API units left on the account.
- **Ubersuggest:** daily limit used (3/3).

So this report has **no search volume, keyword difficulty or CPC figures**.
Every keyword below exists as a real Google autocomplete suggestion, or as a
real Search Console query, unless it is marked *(no data)*.

## 1. What Search Console shows today

| Metric | Value |
|---|---|
| Clicks, all case studies, 3 months | 5 |
| Impressions | 853 |
| Average position | 8.5 |

Every query is a client's brand name. Examples: "rivaura hospital" (116
impressions), "posh palette kozhikode", "nizra gold and diamonds", "arlocks",
"edu gems calicut", "rivaura hospital contact number". The only
non-brand query is "cloud-based real estate crm in calicut" (3 impressions).

**Finding:** the case studies rank for people looking for the *client*, not
for people looking for a *website company*. Those visitors will never become
leads. The pages need to target what a buyer types instead: "hospital website
design", "jewellery website development company", "shopify developer qatar".

| Page | Impressions | Clicks |
|---|---|---|
| /works (index) | 280 | 0 |
| rivaura-hospital | 218 | 0 |
| posh-palette | 104 | 0 |
| nizra-gold-and-diamonds | 98 | 1 |
| arlocks-gents-wear | 56 | 0 |
| opiz-global | 19 | 0 |
| danthika-dental-zone | 17 | 0 |
| edugems | 10 | 2 |
| sky-pure-water | 10 | 0 |
| technical-trade-co | 9 | 0 |
| elnyca-solutions | 8 | 1 |
| capitalcore | 8 | 1 |
| docview-business-services | 7 | 0 |
| feraro-international | 5 | 0 |
| gaming-qatar | 4 | 0 |

## 2. Template audit (applies to all 14 pages)

| Item | Now | Problem | Fix |
|---|---|---|---|
| Title | `<Client> Website \| <Industry> \| Ivoniz LLP` | Brand-led; no service or buyer keyword | Lead with the industry service, e.g. "Hospital Website Design: Rivaura Hospital Case Study" |
| Meta description | One generic sentence for all pages | Same pattern on 14 pages, no reason to click | A unique description per project, written for the buyer |
| H1 | `<Client> Website` | No industry keyword | e.g. "Hospital Website Design for Rivaura Hospital" |
| Body length | ~480–510 words (EduGems 718) | Thin; mostly the same sentences on every page | 1,000–1,500 useful words per page, from real facts only |
| Content | Client "about" line, services list, facts | No problem, requirements, approach or features (except EduGems) | Add sections per project from what can be seen on the live site |
| CTA | Same "Want a website like this?" on every page | Not tied to the visitor's industry | Industry CTA, e.g. "Need a website for your hospital or clinic?" |
| Related service link | Mapped by category | Jewellery goes to catalogue page; GCC projects go to generic page | Map each project to its best service or location page |
| More projects | Same region first | Better to show the same industry first | Show same-industry projects first, then same region |
| Schema | WebPage + WebSite (project) + BreadcrumbList; VideoObject where a review exists | Valid; no problems | Add `mentions`/`about` for the service; keep no ratings |
| Canonical, index, sitemap | Correct | — | Keep |
| FAQ | None | Misses question searches | 3–5 FAQs per project, answered from real facts |

## 3. Keyword map per case study

Pattern seen across autocomplete: buyers search "<industry> website design",
"<industry> website development company" and, before buying,
"<industry> website design ideas / examples / inspiration". A case study
is a real example, so it should target the **"examples / design"** intent
and pass the buyer on to the service page that targets the **"company /
services"** intent. That avoids cannibalising the service pages.

| Priority | Case study | Primary keyword | Secondary keywords (all from autocomplete unless noted) | Link to |
|---|---|---|---|---|
| 1 | rivaura-hospital | hospital website design | hospital website development company; hospital website design ideas; clinic website design; multispeciality hospital website *(no data)*; hospital website Kerala *(no data)* | /website-development/hospital-website-development |
| 2 | nizra-gold-and-diamonds | jewellery website design | jewellery website development company; jewellery website development services; jewellery ecommerce website design; jewelry website development cost; jewellery website design ideas | /website-development/catalogue-website-development and ecommerce |
| 3 | gaming-qatar | shopify store qatar | shopify developer qatar; shopify qatar payment gateway; shopify qatar price; ecommerce website qatar; website design qatar | Shopify UAE page, Qatar location page, `is-shopify-good-in-uae` blog |
| 4 | edugems | music academy website design | dance school website design; music school website; dance academy website; music classes website | /website-development (education) |
| 5 | danthika-dental-zone | dental clinic website design | dental clinic website; clinic website design; dental clinic website ideas | hospital/clinic service page |
| 6 | technical-trade-co | website design company in saudi arabia | web design agency saudi arabia; website design cost in saudi arabia; engineering company website design | Saudi location page |
| 7 | opiz-global | export company website design | export business website; export business website in india; food export website | catalogue page |
| 8 | sky-pure-water | water company website design | water company website; trading company website Dubai *(no data)* | Dubai / UAE pages |
| 9 | elnyca-solutions | general trading company website UAE *(no data)* | trading company website design Dubai *(no data)* | Dubai / UAE pages |
| 10 | capitalcore | consultancy website design Dubai *(no data)* | business setup website design *(no data)* | Dubai page |
| 11 | docview-business-services | business services website UAE *(no data)* | (overlaps capitalcore; give it a different angle: documents and PRO services) | Dubai page |
| 12 | posh-palette | bag shop website design | bag store website; boutique website design | ecommerce page |
| 13 | arlocks-gents-wear | clothing website development | clothing ecommerce website design; boutique web development | ecommerce page |
| 14 | feraro-international | steel door website *(weak)* | — (little buyer demand; location missing in data) | catalogue page |

Notes:
- UAE autocomplete returned nothing for the Dubai industry phrases, so those
  are marked *(no data)*; search volume there is likely low. They are still
  worth a line in the page, not a whole page.
- No jewellery or education service page exists. For now the Nizra and
  EduGems case studies can carry those keywords themselves.
- Do not create new pages for each keyword. One case study per project.

## 4. Order of work

Priority is buyer intent × market value × how much real material exists.

1. **Rivaura Hospital:** strongest material (video review, Instagram work), and hospital buyers pay well.
2. **Nizra Gold and Diamonds:** strong autocomplete demand ("development company", "services", "cost").
3. **Gaming Qatar:** the only Shopify and Qatar project, and Gulf buyers are a priority.
4. **EduGems:** already has the most content; add the education keywords.
5. **Danthika Dental Zone**, **Technical Trade Co.**, **Opiz Global**.
6. The UAE trading and consulting group: Sky Pure Water, Elnyca, CapitalCore, Docview.
7. Posh Palette, Arlocks, Feraro.

Start with the template fixes in section 2 (they lift all 14 pages), then
rewrite one case study at a time in the order above, checking each against
its live site so nothing is invented.

## 5. Tracking

Search Console, filter Page contains `/works/`:

| Measure | Baseline (3 months to 28 Dec 2026) |
|---|---|
| Clicks | 5 |
| Impressions | 853 |
| Non-brand impressions | ~3 |

GA4: track `whatsapp_click` and `outbound_click` events with
`location=project_*` (already fired by the page).

Check at 30, 60 and 90 days after each page goes live. The aim is
non-brand impressions, not total impressions.
