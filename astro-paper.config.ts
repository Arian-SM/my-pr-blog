import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    // Live blog URL. For a GitHub Pages project site this is
    // https://<username>.github.io/<repo-name>/
    // The /my-pr-blog path is picked up automatically as the site's base path.
    url: "https://arian-sm.github.io/my-pr-blog/",
    title: "Arian Shirmohammadi",
    description:
      "My personal blog — notes, ideas and things I learn along the way.",
    author: "Arian",
    profile: "https://github.com/Arian-SM",
    lang: "en",
    timezone: "Asia/Tehran",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/Arian-SM/my-pr-blog/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  // Comments are powered by Waline and shown on post pages.
  // Server hosted on Vercel with COMMENT_AUDIT=true: new comments wait for
  // your approval at https://my-pr-blog-comments.vercel.app/ui
  comments: {
    provider: "waline",
    serverURL: "https://my-pr-blog-comments.vercel.app",
  },
  socials: [
    { name: "github", url: "https://github.com/Arian-SM" },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/in/arian-shirmohammadi-30195217b/",
    },
    { name: "mail", url: "mailto:arian.shirmohammadii@gmail.com" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/sharing/share-offsite/?url=",
      linkTitle: "Share this post on LinkedIn",
    },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
