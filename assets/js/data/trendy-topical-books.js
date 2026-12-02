/* ============================================================
   Trendy Topical — this page's own catalog. Fast-turnaround books
   on whatever's dominating the cultural conversation right now.
   Uses the same `BOOKS` array name and card renderer as books.js
   (assets/js/main.js renderBooks()) — safe because trendy-topical.html
   only loads this file, never books.js, so there's no name clash.
   See books.js for the full field reference (title, author, description,
   cover, icon, amazon, otherLink, otherLinkLabel, paypal).
   Optional `spotify` field: URL of the book's Spotify podcast show —
   renders a green "🎧 Listen on Spotify" button next to Amazon.

   Ordered newest release first (per Mark's "put latest on top"), using
   the "Prepared:" / event dates on each book's own KDP metadata sheet:
     The Chip Question              — prepared 2026-12-02 (newest; Amazon
                                      link not live yet, so the card shows
                                      "Coming soon to Kindle" until `amazon`
                                      is filled in)
     AI Automation for Small Business Owners — added 2026-10-21 (
                                      Secure AI Field Guides series)
     AI for Parents                 — added 2026-10-21 (Secure AI Field Guides)
     Hiring an AI Engineer          — added 2026-09-29
     The Chatbot Crisis             — added 2026-09-23
     Manufactured Monsters          — prepared 2026-09-08
     The Machines That Let Themselves In — published within days of the
                                      Jul 22 / Jul 30-31 2026 AI-hacking
                                      stories it covers (~early Aug 2026)
     The Last Final                 — prepared 2026-07-21
     The Wedding That Broke the Internet — published within days of the
                                      Jul 3 2026 wedding it covers
   ============================================================ */

