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
    text: "Understand the business, its users and the underlying problem — before any solution is drawn.",
    gets: ["Shared definition of the problem", "Users, constraints and success measures", "A clear recommendation on scope"],
  },
  {
    n: "02",
    title: "Design",
    text: "Create the experience, the architecture and the interaction system that will carry the product.",
    gets: ["Information architecture and flows", "Visual and interaction direction", "Technical architecture outline"],
  },
  {
    n: "03",
    title: "Engineer",
    text: "Build reliable, scalable and maintainable technology with the right level of intelligence in it.",
    gets: ["Production-quality implementation", "Integrations and automation", "Documentation for the team that owns it"],
  },
  {
    n: "04",
    title: "Refine",
    text: "Test performance, accessibility, usability and business outcomes — on real devices, with real scenarios.",
    gets: ["Performance and accessibility checks", "Usability findings acted upon", "Launch readiness review"],
  },
  {
    n: "05",
    title: "Evolve",
    text: "Improve the product from feedback and real-world requirements, as the business changes.",
    gets: ["Prioritised improvements", "Ongoing maintenance options", "A roadmap that follows what you learn"],
  },
] as const;

export const faqs = [
  {
    q: "What does Mindlooms build?",
    a: "Mindlooms is an India-origin technology company. We build proprietary software products — starting with a society management platform — and craft premium interactive 3D websites and intelligent digital experiences for real estate developers and ambitious businesses.",
  },
  {
    q: "Who is the society management platform designed for?",
    a: "Residential societies and their committees, property managers, real estate developers and redevelopment projects — with security staff and residents using it day to day. Our initial focus is Mumbai, with expansion across India planned.",
  },
  {
    q: "Is the platform accepting pilot inquiries?",
    a: "Yes. The platform is in development and we are collecting pilot interest from societies, managers and developers. Registering interest is not a commitment, and it does not mean the platform is live today. Use the form and choose “Society management platform”.",
  },
  {
    q: "What makes an immersive 3D website different?",
    a: "Instead of a page of brochures, visitors move through the property: a cinematic exterior, camera moves, amenities and interactive hotspots, ending in a clear enquiry step. It is built with real-time 3D (WebGL), with lightweight and accessible fallbacks for devices that cannot run it.",
  },
  {
    q: "Can Mindlooms work with existing businesses and websites?",
    a: "Yes. We can add an immersive experience to an existing site, rebuild a corporate website, or connect lead capture and automation to the tools you already use. We will tell you honestly what is worth changing and what is not.",
  },
  {
    q: "How does a project begin?",
    a: "With a conversation. Tell us what you are building, improving or imagining using the inquiry form. We follow up to understand the goals and constraints, then propose a sensible next step. We do not publish fixed pricing or timelines, because they depend on the work.",
  },
  {
    q: "How can a real estate developer contact Mindlooms?",
    a: "Send an inquiry through the contact form and choose “Immersive 3D website”. A short description of the project — location, stage and what you want visitors to do — helps us respond usefully.",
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
