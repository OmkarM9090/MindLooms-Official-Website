/**
 * Long-form content that is reused across the landing page and dedicated routes.
 * Copy reflects ACTUAL company/product status: the society platform is in development and
 * accepting pilot interest; immersive 3D projects are taken on inquiry. No pricing,
 * delivery guarantees, client names or statistics appear here (none are confirmed).
 */

export const principles = [
  {
    title: "Product-first thinking",
    text: "We build proprietary products and keep them alive. That discipline — roadmaps, maintenance, real users — shapes every project we take on.",
  },
  {
    title: "Engineering-led decisions",
    text: "Architecture, data models and trade-offs are chosen on technical merit, then explained in plain language.",
  },
  {
    title: "Intelligent automation",
    text: "Automation goes where it removes repetitive work or errors. People stay in control of the decisions that matter.",
  },
  {
    title: "Premium digital craftsmanship",
    text: "Typography, motion and interaction are designed deliberately, then tested on real devices — including mid-range Android phones.",
  },
  {
    title: "Business-oriented problem solving",
    text: "We start from the outcome — more qualified enquiries, less operational friction, clearer decisions — not from the technology.",
  },
  {
    title: "Scalable architecture",
    text: "Foundations that can carry a second society, a tenth project or a new market without a rewrite.",
  },
  {
    title: "Long-term technology value",
    text: "Maintainable code, documentation and clear ownership, so what we build keeps paying back long after launch.",
  },
] as const;

export const commitments = [
  { title: "Status is always labelled", text: "Concepts, prototypes and planned capabilities are marked as exactly that." },
  { title: "No borrowed credibility", text: "No client logos, testimonials or statistics that we cannot stand behind." },
  { title: "Inquiries reach the builders", text: "Every inquiry is read by the team that would be building the work." },
] as const;

export const processSteps = [
  {
    n: "01",
    title: "Discover",
    text: "Understand the business, its users, objectives and underlying problems — before any solution is drawn.",
    gets: ["Shared definition of the problem", "Users, constraints and success measures", "Clear recommendation on scope"],
  },
  {
    n: "02",
    title: "Design & Engineer",
    text: "Design and develop the appropriate software product or digital experience with reliable, maintainable architecture.",
    gets: ["Information architecture and visual direction", "Production-quality engineering & automation", "Documentation for long-term ownership"],
  },
  {
    n: "03",
    title: "Refine & Evolve",
    text: "Test, improve and evolve the solution based on real-world requirements, performance checks and user feedback.",
    gets: ["Performance, accessibility and device checks", "Usability improvements acted upon", "Roadmap that follows what you learn"],
  },
] as const;

export const faqs = [
  {
    q: "What does Mindlooms build?",
    a: "Mindlooms is an India-origin technology company. We build proprietary software products — starting with a society management platform — and craft interactive 3D websites and intelligent digital experiences for real estate developers and ambitious businesses.",
  },
  {
    q: "Who is the society management platform for, and is pilot interest open?",
    a: "Residential societies and their committees, property managers, developers, security staff and residents — starting in Mumbai with expansion across India planned. The platform is in development and accepting pilot interest (not live today).",
  },
  {
    q: "What makes an immersive 3D website different?",
    a: "Instead of static brochure pages, visitors move through the property via a cinematic exterior, camera moves, amenities and interactive hotspots, ending in a clear enquiry step — built with WebGL and accessible fallbacks.",
  },
  {
    q: "How does a project begin?",
    a: "With a conversation. Tell us what you are building, improving or imagining using the inquiry form. We follow up to understand goals and constraints, then propose a sensible next step.",
  },
] as const;

export const platformModules = [
  { name: "Society administration", text: "Committees, members, roles, documents and decisions in one governed workspace." },
  { name: "Visitor and gate management", text: "Pre-approved entries, guest passes and an auditable log at the gate." },
  { name: "Security operations", text: "Guard workflows, patrol checkpoints, alerts and incident records." },
  { name: "Accounting and finance", text: "Maintenance billing, collections, expenses and committee-ready summaries." },
  { name: "Maintenance and complaints", text: "Requests routed by category and priority, tracked until they are resolved." },
  { name: "Resident communication", text: "Notices, polls and conversations, delivered where residents actually look." },
  { name: "Intelligent automation", text: "Rules that route, remind and escalate so routine work does not need chasing." },
  { name: "Hardware and access control", text: "Integrations with gates, boom barriers, intercoms and access devices." },
  { name: "Developer and property tools", text: "Multi-property oversight, handover and post-possession management." },
] as const;

export const realEstateProducts = [
  {
    code: "01",
    name: "Mindlooms Sales",
    category: "Property sales & marketing system",
    status: "Specification · pilot scoping",
    audience: "Developer sales & marketing teams, agencies",
    outcome: "Turn digital property discovery into structured, trackable enquiries, site visits, reservations and bookings.",
    modules: [
      "Project showroom CMS & interactive unit inventory",
      "3D showcase, virtual tours & floor plan comparisons",
      "Unified lead inbox, duplicate detection & CRM pipeline",
      "Campaign attribution & omnichannel templates",
      "Site visit scheduling, exclusive holds & versioned quotes",
      "Channel partner portal, attribution & commission tracking",
    ],
    href: "/experiences",
    ctaLabel: "Explore 3D showroom",
  },
  {
    code: "02",
    name: "Mindlooms Develop",
    category: "Project & homebuyer lifecycle system",
    status: "Specification · pilot scoping",
    audience: "Developers & redevelopment operators",
    outcome: "One operational record from land intake and redevelopment obligations through construction, possession and warranty.",
    modules: [
      "Redevelopment member register, entitlements & agreements",
      "Obligation ledger & displacement rent schedules",
      "Construction milestones, daily site reports & drawings",
      "Buyer onboarding, payment plan & demand visibility",
      "Quality inspections, defect register & rectification",
      "Digital possession handover, property passport & warranty",
    ],
    href: "/contact?interest=society-management",
    ctaLabel: "Discuss a pilot",
  },
  {
    code: "03",
    name: "Mindlooms Property",
    category: "Society & property management system",
    status: "Flagship · in development",
    audience: "Societies, property managers, developers & facility operators",
    outcome: "Reliable day-to-day community operations, resident services, visitor/gate security, billing and asset maintenance.",
    modules: [
      "Community setup, owner/tenant lifecycle & move-in/out",
      "Resident app, notices, governance, polls & digital forms",
      "Visitor, delivery, parcel & offline-capable gate security",
      "Complaints, SLA routing, amenities & parking bookings",
      "Maintenance billing, payment gateways & society accounting",
      "Assets, preventive AMC, leasing & portfolio dashboards",
    ],
    href: "/products/society-management",
    ctaLabel: "Explore Mindlooms Property",
  },
  {
    code: "04",
    name: "Mindlooms ERP",
    category: "Real estate enterprise resource planning",
    status: "Planned · enterprise phase",
    audience: "Medium & large developers and portfolio operators",
    outcome: "Control over organizational finances, project budgets, procurement, materials, contractor billing and treasury.",
    modules: [
      "Multi-entity chart of accounts, GL & maker-checker close",
      "Project accounting, budgets & commitment control",
      "Procure-to-pay: requisitions, RFQs, POs & 3-way match",
      "Materials, site stores, stock transfers & valuation",
      "Contractor RA bills, measurements & retention tracking",
      "AP/AR, bank reconciliation, fixed assets & tax compliance",
    ],
    href: "/contact?interest=business-software",
    ctaLabel: "Register enterprise interest",
  },
] as const;
