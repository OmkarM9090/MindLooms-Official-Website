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
