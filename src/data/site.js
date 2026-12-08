// Single source of truth for business details used in UI, meta tags and JSON-LD.

export const SITE = {
  name: "Sparktrum",
  url: "https://sparktrum.com",
  tagline: "AI automation & software studio",
  email: "contact@sparktrum.com",
  phone: "+1 415 906 3809",
  phoneE164: "+14159063809",
  whatsapp: "https://wa.me/14159063809",
  locality: "Atlanta",
  region: "GA",
  regionName: "Georgia",
  country: "US",
  foundingYear: "2019",
  logo: "/logo.png",
  logoWidth: 577,
  logoHeight: 216,
  ogImage: "/og-image.png",
  twitter: "@sparktrum",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/sparktrum" },
    { label: "Twitter / X", href: "https://www.twitter.com/sparktrum" },
    { label: "Instagram", href: "https://www.instagram.com/sparktrum" },
    { label: "Facebook", href: "https://www.facebook.com/sparktrum.io" },
  ],
  // Form-to-email relay (static site has no server). First submission sends an activation
  // email to SITE.email — click the link in it once, and all later submissions are delivered.
  formEndpoint: "https://formsubmit.co/ajax/contact@sparktrum.com",
  agenticDialogDemo: "https://dialog-ui.proudisland-ea2368db.francecentral.azurecontainerapps.io/",
};

export const absUrl = (path = "/") => SITE.url + path;
