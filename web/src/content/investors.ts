import type { AnnouncementGroup, DocumentLink } from "./types";

const DOC = "https://kohatcement.com";

/** Annual Report 2026, "Key financial data for the last six years". PKR million unless stated. */
export const financialYears = ["FY2026", "FY2025", "FY2024", "FY2023", "FY2022", "FY2021"] as const;

export const financialHighlights: { label: string; unit: string; values: number[]; decimals?: number }[] = [
  { label: "Net sales", unit: "PKR m", values: [38531, 37536, 38648, 38922, 32877, 24057] },
  { label: "Gross profit", unit: "PKR m", values: [13648, 14892, 11256, 10433, 9812, 5965] },
  { label: "EBITDA", unit: "PKR m", values: [17406, 19362, 15636, 12326, 10581, 6634] },
  { label: "Profit before tax", unit: "PKR m", values: [15968, 17747, 13776, 10469, 8925, 4886] },
  { label: "Profit after tax", unit: "PKR m", values: [10697, 11575, 8893, 5821, 5024, 3498] },
  { label: "Shareholders' equity", unit: "PKR m", values: [58654, 47955, 41090, 32610, 27246, 22224] },
];

export const ratios: { label: string; unit: string; values: number[]; decimals: number }[] = [
  { label: "Gross profit margin", unit: "%", values: [35.42, 39.67, 29.13, 26.8, 29.84, 24.8], decimals: 2 },
  { label: "Net profit margin", unit: "%", values: [27.76, 30.84, 23.01, 14.96, 15.28, 14.54], decimals: 2 },
  { label: "EBITDA margin", unit: "%", values: [45.17, 51.58, 40.46, 31.67, 32.18, 27.57], decimals: 2 },
  { label: "Return on equity", unit: "%", values: [18.24, 24.14, 21.64, 17.85, 18.44, 15.74], decimals: 2 },
  { label: "Earnings per share", unit: "PKR", values: [11.64, 11.97, 9.06, 5.8, 5.0, 3.48], decimals: 2 },
  { label: "Price / earnings ratio", unit: "x", values: [9.46, 6.32, 5.41, 5.99, 5.2, 11.86], decimals: 2 },
  { label: "Break-up value per share", unit: "PKR", values: [63.8, 49.58, 41.84, 32.47, 27.13, 22.13], decimals: 2 },
  { label: "Market value per share (closing)", unit: "PKR", values: [110.12, 75.67, 49.0, 34.69, 26.03, 41.3], decimals: 2 },
  { label: "Current ratio", unit: "x", values: [3.75, 3.31, 2.9, 2.31, 1.87, 1.3], decimals: 2 },
  { label: "Interest coverage", unit: "x", values: [105.07, 51.72, 21.34, 15.14, 17.6, 10.45], decimals: 2 },
];

export const ratiosFootnote =
  "Per-share figures for all years are stated on shares of Rs. 2 each, following the 5-for-1 share split approved on 7 August 2025. No cash or stock dividend was declared for FY2021 to FY2026. Source: Annual Report 2026.";

export const latestQuarter = {
  title: "Q1 FY2027 (three months to 30 September 2026)",
  items: [
    { label: "Net sales", value: "PKR 11,837m", change: "+15.1%" },
    { label: "Gross profit", value: "PKR 4,945m", change: "+39.8%" },
    { label: "Operating profit", value: "PKR 4,308m", change: "+40.9%" },
  ],
  source: "Corporate Briefing FY2026 & Q1 FY27",
};

export const shareInfo = {
  totalShares: 919306485,
  freeFloat: 193204327,
  freeFloatDate: "30 June 2026",
  faceValue: "Rs. 2",
  rating: { agency: "PACRA", longTerm: "A+", shortTerm: "A1", outlook: "Stable", note: "Maintained, as reported in the Annual Report 2026" },
};

