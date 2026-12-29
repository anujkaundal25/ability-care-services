// The old, longer page addresses. They open the new short ones, so old links keep working.
const oldPages = {
  "/home-health-care-about-us": "/about-us",
  "/home-health-care-services": "/services",
  "/home-health-care-enrollment": "/enrollment",
  "/home-health-care-resources": "/resources",
  "/home-health-care-contact-us": "/contact-us",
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
