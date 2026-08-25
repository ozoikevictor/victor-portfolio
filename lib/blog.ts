export const posts = [
  {
    slug: "full-stack-foundations",
    category: "Full Stack",
    title: "Full-Stack Foundations That Make Projects Easier to Grow",
    excerpt:
      "How clear routes, reusable UI and clean data flow make a small project easier to maintain.",
    date: "August 25, 2026",
    readTime: "6 min read",
    references: [
      { label: "React documentation", href: "https://react.dev/learn" },
      { label: "Next.js App Router documentation", href: "https://nextjs.org/docs/app" },
    ],
    sections: [
      {
        heading: "Start with the user journey",
        body: "A full-stack project becomes easier to improve when the foundation is simple enough to understand and strong enough to extend. Before thinking about folders and libraries, I like to ask what the visitor is trying to do. On a portfolio, the visitor wants to know who I am, what I can build, what projects prove it and how to contact me. On a buying-and-selling product like VENDORAQ, the visitor wants to browse, understand an item and take the next action.",
      },
      {
        heading: "Use components to reduce confusion",
        body: "React encourages developers to think in components: small pieces of UI that can be composed into full pages. A navigation bar, project card, article card or contact section should behave consistently wherever it appears. This makes the project easier to update because the same idea is not repeated in many places.",
      },
      {
        heading: "Keep routing understandable",
        body: "Modern frameworks such as Next.js support file-based routing, where pages map naturally to URLs. Even in a portfolio, the same idea matters. A real page for About, Projects, Services, Blog and Contact is easier to share, easier to index and clearer than making every navigation item jump around one long landing page.",
      },
      {
        heading: "Good projects are readable projects",
        body: "Readable code and readable content work together. The visitor should not struggle to understand the site, and the developer should not struggle to update it. That is why I prefer clear names, direct descriptions and page structures that make the next improvement obvious.",
      },
    ],
  },
  {
    slug: "testing-that-protects-users",
    category: "Testing",
    title: "Testing That Protects Users, Not Just Code",
    excerpt:
      "A practical testing mindset for portfolios, e-commerce flows and submission-ready projects.",
    date: "August 25, 2026",
    readTime: "5 min read",
    references: [
      { label: "web.dev: What testing is", href: "https://web.dev/learn/testing/get-started/what-testing-is" },
    ],
    sections: [
      {
        heading: "Test the important paths first",
        body: "Testing is not only about proving that a function returns the right value. It is about protecting the experience people came for. If a buyer cannot open a product page, if a contact form is confusing or if a navigation link goes nowhere, the project has failed in a way the user can feel immediately.",
      },
      {
        heading: "Use the right level of test",
        body: "web.dev explains the common testing pyramid idea: smaller tests are usually faster and easier to write, while end-to-end tests cover wider user journeys but are more complex. I find this useful because it reminds me not to rely on only one style of testing. A project needs quick checks for small logic and broader checks for the pages people actually use.",
      },
      {
        heading: "Manual review still matters",
        body: "Before submission, I always want to click through the site like a real visitor. Automated tests can catch many problems, but visual issues, unclear wording and awkward mobile navigation often become obvious only when the project is used normally.",
      },
      {
        heading: "Testing builds confidence",
        body: "A tested project feels more professional because the creator has taken responsibility for the details. The goal is not perfection. The goal is to reduce avoidable mistakes before somebody else finds them first.",
      },
    ],
  },
  {
    slug: "developer-productivity",
    category: "Productivity",
    title: "Using Developer Tools Without Losing Your Judgment",
    excerpt:
      "How developers can use modern tools for speed while keeping responsibility, review and product sense.",
    date: "August 25, 2026",
    readTime: "6 min read",
    references: [
      { label: "MDN Web Docs: JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    ],
    sections: [
      {
        heading: "Tools are strongest when the developer gives direction",
        body: "Modern developer tools can help a developer move faster, but speed is only useful when the final work is still correct, readable and responsible. I see tools as support for planning, exploring alternatives, explaining errors, drafting documentation and speeding up repetitive work. I do not see them as a replacement for understanding the project.",
      },
      {
        heading: "Trust requires review",
        body: "A professional workflow is not only about writing code quickly. It is about checking that the code is readable, maintainable, and connected to the actual product goal. Tool-assisted work should be reviewed carefully, tested, and adjusted to fit the project instead of pasted blindly.",
      },
      {
        heading: "Use tools for support, not shortcuts around learning",
        body: "If a tool produces something I do not understand, I have not really gained a skill. A better habit is to ask why a solution works, compare it with the existing code and then adjust it myself. That turns development tools into learning support instead of a black box.",
      },
      {
        heading: "The human part still matters",
        body: "Software is built for people. Tools can suggest code, but the developer still has to care about the user, the deadline, the interface, accessibility, privacy and long-term maintenance. Judgment is the part that keeps the project honest.",
      },
    ],
  },
  {
    slug: "lessons-from-building-products",
    category: "Projects",
    title: "Lessons From Building Portfolio Products Like VENDORAQ",
    excerpt:
      "What real projects teach about scope, navigation, content and user trust.",
    date: "August 25, 2026",
    readTime: "5 min read",
    references: [],
    sections: [
      {
        heading: "Clarity is a feature",
        body: "Real projects teach lessons that tutorials cannot fully teach. A portfolio project may start as a simple page, but it quickly raises practical questions: What should visitors see first? How should projects be described? What links must work? What should be marked as ongoing? What makes the work feel trustworthy?",
      },
      {
        heading: "Navigation shapes trust",
        body: "When a project is still ongoing, saying so clearly is better than pretending it is finished. For VENDORAQ, the important message is that it is a buying-and-selling platform in active development. That gives visitors enough context without inventing numbers or claims that are not supported.",
      },
      {
        heading: "Content should explain the work",
        body: "A project card should not only say the name of the project. It should explain what the project is, who it is for, what stage it is in and where a visitor can view it. This is especially important when the project is used for school, job applications or client trust.",
      },
      {
        heading: "Small improvements compound",
        body: "Better wording, working links, a cleaner CV, readable blog posts and responsive navigation may look like small tasks. Together, they make the portfolio feel more serious. A good portfolio is not only a design. It is a clear story about capability, effort and direction.",
      },
    ],
  },
] as const;

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
