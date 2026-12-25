export const LEGACY_SITE = "https://www.kohatcement.com";

export const company = {
  name: "Kohat Cement Company Limited",
  nameUr: "کوہاٹ سیمنٹ کمپنی لمیٹڈ",
  shortName: "Kohat Cement",
  symbol: "KOHC",
  psxUrl: "https://dps.psx.com.pk/company/KOHC",
  cuin: "0007693",
  ntn: "1758919-3",
  incorporated: 1980,
  tagline: "The Strength.",
  supportLine: "Where strength meets endurance.",
  email: "mis@kohatcement.com",
  lastUpdated: "17 December 2026",
  siteUrl: "https://www.kohatcement.com",
};

export const offices = [
  {
    name: "Registered office & factory",
    city: "Kohat",
    lines: ["Kohat Cement Factory", "Rawalpindi Road, Kohat"],
    ur: { name: "رجسٹرڈ آفس اور فیکٹری", city: "کوہاٹ", lines: ["کوہاٹ سیمنٹ فیکٹری", "راولپنڈی روڈ، کوہاٹ"] },
    phones: ["+92 922 560990"],
    fax: "+92 922 560405",
  },
  {
    name: "Head office",
    city: "Lahore",
    lines: ["36-37 P, Gulberg II", "Lahore"],
    ur: { name: "ہیڈ آفس", city: "لاہور", lines: ["36-37 پی، گلبرگ II", "لاہور"] },
    phones: ["+92 42 111 115 225 (111-KCCL)"],
    fax: "+92 42 3575 4990",
    email: "mis@kohatcement.com",
  },
  {
    name: "Sales office",
    city: "Peshawar",
    lines: ["Suite 309 & 310, Block C, 3rd Floor", "City Tower, University Road, Peshawar"],
    ur: { name: "سیلز آفس", city: "پشاور", lines: ["سوئٹ 309 اور 310، بلاک سی، تیسری منزل", "سٹی ٹاور، یونیورسٹی روڈ، پشاور"] },
    phones: ["+92 91 5702246"],
    fax: "+92 91 5704690",
  },
  {
    name: "Sales office",
    city: "Rawalpindi",
    lines: ["9 First Floor, Al-Amin Plaza", "The Mall, Cantt, Rawalpindi"],
    ur: { name: "سیلز آفس", city: "راولپنڈی", lines: ["9، پہلی منزل، الامین پلازہ", "دی مال، کینٹ، راولپنڈی"] },
    phones: ["+92 51 5701101"],
    fax: "+92 51 5701102",
  },
];

export const corporateInfo = {
  auditors: "A.F. Ferguson & Co., Chartered Accountants",
  legalAdvisor: "Imtiaz Siddiqui & Associates",
  companySecretary: "Mr. Mudasser Ashfaq",
  registrar: {
    name: "Hameed Majeed Associates (Pvt.) Limited",
    address: "1st Floor, H.M. House, 7-Bank Square, Lahore",
    phone: "+92 42 3723 5081-82",
    email: "shares@hmaconsultants.com",
    website: "https://www.hmaconsultants.com",
  },
  bankers: [
    "Allied Bank Limited",
    "Askari Bank Limited",
    "Bank Al Habib Limited",
    "Dubai Islamic Bank Limited",
    "Habib Bank Limited",
    "Habib Metropolitan Bank Limited",
    "JS Bank Limited",
    "MCB Bank Limited",
    "MCB Islamic Bank Limited",
    "National Bank of Pakistan",
    "Samba Bank Limited",
    "Soneri Bank Limited",
    "Standard Chartered Bank (Pakistan) Limited",
    "The Bank of Khyber",
    "The Bank of Punjab",
    "United Bank Limited",
  ],
  associatedCompanies: [
    { name: "ANS Capital (Pvt.) Limited", note: "Holding company, 60.09%" },
    { name: "Ultra Properties (Pvt.) Limited", note: "Wholly owned subsidiary, real estate (est. August 2025)" },
  ],
  permissibleBusiness:
    "Manufacture and sale of cement, including Ordinary Portland grey cement and white cement, and related activities permitted under the Company's memorandum of association.",
};