export const shareholdingCategories = [
  { label: "Associated companies (ANS Capital, Kohat Cement Educational Trust)", shares: 553171825, pct: 60.17 },
  { label: "Directors, CEO, spouses and minor children", shares: 168625283, pct: 18.34 },
  { label: "General public (local and foreign)", shares: 91932793, pct: 10.0 },
  { label: "Mutual funds", shares: 82855842, pct: 9.01 },
  { label: "Others (joint stock companies, provident funds, etc.)", shares: 19536408, pct: 2.13 },
  { label: "Banks, DFIs, NBFIs, insurance, NIT & ICP, modarabas", shares: 3184334, pct: 0.35 },
];

export const financialCalendar = [
  { event: "Annual General Meeting", date: "22 October 2026", status: "held" as const },
  { event: "First quarter results (to 30 September 2026)", date: "Last week of October 2026", status: "held" as const },
  { event: "Corporate briefing session", date: "19 November 2026", status: "held" as const },
  { event: "Half-year results (to 31 December 2026)", date: "First week of February 2027", status: "upcoming" as const },
  { event: "Third quarter results (to 31 March 2027)", date: "Third week of April 2027", status: "upcoming" as const },
  { event: "Annual results (year to 30 June 2027)", date: "Third week of August 2027", status: "upcoming" as const },
];

