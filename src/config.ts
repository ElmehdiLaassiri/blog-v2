export const SITE = {
  website: "https://elmehdilaassiri.github.io/", // TODO: change to your Vercel/custom domain before launch
  author: "Elmehdi Laassiri",
  profile: "https://github.com/ElmehdiLaassiri",
  desc: "Pentesting methodology and security research — HTB/PortSwigger writeups, Active Directory attacks and offensive-security notes.",
  title: "Elmehdi Laassiri",
  ogImage: "astropaper-og.jpg",
  lightAndDarkMode: false,
  postPerIndex: 10,
  postPerPage: 10,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: true, // show back button in post detail
  editPost: {
    enabled: false,
    text: "Edit page",
    url: "https://github.com/ElmehdiLaassiri/Blog-v2-/edit/main/",
  },
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "en", // html lang code. Set this empty and default will be "en"
  timezone: "Asia/Bangkok", // Default global timezone (IANA format) https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
} as const;