export const vision = "Be the best in the eyes of all stakeholders.";
export const visionUr = "تمام اسٹیک ہولڈرز کی نظر میں بہترین ہونا۔";
export const mission = [
  "Our customers with quality cement at competitive pricing.",
  "Our shareholders with good returns and sustainable growth.",
  "Our employees with care and career development opportunities.",
];
export const strategy =
  "Stay ahead of competition by adopting latest technology with efficient and progressive teamwork in an environment of good governance and professionalism.";

export const missionUr = [
  "اپنے صارفین کو مسابقتی قیمت پر معیاری سیمنٹ۔",
  "اپنے حصص یافتگان کو اچھا منافع اور پائیدار ترقی۔",
  "اپنے ملازمین کو دیکھ بھال اور کیریئر میں ترقی کے مواقع۔",
];
export const strategyUr =
  "جدید ترین ٹیکنالوجی اپنا کر، اچھی گورننس اور پیشہ ورانہ ماحول میں مؤثر اور ترقی پسند ٹیم ورک کے ذریعے مقابلے میں آگے رہنا۔";

export const timeline: {
  year: string;
  /** "now" is highlighted as the present; "next" is a planned project. */
  stage?: "now" | "next";
  title: string;
  text: string;
  ur: { year: string; title: string; text: string };
}[] = [
  { year: "1980", title: "Incorporated", text: "Kohat Cement Company is incorporated.", ur: { year: "1980", title: "قیام", text: "کوہاٹ سیمنٹ کمپنی کا قیام عمل میں آیا۔" } },
  { year: "1984", title: "First fire", text: "The State Cement Corporation commissions a 1,000 tonnes-a-day line at Kohat.", ur: { year: "1984", title: "پہلی بھٹی روشن", text: "اسٹیٹ سیمنٹ کارپوریشن نے کوہاٹ میں یومیہ 1,000 ٹن کی پیداواری لائن کا آغاز کیا۔" } },
  { year: "1992", title: "Privatised", text: "The Government of Pakistan privatises the company through open bidding.", ur: { year: "1992", title: "نجکاری", text: "حکومتِ پاکستان نے کھلی بولی کے ذریعے کمپنی کی نجکاری کی۔" } },
  { year: "1994", title: "Listed", text: "Shares are listed and offered to the public.", ur: { year: "1994", title: "اسٹاک ایکسچینج میں اندراج", text: "حصص کا اندراج ہوا اور انہیں عوام کے لیے پیش کیا گیا۔" } },
  { year: "1996", title: "Rebuilt stronger", text: "Line I is upgraded with German engineering (KHD) to 1,800 tonnes a day.", ur: { year: "1996", title: "پہلے سے مضبوط", text: "جرمن انجینئرنگ (KHD) کی مدد سے لائن I کی صلاحیت بڑھا کر یومیہ 1,800 ٹن کی گئی۔" } },
  { year: "2005", title: "White cement", text: "Line II starts making white cement, sold as Kohat Super White.", ur: { year: "2005", title: "سفید سیمنٹ", text: "لائن II پر سفید سیمنٹ کی تیاری شروع ہوئی، جو کوہاٹ سپر وائٹ کے نام سے فروخت ہوتا ہے۔" } },
  { year: "2008", title: "Going big", text: "Line III adds 6,700 tonnes a day, raised to 7,064 in 2024.", ur: { year: "2008", title: "بڑا قدم", text: "لائن III نے یومیہ 6,700 ٹن کا اضافہ کیا، جسے 2024 میں بڑھا کر 7,064 ٹن کیا گیا۔" } },
  { year: "2020", title: "Line IV", text: "A fourth line adds 7,428 tonnes a day.", ur: { year: "2020", title: "لائن IV", text: "چوتھی لائن نے یومیہ 7,428 ٹن کا اضافہ کیا۔" } },
  { year: "2023", title: "Solar power", text: "A 10 MW solar plant is commissioned in August, expanded to 17.66 MW by 2026 on the way to 20 MW.", ur: { year: "2023", title: "شمسی توانائی", text: "اگست میں 10 میگاواٹ کا سولر پلانٹ چالو ہوا، جسے 2026 تک بڑھا کر 17.66 میگاواٹ کیا گیا اور ہدف 20 میگاواٹ ہے۔" } },
  { year: "Today", stage: "now", title: "5 million tonnes", text: "Total clinker capacity of 5.02 million tonnes a year, powered partly by our own solar and waste heat.", ur: { year: "آج", title: "50 لاکھ ٹن", text: "سالانہ 5.02 ملین ٹن کلنکر کی کل صلاحیت، جس کی بجلی کا ایک حصہ ہمارے اپنے شمسی اور ویسٹ ہیٹ پلانٹس سے آتا ہے۔" } },
  // No date: the company has not announced one (see docs/site-plan.md).
  { year: "Next", stage: "next", title: "Khushab, Punjab", text: "A new greenfield cement line, our first outside Kohat. Site infrastructure is under way.", ur: { year: "آگے", title: "خوشاب، پنجاب", text: "سیمنٹ کی نئی گرین فیلڈ پیداواری لائن، کوہاٹ سے باہر ہمارا پہلا پلانٹ۔ سائٹ پر بنیادی ڈھانچے کا کام جاری ہے۔" } },
];

