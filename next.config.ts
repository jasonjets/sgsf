import type { NextConfig } from "next";

/** Old Wix page slugs → new pages, so links already shared keep working. */
const wixRedirects: [string, string][] = [
  ["/new-home", "/"],
  ["/home", "/"],
  ["/about-us", "/about"],
  ["/who-we-are", "/about"],
  ["/giving", "/donate"],
  ["/calendar", "/events#calendar"],
  ["/newsletters", "/impact#newsletters"],
  ["/our-founder", "/about#team"],
  ["/about-5", "/about#team"],
  ["/about-1", "/about#team"],
  ["/meet-our-board", "/about#board"],
  ["/leadership", "/about#leadership"],
  ["/partners", "/about#partners"],
  ["/alumna", "/alumnae"],
  ["/success-stories", "/news"],
  ["/data-reports", "/impact#report"],
  ["/gallery", "/events#gallery"],
  ["/internships", "/programs/internships"],
  ["/post/sgsfturns9", "/news/sgsf-turns-9"],
  ["/mentor-membership-program", "/programs/mentor-membership"],
  ["/supper-girls-in-stem-mentorship", "/programs/mentor-membership"],
  ["/groups", "/programs/mentor-membership"],
  ["/collegiate-ambassadors", "/programs"],
  ["/programs/collegiate-ambassadors", "/programs"],
  ["/workforce-bootcamps", "/programs"],
  ["/superlady-network", "/programs"],
  ["/programs/superlady-network", "/programs"],
  ["/mentor", "/get-involved#mentor"],
  ["/volunteer", "/get-involved#volunteer"],
  ["/become-a-sponsor", "/get-involved#sponsor"],
  ["/contact-4", "/get-involved#contact"],
  ["/contact", "/get-involved#contact"],
  ["/contact-us", "/get-involved#contact"],
  ["/donations", "/donate"],
  ["/monthly-giving", "/donate"],
  ["/donation-thank-you-page", "/donate"],
  ["/events-1", "/events"],
  ["/blog", "/news"],
  ["/accessibility-statement", "/accessibility"],
  ["/english-privacy-policy", "/privacy"],
  ["/english-terms-conditions", "/terms"],
  ["/english-refund-policy", "/terms"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...wixRedirects.map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: "/post/:slug", destination: "/news/:slug", permanent: true },
      { source: "/event-details-registration/:slug", destination: "/events", permanent: true },
      { source: "/group-page/:path*", destination: "/programs/mentor-membership", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
