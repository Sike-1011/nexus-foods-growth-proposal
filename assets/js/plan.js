/*
 * The 12-week plan — single source of truth.
 * ------------------------------------------------------------------
 * Both the proposal ("3-month plan" section) and the Live Status tab
 * are drawn from this file. Task IDs ("1.1", "6.3" …) and milestone
 * IDs ("M1" …) are what you reference in data/status.js each week.
 *
 * Change wording here if the plan changes; keep the IDs stable once
 * the project has started so past status entries still line up.
 */
window.PLAN = {
  totalWeeks: 12,
  launchWeek: 9,

  phases: [
    {
      id: 1,
      name: "Foundation",
      month: "Month 1",
      weeks: [1, 4],
      tagline: "Strategy, design, accounts & social set-up",
      outcomes: [
        "Website designs approved",
        "Payment, courier & WhatsApp accounts applied for",
        "Social profiles live with first content",
        "Tracking installed from day one"
      ]
    },
    {
      id: 2,
      name: "Build & integrate",
      month: "Month 2",
      weeks: [5, 8],
      tagline: "Website, payments, shipping & live tracking",
      outcomes: [
        "Store working end-to-end on a staging link",
        "Real test orders paid, shipped and tracked",
        "Trade section for coffee & wholesale ready",
        "Soft launch with friends & family"
      ]
    },
    {
      id: 3,
      name: "Launch & scale",
      month: "Month 3",
      weeks: [9, 12],
      tagline: "Go live, ads, automation & handover",
      outcomes: [
        "Website live and taking orders",
        "Meta & Google campaigns running",
        "WhatsApp & email automations live",
        "Team trained; everything handed over"
      ]
    }
  ],

  weeks: [
    {
      n: 1,
      title: "Kickoff & discovery",
      tasks: [
        { id: "1.1", text: "Kickoff call: goals, priorities, decision-maker and approval process" },
        { id: "1.2", text: "Collect product data: names, pack sizes, MRP, weights, HSN/GST, stock" },
        { id: "1.3", text: "Collect brand assets: logo files, packaging artwork, existing photos & videos" },
        { id: "1.4", text: "Competitor scan of leading D2C tea & coffee brands (pricing, offers, UX)" },
        { id: "1.5", text: "Keyword research for tea & coffee searches (SEO + Google Ads)" }
      ],
      deliverable: "Discovery summary & confirmed product catalogue sheet"
    },
    {
      n: 2,
      title: "Accounts & architecture",
      tasks: [
        { id: "2.1", text: "Domain & business email set up in Nexus Foods' name" },
        { id: "2.2", text: "Payment gateway application & KYC (Razorpay or equivalent)" },
        { id: "2.3", text: "Shipping account & KYC (Shiprocket: Delhivery, Blue Dart & more)" },
        { id: "2.4", text: "Meta Business verification + WhatsApp Business API number" },
        { id: "2.5", text: "Sitemap & customer journeys: shop, trade, track order, our story, blog" }
      ],
      deliverable: "Sitemap signed off; all provider applications submitted"
    },
    {
      n: 3,
      title: "Brand & design",
      tasks: [
        { id: "3.1", text: "Design system from Tea Amó packaging: colours, type, icons, photo style" },
        { id: "3.2", text: "Mobile-first designs: home, collection, product, cart & checkout" },
        { id: "3.3", text: "Instagram & Facebook profiles: bio, highlights, link-in-bio, branding" },
        { id: "3.4", text: "Google Business Profile claimed & optimised for Nexus Foods" },
        { id: "3.5", text: "Content pillars, 30-day content calendar & photo/video shot list" }
      ],
      deliverable: "Website designs shared for approval; social profiles live"
    },
    {
      n: 4,
      title: "Build starts & tracking",
      tasks: [
        { id: "4.1", text: "Cloud hosting, database & staging site set up" },
        { id: "4.2", text: "Catalogue structure: pack sizes, loose leaf vs tea bags, coffee, gift packs" },
        { id: "4.3", text: "GA4, Tag Manager, Meta Pixel, Search Console & Clarity installed" },
        { id: "4.4", text: "Legal pages: privacy, terms, shipping, returns & refunds, contact" },
        { id: "4.5", text: "First content live: brand intro, 'Meet Tea Amó' reel, range showcase" }
      ],
      deliverable: "Designs approved, build underway, Month 1 report"
    },
    {
      n: 5,
      title: "Storefront",
      tasks: [
        { id: "5.1", text: "Home & collection pages: black tea, green teas, Darjeeling, coffee, gift packs" },
        { id: "5.2", text: "Product pages: size selector, tasting notes, brewing guide, reviews" },
        { id: "5.3", text: "Search, filters and a cart with add-ons & a free-shipping progress bar" },
        { id: "5.4", text: "Customer accounts: mobile OTP login, saved addresses, order history" }
      ],
      deliverable: "Storefront on the staging link"
    },
    {
      n: 6,
      title: "Checkout & payments",
      tasks: [
        { id: "6.1", text: "Checkout: guest checkout, PIN-code delivery check & delivery-date estimate" },
        { id: "6.2", text: "Payment gateway: UPI, cards, net banking & wallets (test mode)" },
        { id: "6.3", text: "Cash on Delivery with OTP confirmation + prepaid discount" },
        { id: "6.4", text: "Automatic GST invoices, coupon codes & offer rules" },
        { id: "6.5", text: "Order confirmation by email & WhatsApp" }
      ],
      deliverable: "End-to-end test payment on staging"
    },
    {
      n: 7,
      title: "Shipping, tracking & dashboard",
      tasks: [
        { id: "7.1", text: "Courier integration: automatic AWB, shipping labels & pickup scheduling" },
        { id: "7.2", text: "Live order-tracking page synced with courier status updates" },
        { id: "7.3", text: "WhatsApp & email alerts: packed, shipped, out for delivery, delivered" },
        { id: "7.4", text: "Failed delivery (NDR), return-to-origin & replacement workflow" },
        { id: "7.5", text: "Admin dashboard: orders, inventory, customers & trade leads" }
      ],
      deliverable: "Test order shipped & tracked end-to-end"
    },
    {
      n: 8,
      title: "Trade, SEO & soft launch",
      tasks: [
        { id: "8.1", text: "Nexus Foods Trade pages: coffee distribution, bulk tea, enquiry & sample forms" },
        { id: "8.2", text: "On-page SEO: meta tags, product schema, sitemap, page-speed tuning" },
        { id: "8.3", text: "Product descriptions + 4 launch blog posts (brewing guides)" },
        { id: "8.4", text: "Friends-&-family soft launch, testing on phones & desktops, fixes" },
        { id: "8.5", text: "Reels-first content + product seeding to 5–10 creators" }
      ],
      deliverable: "Website ready for launch"
    },
    {
      n: 9,
      title: "Go live",
      tasks: [
        { id: "9.1", text: "Public launch: live domain, live payments, live shipping" },
        { id: "9.2", text: "Launch offer, countdown content & WhatsApp broadcast" },
        { id: "9.3", text: "Meta Ads live: sales + click-to-WhatsApp campaigns" },
        { id: "9.4", text: "Google Merchant Center product feed approved" }
      ],
      deliverable: "Website live & taking orders"
    },
    {
      n: 10,
      title: "Paid growth & automation",
      tasks: [
        { id: "10.1", text: "Google Ads: search (brand + category) and Shopping / Performance Max" },
        { id: "10.2", text: "Retargeting: site visitors, cart abandoners, social engagers" },
        { id: "10.3", text: "Automations: abandoned cart, welcome & post-purchase messages" },
        { id: "10.4", text: "Trade outreach: IndiaMART listing, LinkedIn page, café & office outreach kit" }
      ],
      deliverable: "All acquisition channels running"
    },
    {
      n: 11,
      title: "Optimise",
      tasks: [
        { id: "11.1", text: "Test ad creatives, offers & landing pages; move budget to winners" },
        { id: "11.2", text: "Checkout & product-page improvements from heatmaps & funnel data" },
        { id: "11.3", text: "Collect reviews & customer photos after delivery" },
        { id: "11.4", text: "Reorder reminders timed to pack size" }
      ],
      deliverable: "Mid-month performance report"
    },
    {
      n: 12,
      title: "Review & handover",
      tasks: [
        { id: "12.1", text: "Full performance review: traffic, orders, cost per order, ROAS" },
        { id: "12.2", text: "Team training: orders, shipping, inventory, content uploads" },
        { id: "12.3", text: "Documentation + handover of every login (all in Nexus Foods' name)" },
        { id: "12.4", text: "Next-90-day growth roadmap & maintenance options" }
      ],
      deliverable: "Handover complete + growth roadmap"
    }
  ],

  milestones: [
    { id: "M1", week: 1, title: "Kickoff & discovery complete" },
    { id: "M2", week: 2, title: "Payment, courier & WhatsApp applications submitted" },
    { id: "M3", week: 4, title: "Website designs approved" },
    { id: "M4", week: 6, title: "Payments working on staging" },
    { id: "M5", week: 7, title: "Shipping & live tracking working end-to-end" },
    { id: "M6", week: 8, title: "Soft launch" },
    { id: "M7", week: 9, title: "Public launch" },
    { id: "M8", week: 10, title: "Ads & automations live" },
    { id: "M9", week: 12, title: "Handover & growth roadmap" }
  ],

  // Rows of the roadmap chart: when each workstream is active.
  workstreams: [
    { name: "Discovery & strategy", from: 1, to: 2 },
    { name: "Accounts & approvals", from: 2, to: 5 },
    { name: "Brand & UX design", from: 3, to: 4 },
    { name: "Social media & content", from: 3, to: 12 },
    { name: "Website build", from: 4, to: 8 },
    { name: "Payments, shipping & tracking", from: 6, to: 8 },
    { name: "WhatsApp & email automation", from: 7, to: 11 },
    { name: "Trade: coffee & wholesale", from: 8, to: 10 },
    { name: "Launch, ads & SEO", from: 9, to: 12 },
    { name: "Review, training & handover", from: 12, to: 12 }
  ]
};
