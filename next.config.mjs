// Old website addresses and the new, shorter page that replaces each one.
// They keep Google results, bookmarks and printed links working.
const oldPages = {
  "/home-health-care-about-us": "/about-us",
  "/home-health-care-services": "/services",
  "/home-health-care-home-health": "/services/home-health",
  "/home-health-care-companion-services": "/services/companion-services",
  "/home-health-care-homemaker-services": "/services/homemaker-services",
  "/home-health-care-appointment-companion": "/services/appointment-companion",
  "/home-health-care-dementia-care": "/services/dementia-care",
  "/home-health-care-careers": "/careers",
  "/home-health-application": "/careers/home-health",
  "/open-positions": "/careers/open-positions",
  "/home-health-care-enrollment": "/enrollment",
  "/home-health-care-resources": "/resources",
  "/home-health-care-contact-us": "/contact-us",
  "/home-health-care-set-an-appointment": "/appointment",
  "/home-health-care-client-satisfaction-survey": "/survey",
  "/home-health-care-submit-your-referrals": "/referrals",
  "/home-health-care-our-location": "/location",
  "/services-map": "/location",
  "/home-health-care-stories-from-clients": "/stories",
};

export default {
  images: {
    // Image quality levels the website may use (75 is the default, 85 is for the home slider)
    qualities: [75, 85],
    remotePatterns: [{ protocol: "https", hostname: "abilitycareservices.com" }],
  },
  async redirects() {
    return Object.entries(oldPages).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};