export const board = [
  { name: "Mr. Aizaz Mansoor Sheikh", role: "Chairman, Non-Executive Director", profile: "https://kohatcement.com/profile/Detailed%20Profile%20-%20Mr.%20Aizaz%20Mansoor%20Sheikh.pdf" },
  { name: "Mr. Nadeem Atta Sheikh", role: "Chief Executive", profile: "https://kohatcement.com/profile/Detailed%20Profile%20-%20Mr.%20Nadeem%20Atta%20Sheikh.pdf" },
  { name: "Mr. Ahmad Sajjad Khan", role: "Independent Non-Executive Director", profile: "https://kohatcement.com/profile/Detailed%20Profile%20-%20Mr.%20Ahmad%20Sajjad%20Khan.pdf" },
  { name: "Mr. Talha Saeed Ahmed", role: "Independent Non-Executive Director", profile: "https://kohatcement.com/profile/Detailed%20Profile%20-%20Mr.%20Talha%20Saeed%20Ahmed.pdf" },
  { name: "Mrs. Hijab Tariq", role: "Non-Executive Director", profile: "https://kohatcement.com/profile/Detailed%20Profile%20-%20Mrs.%20Hijab%20Tariq.pdf" },
  { name: "Mr. Muhammad Rehman Sheikh", role: "Non-Executive Director", profile: "https://kohatcement.com/profile/Detailed%20Profile%20-%20Mr.%20Muhammad%20Rehman%20Sheikh.pdf" },
  { name: "Mr. Muhammad Atta Tanseer Sheikh", role: "Non-Executive Director", profile: "https://kohatcement.com/profile/Detailed%20Profile%20-%20Mr.%20Muhammad%20Atta%20Tanseer%20Sheikh.pdf" },
  { name: "Mr. Hamza Atta Sheikh", role: "Non-Executive Director", profile: "https://kohatcement.com/profile/Detailed%20Profile%20-%20Mr.%20Hamza%20Atta%20Sheikh.pdf" },
];

export const committees = [
  {
    name: "Audit Committee",
    members: [
      { name: "Mr. Talha Saeed Ahmed", role: "Chairman" },
      { name: "Mr. Aizaz Mansoor Sheikh", role: "Member" },
      { name: "Mr. Hamza Atta Sheikh", role: "Member" },
    ],
  },
  {
    name: "Human Resource & Remuneration Committee",
    members: [
      { name: "Mr. Ahmad Sajjad Khan", role: "Chairman" },
      { name: "Mr. Nadeem Atta Sheikh", role: "Member" },
      { name: "Mr. Muhammad Rehman Sheikh", role: "Member" },
    ],
  },
];

/** Urdu labels for board and committee roles; names stay as written. */
export const roleUr: Record<string, string> = {
  "Chairman, Non-Executive Director": "چیئرمین، نان ایگزیکٹو ڈائریکٹر",
  "Chief Executive": "چیف ایگزیکٹو",
  "Independent Non-Executive Director": "آزاد نان ایگزیکٹو ڈائریکٹر",
  "Non-Executive Director": "نان ایگزیکٹو ڈائریکٹر",
  "Chairman": "چیئرمین",
  "Member": "رکن",
};

export const committeeNameUr: Record<string, string> = {
  "Audit Committee": "آڈٹ کمیٹی",
  "Human Resource & Remuneration Committee": "ہیومن ریسورس اور معاوضہ کمیٹی",
};
