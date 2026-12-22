# Kohat Cement – Site Plan (v0.1)

Status: draft for review · 17 Dec 2026
Wireframes: [`../wireframes/index.html`](../wireframes/index.html) (home) · [`../wireframes/investors.html`](../wireframes/investors.html) (investor hub)

## 1. Narrative

**Master line:** *The Strength.* · **Support line:** *Where Strength Meets Endurance.* · **Urdu:** کوہاٹ کی طاقت

The elephant (strength) is the brand guide. Each audience gets its own kind of strength:

| Kind of strength | Proof | Audience |
|---|---|---|
| In every bag | Grade 53 grey cement, Kohat Super White, 7 QC labs, ISO 9001:2015 | Homebuilders, dealers, contractors |
| Over decades | 1984 state line → four lines, 5.02m t clinker/yr | Everyone |
| For Kohat | PKR 104m CSR (FY26), school, hospital emergency block, NFEH CSR Award 2026 | Community, regulators, talent |
| Energy-smart | 43.6% renewable power, 17.66 MW solar, waste-heat recovery | Everyone, investors |
| On the balance sheet | PACRA A+/A1, PAT 3× in 5 yrs, low debt | Investors, lenders |

**Tone split:** the public site can be playful (elephant, bold copy, tools). The investor section is formal: plain tables, dated documents, no jokes.

**Do not claim:** named landmark projects (not confirmed), "green" (a coal power plant is being built), market share, or Khushab dates.

## 2. Sitemap

```
/                               Home
├── /products                   Products overview
│   ├── /products/grey-cement           Kohat Cement OPC (Grade 53), precast, composite
│   ├── /products/super-white           Kohat Super White
│   ├── /products/quality               Labs, standards, certifications
│   └── /products/calculator            "How many bags?" tool
├── /about
│   ├── /about/our-story                Timeline 1984 → today
│   ├── /about/vision-mission
│   ├── /about/leadership               Board of directors + committees
│   └── /about/corporate-information    CUIN, NTN, auditors, legal advisors, associated companies
├── /sustainability
│   ├── /sustainability/energy          Solar, WHR, power mix
│   ├── /sustainability/community       Education, health, community, sports
│   └── /sustainability/esg-reports
├── /investors                  Investor hub (formal design)
│   ├── /investors/financial-reports    Annual + quarterly, filter by year, 2008 → today
│   ├── /investors/financial-highlights 6-year table + EPS, P/E, break-up value
│   ├── /investors/announcements        PSX disclosures, notices, proxy forms, ballots
│   ├── /investors/meetings             AGM/EGM, board and audit committee meetings
│   ├── /investors/corporate-briefings  CBS decks + video
│   ├── /investors/shareholder-info     Pattern of shareholding, free float, registrar,
│   │                                   PSX listing, credit rating, unclaimed dividends
│   ├── /investors/governance           Code of conduct, policies, committee ToRs,
│   │                                   compliance certificate, whistle-blowing
│   ├── /investors/calendar             Corporate calendar
│   └── /investors/contact              Investor complaints + SECP SDMS link
├── /careers                    Why Kohat, culture, open jobs, apply
├── /news                       News & media
├── /contact                    Registered office/factory, head office, sales offices,
│                               dealer finder, enquiry form
├── /ur/...                     Full Urdu mirror (RTL)
└── Legal: /privacy · /disclaimer · /sitemap
```

Global footer (every page): SECP complaint text + SDMS link, Jamapunji link, PSX symbol KOHC, "Last updated" date.

## 3. SECP SRO 634(I)/2014 checklist

| Requirement | New location | Old site status |
|---|---|---|
| Vision, mission, permissible business activity | /about/vision-mission | OK |
| Company status, CUIN, NTN | /about/corporate-information | OK |
| Registered, head and branch office addresses, phones, email | /contact | OK |
| Associated companies + links | /about/corporate-information | OK |
| PSX symbol + exchange link | /investors/shareholder-info, footer | Links to KSE (outdated) |
| Annual reports: current + previous 2 years | /investors/financial-reports | OK |
| Interim accounts: latest + last 3 quarters | /investors/financial-reports | OK |
| Financial highlights: 5 years | /investors/financial-highlights | **Empty** |
| EPS, P/E, break-up value | /investors/financial-highlights | **Missing** |
| Share registrar name and address | /investors/shareholder-info | OK |
| Free float | /investors/shareholder-info | OK |
| Credit rating | /investors/shareholder-info | **Missing** |
| Pattern of shareholding | /investors/shareholder-info | No document found |
| Compliance certificate (Code of Corporate Governance) | /investors/governance | **Missing** |
| Notices, proxy forms, ballot papers | /investors/announcements, /investors/meetings | OK, but the Announcements page is empty |
| Board & audit committee meetings | /investors/meetings | **Empty** |
| Corporate calendar | /investors/calendar | **Empty** |
| Investor complaints contact + SECP SDMS | /investors/contact, footer | OK |