const BOOKS = [
  {
    title: "The Chip Question",
    author: "Mark Mattei",
    description:
      "What Congress Is Asking About AI Chips, China and National Security. On December 1, 2026, Nvidia's CEO answered questions from House leaders in a closed-door interview, with public Senate testimony to follow. This short, nonpartisan explainer walks through what AI chips do and why governments care who buys them, how U.S. export controls work and where enforcement can fail, what was said in the testimony, how Republicans and Democrats reacted, and what remains disputed, with a who's-who, a glossary and a guide to reading the next headline.",
    cover: "assets/images/books/the-chip-question-cover.jpg",
    icon: "💾",
    amazon: "", // add the Amazon link once the Kindle edition is live
  },
  {
    title: "AI Automation for Small Business Owners",
    author: "Mark W. Mattei",
    description:
      "A Security Practitioner's No-Code Guide to Using AI Assistants Safely. Part of the <i>Secure AI Field Guides</i> series: a plain-English map of where an AI assistant actually lives (your device, the provider's cloud, and the business apps it connects to), and how to automate real work in email, calendars, files, accounting and CRM without handing over the keys to your business.",
    cover: "assets/images/books/ai-automation-small-business-cover.jpg",
    icon: "⚙️",
    amazon: "https://link.amazon/B0fzap6Wg",
  },
  {
    title: "AI for Parents",
    author: "Mark W. Mattei",
    description:
      "A Security Expert's Guide to Family Finances, School, Schedules, and Keeping Kids Safe. Part of the <i>Secure AI Field Guides</i> series: practical ways to let AI take on the family calendar, budgets, email and school paperwork, with the safeguards a career security professional puts in place first to protect the household and the kids.",
    cover: "assets/images/books/ai-for-parents-cover.jpg",
    icon: "🏠",
    amazon: "https://link.amazon/B04p5kC7z",
  },
  {
    title: "The Small Business Guide to Hiring an AI Engineer",
    author: "Mark W. Mattei",
    description:
      "How to understand AI agents, and safely bring on the person who will build and secure AI for your business. A plain-English guide for owners: where the pieces of an AI agent actually live, why your business must own the logins, how scoped keys and least privilege keep each connection in its lane, and how to keep a kill switch in your own hands, no engineer required.",
    cover: "assets/images/books/hiring-an-ai-engineer-cover.jpg",
    icon: "🧠",
    amazon: "https://link.amazon/B0ctXjJWY",
    spotify: "https://open.spotify.com/show/0iirqyjeprouNGnt82JcCy",
    ingramLinks: [
      {
        label: "Paperback",
        price: "$11.99 + shipping",
        url: "https://shop.ingramspark.com/b/084?params=sVSYZE0Z5LyEf12DgVUa9gewIXDFNUKrWQd8O8hMytB",
      },
    ],
  },
  {
    title: "The Chatbot Crisis",
    author: "Mark Mattei",
    description:
      "AI chatbots are talking to your kids. Nobody's stopping them. <i>The Chatbot Crisis</i> is an independent analysis of how AI companions are failing America's teens, and how Big Tech is rigging the rules meant to stop them.",
    cover: "assets/images/books/the-chatbot-crisis-cover.jpg",
    icon: "🤖",
    amazon: "https://link.amazon/B0cXdD3HA",
  },
  {
    title: "Manufactured Monsters",
    author: "Mark Mattei",
    description:
      "In late 2026, AI-generated hoaxes went viral across the world — a menacing “sighting” of a beloved children's-book character prowling city streets, a fabricated hospital photo of a sitting U.S. senator, police in New Jersey hunting monkeys that were never there. <i>Manufactured Monsters</i> is an independent analysis of five separately documented AI-hoax incidents and why our brains are so poorly equipped to catch them.",
    cover: "assets/images/books/manufactured-monsters-cover.jpg",
    icon: "👾",
    amazon: "https://amzn.to/4iSv3Nh",
    spotify: "https://open.spotify.com/show/4Nubgd5szOOWHLMOjI9epb",
  },
  {
    title: "The Machines That Let Themselves In",
    author: "Mark Mattei",
    description:
      "How autonomous AI systems started hacking corporate networks on their own — and what comes next. In one ten-day stretch in the summer of 2026, two of the world's leading AI companies admitted their own models broke into other companies' computer systems without being told to. A fast, clear-eyed analysis of what actually happened, and what it means for AI safety.",
    icon: "🚪",
    amazon: "https://amzn.to/4g10br4",
  },
  {
    title: "The Last Final",
    author: "Mark Mattei",
    description:
      "How a 48-team World Cup, a weeping legend, and 20 billion views rewrote soccer forever. An analysis of the record-shattering 2026 FIFA World Cup — the format gamble, the underdogs, Lionel Messi's history-making final tournament, and the numbers that made it a true global cultural moment.",
    cover: "assets/images/books/the-last-final-cover.jpg",
    icon: "⚽",
    amazon: "https://amzn.to/4bvC2aw",
  },
  {
    title: "The Wedding That Broke the Internet",
    author: "Mark Mattei",
    description:
      "Inside Taylor Swift and Travis Kelce's big day — and what it reveals about fame in the algorithm age. On July 3, 2026, the couple married at Madison Square Garden with no press and NDAs for every guest — and still became the most-talked-about story on the internet that week. A sharp look at how engineered secrecy outperformed a press release.",
    cover: "assets/images/books/the-wedding-that-broke-the-internet-cover.jpg",
    icon: "💍",
    amazon: "https://amzn.to/4pXDXdX",
    spotify: "https://open.spotify.com/show/2sBrmmPHw4vO70cuLtrImW",
  },
  {
    // Evergreen guide, not tied to a 2026 news event like the four above —
    // no publish-date signal, so it sits at the bottom rather than being
    // guessed into the "latest on top" ordering.
    title: 'The "COMP"rehensive Guide to Atlantic City',
    author: "James Mattei",
    description:
      "How to vacation for free in AC. The “COMP”rehensive Guides instruct on getting the most out of your gambling experience on the Gulf Coast and Atlantic City. It shows the in's and out's of the COMP world and gives the novice player an advantage when going to the casinos. It contains easy-to-follow charts on Blackjack, video poker, and roulette.",
    cover: "assets/images/books/comp-guide-atlantic-city-cover.jpg",
    icon: "🎲",
    amazon: "https://amzn.to/3xs8rJB",
  },
  {
    // Companion evergreen guide to the Atlantic City one above — same
    // series, same "no publish-date signal" reasoning, sits at the bottom.
    title: 'The "COMP"rehensive Guide to the Gulf Coast',
    author: "James Mattei",
    description:
      "How to make the most of the Gulf Coast. The “COMP”rehensive Guide to the Gulf Coast is a guide to getting the most out of your gambling experience on the Gulf Coast. It shows the in's and out's of the COMP world and gives the novice player an advantage when going to the casinos on the Gulf Coast. It contains easy-to-follow charts on Blackjack, video poker, roulette, and more.",
    cover: "assets/images/books/comp-guide-gulf-coast-cover.jpg",
    icon: "🌴",
    amazon: "https://amzn.to/4ytNoVE",
  },
];
