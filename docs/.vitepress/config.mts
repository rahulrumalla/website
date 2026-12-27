import { defineConfig, type HeadConfig } from "vitepress";

// The "pa-..." name from the Plausible site snippet. It is public, not a secret.
// Analytics stay off while this is empty.
const PLAUSIBLE_SCRIPT = "";

const analytics: HeadConfig[] = PLAUSIBLE_SCRIPT
  ? [
      [
        "script",
        { async: "", src: `https://plausible.io/js/${PLAUSIBLE_SCRIPT}.js` },
      ],
      [
        "script",
        {},
        `window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
plausible.init()`,
      ],
    ]
  : [];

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
    ...analytics,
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
