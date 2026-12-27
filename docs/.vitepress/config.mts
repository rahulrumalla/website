import { defineConfig } from "vitepress";

const GOOGLE_TAG_MANAGER = process.env.GOOGLE_TAG_MANAGER;

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Rahul Rumalla",
  description:
    "CEO of Safe Labs | Chair, Strategy Committee, Safe Ecosystem Foundation | Writer on Web3 infrastructure and self-custody",
  head: [
    [
      "link",
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
    ],
    [
      "link",
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossorigin: "",
      },
    ],
    [
      "link",
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Space+Grotesk:wght@500;600&display=swap",
      },
    ],
    [
      "meta",
      {
        name: "description",
        content:
          "Rahul Rumalla - CEO of Safe Labs and Chair of the Strategy Committee at the Safe Ecosystem Foundation, building infrastructure for digital ownership and self-custody in Web3",
      },
    ],
    [
      "meta",
      {
        property: "og:title",
        content: "Rahul Rumalla",
      },
    ],
    [
      "meta",
      {
        property: "og:description",
        content:
          "CEO of Safe Labs | Chair, Strategy Committee, Safe Ecosystem Foundation | Writer on Web3 infrastructure and self-custody",
      },
    ],
    [
      "script",
      {
        async: "",
        src: `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_MANAGER}`,
      },
    ],
    [
      "script",
      {},
      `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${GOOGLE_TAG_MANAGER}');`,
    ],
  ],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "Home", link: "/" },
      { text: "About", link: "/about" },
      { text: "Current focus", link: "/now" },
      { text: "Writing", link: "/writing" },
      { text: "Speaking", link: "/speaking" },
      { text: "Contact", link: "/contact" },
    ],

    socialLinks: [
      { icon: "github", link: "https://github.com/rahulrumalla" },
      { icon: "linkedin", link: "https://linkedin.com/in/rahul-rumalla" },
      { icon: "twitter", link: "https://twitter.com/rsquare" },
    ],

    footer: {
      message: "",
      copyright: "© 2025 Rahul Rumalla · RSQUARE UG",
    },
  },
});