export const announcementGroups: AnnouncementGroup[] = [
  {
    id: "cbs-fy2026",
    title: "Corporate Briefing Session FY2026 & Q1 FY27",
    category: "briefings",
    date: "2026-11-19",
    documents: [
      { title: "Notice of corporate briefing session", url: `${DOC}/pdf_doc/CBS%202026.pdf`, kind: "pdf" },
      { title: "Presentation", url: `${DOC}/pdf_doc/Corporate%20Briefing%20Session%20FY2026%20Final.pdf`, kind: "pdf", date: "2026-11-19" },
    ],
  },
  {
    id: "agm-2026",
    title: "Annual General Meeting 2026",
    category: "general-meetings",
    date: "2026-10-22",
    summary: "Held on 22 October 2026. Notice issued 1 October 2026.",
    documents: [
      { title: "Consolidated results of the AGM", url: `${DOC}/pdf_doc/Consolidated%20results%20of%20Annual%20General.pdf`, kind: "pdf", date: "2026-10-22" },
      { title: "Report of the scrutinizer (Annexure III)", url: `${DOC}/pdf_doc/KCCL%20Report%20of%20Scrutinizer%20-%20AGM%202026%20(JAR).pdf`, kind: "pdf", date: "2026-10-22" },
      { title: "Notice of Annual General Meeting", url: `${DOC}/pdf_doc/Kohat%20Cement%20Notice%20of%20AGM%202026.pdf`, kind: "pdf", date: "2026-10-01" },
      { title: "Proxy form (English)", url: `${DOC}/pdf_doc/Proxy%20Form-English.pdf`, kind: "pdf", date: "2026-10-01" },
      { title: "Proxy form (Urdu)", url: `${DOC}/pdf_doc/Proxy%20Form-Urdu.pdf`, kind: "pdf", date: "2026-10-01" },
      { title: "Ballot paper for voting by post (special business)", url: `${DOC}/pdf_doc/Ballot%20Paper%20for%20voting%20through%20Post%20for%20the%20Special%20Business.pdf`, kind: "pdf", date: "2026-10-01" },
      { title: "Request form: video-link facility", url: `${DOC}/pdf_doc/Request%20Form%20for%20video%20conference%20facility%20to%20attend%20AGM.pdf`, kind: "pdf", date: "2026-10-01" },
      { title: "Request form: attend via Zoom", url: `${DOC}/pdf_doc/Request%20Form%20to%20attend%20AGM%20online%20through%20ZOOM.pdf`, kind: "pdf", date: "2026-10-01" },
      { title: "Request form: hard copy of financial statements", url: `${DOC}/pdf_doc/Standard%20Request%20Forms%20(Hard%20copy%20of%20Annual%20Accounts)-Website%20update.pdf`, kind: "pdf", date: "2026-10-01" },
    ],
  },
  {
    id: "agm-2025",
    title: "Annual General Meeting 2025",
    category: "general-meetings",
    date: "2025-10-13",
    summary: "Held on 13 October 2025.",
    documents: [
      { title: "Consolidated results of the AGM", url: `${DOC}/agm/oct25/Consolidated%20results%20of%20Annual%20General.pdf`, kind: "pdf", date: "2025-10-13" },
    ],
  },
  {
    id: "egm-aug-2025",
    title: "Extraordinary General Meeting, 7 August 2025 (share split)",
    category: "general-meetings",
    date: "2025-08-07",
    summary: "Shareholders approved a 5-for-1 share split, reducing face value from Rs. 10 to Rs. 2.",
    documents: [
      { title: "Consolidated results of voting", url: `${DOC}/agm24/agm25/Consolidated%20results%20of%20voting-(Extraordinary%20General%20Meeting%20held%20on%2007-08-2025).pdf`, kind: "pdf", date: "2025-08-07" },
      { title: "Report of the scrutinizer (Annexure III)", url: `${DOC}/agm24/agm25/KCCL%20Report%20of%20Scrutinizer%20Annexure%20III.pdf`, kind: "pdf", date: "2025-08-07" },
      { title: "Proxy form (Urdu)", url: `${DOC}/agm24/agm25/Proxy%20Form-Urdu.pdf`, kind: "pdf", date: "2025-07-16" },
      { title: "Postal ballot", url: `${DOC}/agm24/agm25/Postal%20Ballot.pdf`, kind: "pdf", date: "2025-07-16" },
      { title: "Request form: video-link facility", url: `${DOC}/agm24/agm25/Request%20Form%20for%20video%20conference%20facility%20to%20attend%20EOGM.pdf`, kind: "pdf", date: "2025-07-16" },
      { title: "Request form: attend via Zoom", url: `${DOC}/agm24/agm25/Request%20Form%20to%20attend%20EOGM%20online%20through%20ZOOM.pdf`, kind: "pdf", date: "2025-07-16" },
    ],
  },
  {
    id: "election-2025",
    title: "Election of Directors, 28 June 2025",
    category: "elections",
    date: "2025-06-28",
    summary: "Eight directors were elected unopposed for a three-year term.",
    documents: [
      { title: "Profile: Mr. Aizaz Mansoor Sheikh", url: `${DOC}/profile/Detailed%20Profile%20-%20Mr.%20Aizaz%20Mansoor%20Sheikh.pdf`, kind: "pdf" },
      { title: "Profile: Mr. Nadeem Atta Sheikh", url: `${DOC}/profile/Detailed%20Profile%20-%20Mr.%20Nadeem%20Atta%20Sheikh.pdf`, kind: "pdf" },
      { title: "Profile: Mr. Ahmad Sajjad Khan", url: `${DOC}/profile/Detailed%20Profile%20-%20Mr.%20Ahmad%20Sajjad%20Khan.pdf`, kind: "pdf" },
      { title: "Profile: Mr. Talha Saeed Ahmed", url: `${DOC}/profile/Detailed%20Profile%20-%20Mr.%20Talha%20Saeed%20Ahmed.pdf`, kind: "pdf" },
      { title: "Profile: Mrs. Hijab Tariq", url: `${DOC}/profile/Detailed%20Profile%20-%20Mrs.%20Hijab%20Tariq.pdf`, kind: "pdf" },
      { title: "Profile: Mr. Muhammad Rehman Sheikh", url: `${DOC}/profile/Detailed%20Profile%20-%20Mr.%20Muhammad%20Rehman%20Sheikh.pdf`, kind: "pdf" },
      { title: "Profile: Mr. Muhammad Atta Tanseer Sheikh", url: `${DOC}/profile/Detailed%20Profile%20-%20Mr.%20Muhammad%20Atta%20Tanseer%20Sheikh.pdf`, kind: "pdf" },
      { title: "Profile: Mr. Hamza Atta Sheikh", url: `${DOC}/profile/Detailed%20Profile%20-%20Mr.%20Hamza%20Atta%20Sheikh.pdf`, kind: "pdf" },
      { title: "Full filing history on the Pakistan Stock Exchange", url: "https://dps.psx.com.pk/company/KOHC", kind: "external" },
    ],
  },
  {
    id: "dividends-archive",
    title: "Dividends and unclaimed shares (archive)",
    category: "dividends",
    date: "2018-10-24",
    documents: [
      { title: "Guidelines to register for the Centralized Cash Dividend Register (CCDR)", url: `${DOC}/pdf_files/CCDR-Registration-Guidelines.pdf`, kind: "pdf", date: "2018-10-24" },
      { title: "Unclaimed shares and dividends to be vested with the Federal Government (Section 244)", url: `${DOC}/pdf/Final%20Detail%20for%20Sec%20244.pdf`, kind: "pdf", date: "2018-03-29" },
      { title: "Unissued dividend warrants: 1st interim dividend FY2015-16", url: `${DOC}/pdf_files/Shareholders%20without%20CNIC%20-%20Ist%20interim%20dividend%202015-16.pdf`, kind: "pdf", date: "2016-03-24" },
      { title: "Unissued dividend warrants: final dividend FY2014-15", url: `${DOC}/pdf/Dividend%20withheld%20-%20Addresses.pdf`, kind: "pdf", date: "2015-10-15" },
      { title: "Unissued dividend warrants: 1st interim dividend FY2014-15", url: `${DOC}/pdf/Shareholders%20without%20CNIC%20-%20Ist%20Interim%20Dividend%202014-15%20Website.pdf`, kind: "pdf", date: "2015-08-22" },
      { title: "Withholding of final dividend, year ended 30 June 2014", url: `${DOC}/pdf/Notice%20to%20shareholders.pdf`, kind: "pdf", date: "2015-03-29" },
    ],
  },
];

