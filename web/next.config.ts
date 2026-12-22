import type { NextConfig } from "next";

// Every page of the old ASP.NET site maps to its new home (permanent redirects keep search rankings).
const legacyRedirects: Record<string, string> = {
  "/Home.aspx": "/",
  "/default.aspx": "/",
  "/urdu-main.html": "/ur",
  "/about_us.aspx": "/about",
  "/about_history.aspx": "/about",
  "/about_corp_info.aspx": "/investors#corporate-information",
  "/about_vision.aspx": "/about#vision",
  "/about_corp_stratg.aspx": "/about#vision",
  "/about_board.aspx": "/about#leadership",
  "/about_orgChart.aspx": "/about#leadership",
  "/about_corp_goverance.aspx": "/investors/governance",
  "/product_main.aspx": "/products",
  "/portland_cement.aspx": "/products#grey",
  "/white_cement.aspx": "/products#white",
  "/quality_assurance.aspx": "/products#quality",
  "/certifications.aspx": "/products#quality",
  "/customer_services.aspx": "/contact",
  "/invester_relations.aspx": "/investors",
  "/financial_reports.aspx": "/investors/financial-reports",
  "/latest_annual_fs.aspx": "/investors/financial-reports",
  "/latest_quarter_fs.aspx": "/investors/financial-reports",
  "/directors_report.aspx": "/investors/financial-reports",
  "/financial_highlights.aspx": "/investors#financial-highlights",
  "/announcements.aspx": "/investors/announcements",
  "/notice_meetings.aspx": "/investors/announcements",
  "/updates.aspx": "/investors/announcements#agm-2026",
  "/CBS.aspx": "/investors/announcements#cbs-fy2026",
  "/corporate_calender.aspx": "/investors/announcements",
  "/media.aspx": "/investors/announcements",
  "/shareholder.aspx": "/investors/shareholder-information",
  "/free_float.aspx": "/investors/shareholder-information",
  "/stock_exchanges.aspx": "/investors/shareholder-information",
  "/share_register.aspx": "/investors/shareholder-information",
  "/inves_register.aspx": "/investors/shareholder-information#complaints",
  "/sustainbility.aspx": "/sustainability",
  "/environment.aspx": "/sustainability#energy",
  "/education.aspx": "/sustainability#community",
  "/health.aspx": "/sustainability#community",
  "/community.aspx": "/sustainability#community",
  "/social.aspx": "/sustainability#people",
  "/careers.aspx": "/careers",
  "/working_kohat.aspx": "/careers",
  "/our_culture.aspx": "/careers",
  "/selection_process.aspx": "/careers",
  "/CurrentJobs.aspx": "/careers",
  "/tips_for_interview2.aspx": "/careers",
  "/contact_us.aspx": "/contact",
  "/contact_us_form.aspx": "/contact#enquiry",
  "/head_office.aspx": "/contact",
  "/registered_office.aspx": "/contact",
  "/sales_offices.aspx": "/contact",
  "/Privacy-Policy.aspx": "/privacy",
  "/Disclaimer.aspx": "/disclaimer",
  "/Sitemap.aspx": "/sitemap.xml",
};

const isProd = process.env.NODE_ENV === "production";

const csp = [
  "default-src 'self'",
  // Next.js injects inline bootstrap scripts; dev mode also needs eval for fast refresh.
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isProd ? "" : " ws:"}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "object-src 'none'",
].join("; ");

const serverConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  redirects() {
    return Object.entries(legacyRedirects).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

/**
 * GitHub Pages preview: a static export served under /<repo>. Proxy, redirects and headers need a server, so
 * scripts/build-pages.sh sets these aside and moves the English pages from /en to the site root afterwards.
 */
const pagesBasePath = process.env.PAGES_BASE_PATH ?? "";
const pagesConfig: NextConfig = {
  output: "export",
  basePath: pagesBasePath,
  trailingSlash: true,
  images: { loader: "custom", loaderFile: "./src/lib/pagesImageLoader.ts" },
  env: { NEXT_PUBLIC_BASE_PATH: pagesBasePath },
  poweredByHeader: false,
  turbopack: serverConfig.turbopack,
};

export default process.env.GITHUB_PAGES === "1" ? pagesConfig : serverConfig;