**Timing rules for the CMS:** annual accounts must be online ≥ 21 days before the AGM; replaced within 7 days of adoption; quarterly accounts within 7 days of board approval. The CMS should record the upload date and show it on each document.

## 4. Tech stack (proposed)

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript** | Same stack as Tyton; static pages are fast; good SEO |
| Styling | **Tailwind CSS 4** | Same as Tyton |
| CMS | **Payload CMS 3** (runs inside the Next app) | Free and self-hosted; admin panel for IR staff to upload reports and announcements; English/Urdu content; role-based access |
| Database | **PostgreSQL** | Payload's main supported database |
| Files | **S3-compatible storage** (e.g. Cloudflare R2) + CDN | Large PDFs and videos kept off the app server |
| i18n | `/` English, `/ur` Urdu (RTL, Noto Nastaliq Urdu) | Full mirror instead of the current single static page |
| Animation | CSS + Motion (Framer Motion) | Elephant and timeline animation; respects `prefers-reduced-motion` |
| Search | Payload search plugin (or Pagefind) | Report and announcement search |
| Hosting | VPS or Vercel + Cloudflare in front | HTTPS, HSTS, WAF, caching |
| Analytics | Plausible or GA4 with a cookie notice | |

**Must-haves:** security headers (HSTS, CSP, X-Frame-Options, X-Content-Type-Options), real 404s, auto-generated `sitemap.xml`, meta description and Open Graph tags on every page, image alt text required in the CMS, WCAG 2.2 AA, Lighthouse ≥ 90 on mobile.

## 5. Redirects from old URLs (301)

| Old | New |
|---|---|
| /Home.aspx, /default.aspx | / |
| /about_us.aspx, /about_history.aspx | /about/our-story |
| /about_vision.aspx, /about_corp_stratg.aspx | /about/vision-mission |
| /about_board.aspx, /about_orgChart.aspx | /about/leadership |
| /about_corp_info.aspx | /about/corporate-information |
| /about_corp_goverance.aspx | /investors/governance |
| /product_main.aspx | /products |
| /portland_cement.aspx | /products/grey-cement |
| /white_cement.aspx | /products/super-white |
| /quality_assurance.aspx, /certifications.aspx | /products/quality |
| /invester_relations.aspx | /investors |
| /financial_reports.aspx, /latest_annual_fs.aspx, /latest_quarter_fs.aspx, /directors_report.aspx | /investors/financial-reports |
| /financial_highlights.aspx | /investors/financial-highlights |
| /announcements.aspx?ID=* | /investors/announcements/[slug] (map by ID) |
| /notice_meetings.aspx, /updates.aspx | /investors/meetings |
| /CBS.aspx | /investors/corporate-briefings |
| /shareholder.aspx, /free_float.aspx, /stock_exchanges.aspx, /share_register.aspx | /investors/shareholder-info |
| /corporate_calender.aspx | /investors/calendar |
| /inves_register.aspx | /investors/contact |
| /media.aspx | /news |
| /sustainbility.aspx, /environment.aspx | /sustainability, /sustainability/energy |
| /education.aspx, /health.aspx, /community.aspx, /social.aspx | /sustainability/community |
| /careers.aspx, /working_kohat.aspx, /our_culture.aspx, /CurrentJobs.aspx, /selection_process.aspx | /careers |
| /contact_us.aspx, /head_office.aspx, /registered_office.aspx, /sales_offices.aspx, /contact_us_form.aspx | /contact |
| /urdu-main.html | /ur |
| /pdf_files/*, /pdf_doc/* | Keep paths working (proxy or copy) so links in PSX filings don't break |

## 6. Content and assets needed from Kohat

- Photos: drone shot of the plant, kilns and control room, QC labs, white cement in use (terrazzo, marble), solar field, school, hospital block, tree planting, 3–5 long-serving staff portraits with quotes.
- Confirmed landmark projects (optional; the Projects section stays hidden until we have them).
- Logo in vector format; brand colours and fonts if any exist.
- Board profiles and photos; latest compliance certificate; credit rating report; pattern of shareholding (30 Jun 2026).
- Dealer list with cities (for the dealer finder).

## 7. Before launch

- **Clean up the hacked site:** remove the injected spam links, change all hosting and CMS credentials, and ask Google to re-crawl after launch.
- Migrate all existing PDFs (2008 →) with clean titles, period, and upload date.