export const governanceDocuments: DocumentLink[] = [
  { title: "Code of Conduct", url: `${DOC}/policy/Code%20of%20Conduct.pdf`, kind: "pdf" },
  { title: "Whistle-blowing Policy", url: `${DOC}/policy/Kohat%20Cement%20-%20Whistle%20Blowing%20Policy%20.pdf`, kind: "pdf" },
  { title: "Risk Management Policy", url: `${DOC}/pdf_files/Risk%20Management%20Policy-Website%20Placement.pdf`, kind: "pdf" },
  { title: "Internal Control Policy", url: `${DOC}/pdf_doc/Internal%20Control%20Policy.pdf`, kind: "pdf" },
  { title: "Directors' Remuneration Policy", url: `${DOC}/pdf_files/Directors%20Remuneration%20Policy-Website%20Placement.pdf`, kind: "pdf" },
  { title: "Gender Diversity Policy", url: `${DOC}/pdf_doc/Gender%20Diversity%20Policy-Final.pdf`, kind: "pdf" },
  { title: "Terms of Reference: Audit Committee", url: `${DOC}/pdf_doc/Terms%20of%20Reference%20of%20the%20Board%20Audit%20Committee.pdf`, kind: "pdf" },
  { title: "Terms of Reference: HR & Remuneration Committee", url: `${DOC}/pdf_doc/Terms%20of%20Reference%20of%20the%20Board%20HR%26R%20Committee.pdf`, kind: "pdf" },
];

export const complianceStatement: DocumentLink = {
  title: "Statement of Compliance with the Listed Companies (Code of Corporate Governance) Regulations, 2019, with the auditor's review report (Annual Report 2026, pages 59–65)",
  url: "https://www.kohatcement.com/pdf_files/reports/639264929004034218_Kohat_Cement_AR_2026.pdf#page=61",
  kind: "pdf",
};
