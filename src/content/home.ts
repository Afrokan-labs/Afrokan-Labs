import type { z } from "zod";
import type { Home } from "./schema";

/**
 * Home page copy. Source: the site handoff's reference/index.html and site
 * update 1 (approved). meta.description is from docs/content/homepage-copy-v2.md
 * (approved 2026-10-02); the handoff has none.
 */
export const home = {
  meta: {
    title: "Afrokan Labs: AI and software studio in Accra",
    description:
      "WhatsApp AI assistants, workflow tools and web platforms for growing businesses. Tell us what slows your team down and we'll build around it.",
  },
  // Update 7 §3 (docs/update-7/prototype.html). No Ghana, Accra or "Ghanaian"
  // in the hero: the business wants clients outside Ghana too.
  hero: {
    headline: { lead: "AI & software", tail: "for growing businesses" },
    lede: "We build WhatsApp AI assistants, websites and workflow tools that answer your customers and sort your paperwork, wherever you do business.",
    startProject: { label: "Start your project", href: "#contact" },
    whatsapp: "Chat on WhatsApp",
    portrait: { src: "hero-portrait.webp", alt: "A business owner, eyes closed and calm" },
    // The glass ring round the portrait's head. Panels are decorative; the ring's
    // label names what they show.
    ring: {
      label: "What we build: WhatsApp AI, bookings, dashboards, workflows and websites",
      // In ring order: WhatsApp AI, Bookings, Dashboards, Workflows, Websites.
      panels: [
        { title: "WhatsApp AI", body: "Answers 24/7." },
        { title: "Bookings", body: "Confirmed on autopilot." },
        { title: "Dashboards", body: "Your day, one screen." },
        { title: "Workflows", body: "Paperwork, sorted." },
        { title: "Websites", body: "That bring enquiries." },
      ],
      // Greyscale crops on the picture panels: website, assistant, checklist.
      pictures: [
        { src: "work-ese-website.webp", alt: "" },
        { src: "work-ese-assistant.webp", alt: "" },
        { src: "work-ese-checklist.webp", alt: "" },
      ],
    },
    cards: [
      { title: "Turn enquiries into customers.", body: "Reply, follow up and book in one place." },
      { title: "Answers, anytime, anywhere.", body: "WhatsApp, web and email, day and night." },
    ],
    badge: "AI • SOFTWARE • AUTOMATION •",
    team: ["Built by a small team", "of five specialists."],
    tagline: ["Less paperwork.", "More customers."],
  },
  orbit: {
    eyebrow: "One studio, every piece",
    heading: { lead: "Everything your business runs on, ", mark: "working together" },
    body: "WhatsApp assistants, websites, workflow tools and the systems behind them. We design each piece to fit the others, so moving from manual to automated feels like one smooth change.",
    cta: { label: "Explore our services", href: "/services" },
    sliders: [
      ["Manual", "Automated"],
      ["Slow", "Instant"],
      ["Paper", "Digital"],
    ],
    tiles: {
      ai: "AI",
      hello: "Akwaaba.",
      always: "24/7",
      ghana: "GH",
      card: [
        "Afrokan Labs",
        "An AI and software studio in Accra, building tools that fit how Ghanaian businesses already work.",
      ],
    },
  },
  /** Update 8: the v3 sections, in page order (docs/update-8/README.md). */
  products: {
    eyebrow: "Selected work",
    heading: { first: "Real products", lead: "for ", mark: "real clients." },
    body: "One client, three systems, all live. Hover a folder to open it.",
    all: { label: "View all projects", href: "/work" },
    /** Folder copy per project slug; the images are left, centre, phone. */
    cards: {
      "ese-logistic": {
        title: "ESE Logistic",
        sub: "WhatsApp assistant, checklist tool, website",
        href: "/work#cases",
        images: ["work-ese-checklist.webp", "work-ese-website.webp", "work-ese-assistant.webp"],
      },
    },
    open: { title: "Your project could be next", sub: "Open slot this month", href: "/contact" },
  },
  serviceList: {
    eyebrow: "What we build",
    /** One entry per service in services.ts, in the same order. The marked chip is lime. */
    rows: [
      {
        chips: ["WhatsApp Business", "Your documents", "Human handover"],
        thumb: "work-ese-assistant.webp",
      },
      {
        chips: ["Mobile-first", "WhatsApp buttons", "See it before you pay"],
        thumb: "work-ese-website.webp",
      },
      { chips: ["Checklists", "Trackers", "Forms"], thumb: "work-ese-checklist.webp" },
      { chips: ["Databases", "Dashboards", "Integrations"], thumb: "solutions-office.webp" },
      { chips: ["Website chat", "Enquiry handover"], thumb: "work-ese-assistant.webp" },
    ],
  },
  process: {
    eyebrow: "Process",
    heading: { lead: "From first call to launch, ", mark: "step by step." },
    body: "You always know what's happening, what it costs and what comes next.",
    steps: [
      {
        icon: "bulb",
        title: "Free first call",
        body: "We listen to what slows your business down.",
      },
      {
        icon: "document",
        title: "Written plan and price",
        body: "What we build, the timeline and a fixed price.",
      },
      {
        icon: "code",
        title: "Build, with you watching",
        body: "Weekly check-ins and early versions to try.",
      },
      { icon: "rocket", title: "Launch", body: "Your team trained, everything handed over." },
      { icon: "shield", title: "Support", body: "We stay on to fix, adjust and improve." },
    ],
  },
  crew: {
    eyebrow: "Who we are",
    heading: { first: "Hello,", lead: "we're " },
    words: ["Afrokan Labs.", "the builders.", "a team of five."],
    body: "A small team of five. The people who scope your project are the people who write the code, so you always know who you're talking to.",
    book: { label: "Book a free call", href: "/contact" },
    more: { label: "More about us", href: "/about" },
  },
  testimonial: {
    eyebrow: "Testimonial",
    view: { label: "View project", href: "/work#cases" },
  },
  after: {
    statement: {
      before: "Launching is just the beginning. We stay with you",
      mark: "after launch,",
      after: "train your team, fix and adjust what we built, and help it grow with your business.",
    },
    care: {
      label: "Afrokan Care",
      title: ["We don't disappear", "after launch."],
      body: "Training, handover, fixes and updates, handled by the same team that built it.",
      rows: [
        ["Team training", "Done"],
        ["Handover", "Completed"],
        ["Fix request", "Resolved"],
        ["Update", "Shipped"],
        ["Support", "Answered"],
      ],
      band: "Afrokan",
    },
    enquiries: {
      label: "WhatsApp AI · Website",
      title: ["Every enquiry,", "caught."],
      body: "Customers message any time. Your assistant answers, and passes serious enquiries to your team.",
      leads: ["New enquiry · answered", "New enquiry · passed to team"],
    },
  },
  faq: {
    eyebrow: "FAQ",
    heading: { first: "Questions", lead: "owners ", mark: "ask." },
    /** {replyWithin} is filled from site.replyWithin. */
    note: "Still have a question? Message us on WhatsApp and we'll reply within {replyWithin}.",
    items: [
      {
        q: "How much does a project cost?",
        a: "Every project is scoped on its own. After a free first call you get a written plan with a fixed price, agreed before any work starts.",
      },
      {
        q: "Do I pay before I see anything?",
        a: "No. For websites, you see your site before you pay.",
      },
      {
        q: "How long does it take?",
        a: "It depends on what we build. The timeline is in your written plan, and you sign it off before we start.",
      },
      {
        q: "Do you work with businesses outside Ghana?",
        a: "Yes. We build for businesses wherever they operate, and work with you over WhatsApp, calls and email.",
      },
      {
        q: "What happens after launch?",
        a: "We train your team, hand everything over and stay available to fix, adjust and improve it.",
      },
    ],
  },
  wordmark: {
    words: ["Afrokan", "Labs"],
    notes: ["AI and software studio", "From problem to launch"],
  },
  cta: {
    heading: { first: "Have a problem?", lead: "Let's " },
    words: ["build it.", "fix it.", "automate it."],
    body: "Book a free first call. Written plan and price. We build, you watch.",
    book: { label: "Book a free call", href: "/contact" },
    whatsapp: "Send a message",
  },
  gallery: {
    label: "Work gallery",
    images: [
      { src: "work-ese-website.webp", width: 420, height: 300 },
      { src: "work-bg-port.webp", width: 340, height: 330 },
      { src: "work-ese-assistant.webp", width: 150, height: 300 },
      { src: "solutions-office.webp", width: 380, height: 320 },
      { src: "work-ese-checklist.webp", width: 360, height: 290 },
      { src: "work-bg-skyline.webp", width: 340, height: 330 },
      { src: "solutions-yard.webp", width: 300, height: 310 },
    ],
  },
} satisfies z.input<typeof Home>;
