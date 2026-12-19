# Mindlooms Real Estate
## Master Product Requirements & Development Specification

**Status:** Proposed internal baseline (v1.0) · 19 December 2026  
**Owner:** Mindlooms Real Estate product team  
**Audience:** Founders, product designers, engineering, QA, implementation and sales teams  
**Purpose:** Define what Mindlooms sells, exactly what each module must accomplish, how the modules connect, and the order in which to develop them.

> This is a product specification, not a claim that functionality has already been built, tested, certified or sold. The competitive analysis informed the scope; it did not validate customer demand, competitor implementation quality or pricing. All proposed requirements must be refined with pilot customers and domain experts before implementation.

## 1. Product identity and boundaries

Mindlooms Real Estate is one configurable platform with exactly four commercial products. Modules and features are not separately branded products.

| Product | What the customer buys | Primary customer | Core outcome |
|---|---|---|---|
| Mindlooms Sales | Property sales and marketing system | Developer sales and marketing teams, agencies | More effective property discovery, lead management, and sales conversion |
| Mindlooms Develop | Developer project and homebuyer lifecycle system | Developers and redevelopment operators | Visibility and coordination from development to possession and post-possession service |
| Mindlooms Property | Society and property management system | Developers, societies, property managers and facility operators | Reliable day-to-day building operations, resident services, security and financial administration |
| Mindlooms ERP | Real estate enterprise resource planning system | Medium and large developers and operators | Control over organizational finances, procurement, resources and business workflows |

The products can be activated independently or together. Every customer uses only the capabilities relevant to their operations. A small society does not need a construction system; a developer with dozens of projects can activate the complete portfolio. The customer receives one coherent experience per role, not a collection of disconnected feature apps.

### 1.1 Product ownership rule

| Workflow or data domain | Authoritative product | Other products may |
|---|---|---|
| Property inquiry, sales opportunity, broker attribution, reservation and sales quotation | Sales | Read the necessary approved commercial summary |
| Signed buyer relationship, development milestones, redevelopment obligations, possession and developer warranty | Develop | Display authorized updates and initiate permitted requests |
| Resident/tenant occupancy, society operations, ordinary maintenance and security | Property | Read authorized status or receive designated referrals |
| Society operational ledger | Property | Exchange approved journals or summaries with ERP where appropriate |
| Developer corporate project ledger, accounts payable/receivable, procurement and materials | ERP | Generate authorized source events or read financial status |
| Construction physical execution and quality | Develop | Receive purchase, material and certified-cost summaries from ERP |
| Master identity, organization, project, property unit, tenancy, document and permissions | Shared platform | Use the same identifiers and domain contracts without duplicating records |

An integration may designate an external CRM, ERP, accounting package or access controller as authoritative instead. Design one source of truth per field and entity for each deployment. Never allow two products to update the same financial or inventory state concurrently without a defined reconciliation contract.

### 1.2 Scope gates

- **P0:** Required for the first appropriately scoped, sellable release of that product. A pilot may deliberately launch with a documented subset and integrations.
- **P1:** Expansion once pilot workflows and reliability are proven.
- **P2:** Advanced or complex capabilities, developed only after validated demand or a funded enterprise requirement.
- **EXT:** External dependency or integration-first; delivery depends on documented provider capability and contract.

P0 priorities are per product, not a commitment to deliver all four P0 releases at once. Regulatory, financial and safety-sensitive workflows must not be represented as compliant merely because an interface exists.

### 1.3 Intended deployment and scale

| Customer | Configuration |
|---|---|
| Standalone society with 30 homes | Property with basic resident, gate, complaint, notices and finance workflows |
| Developer with two active projects | Sales and/or Develop; Property when communities are occupied |
| Redevelopment developer | Develop with redevelopment, resident commitments, project milestones and handover |
| Large township | Property with towers, multiple gates, amenities, subcommittees, assets, role delegation and high-volume billing |
| Developer with many projects | Sales + Develop + Property, plus enterprise integration; ERP when mature |
| Rental/commercial operator | Property with leases, invoicing, tenant service, fit-out approvals and facilities |

These are configuration profiles, not extra product names or fixed commercial bundles.

## 2. Shared platform requirements (Foundation)

### 2.1 Identity, organization and property model

The platform must support a hierarchy of legal entities, organizations, projects, sites, buildings/towers, floors, units, common areas and asset locations. Projects may be under development, ready, partially occupied, completed or archived. A project can have multiple phases and a building can have multiple units, shared facilities or gates.

| ID | Feature | Required behavior | Priority |
|---|---|---|---|
| FND-001 | Tenant and organization management | Provision a customer organization with isolated data, organization administrators, subscribed products, environments and tenant-specific settings. Support multiple operating entities and projects without exposing them to unrelated tenants. | P0 |
| FND-002 | Property master | Create/import project, phase, tower, floor, unit, area, configuration, parking and common-area records using stable identifiers. Detect duplicates and maintain revision history. | P0 |
| FND-003 | People and relationships | Model people, companies and households separately from accounts. Record dated buyer, owner, co-owner, tenant, occupier, employee, broker, contractor and committee relationships. A person can hold different roles in different properties. | P0 |
| FND-004 | Identity lifecycle | Invite and verify users, grant scope-specific roles, recover accounts, deactivate access when relationships end, review sessions and revoke compromised credentials. Support authorized user merge with audit history. | P0 |
| FND-005 | Enterprise identity | Support multifactor authentication for privileged staff, SSO federation for enterprise customers, and service identities with restricted permissions. | P0/P1 |
| FND-006 | Authorization | Enforce server-side action, tenant, project, unit, relationship and purpose restrictions. Never rely on frontend visibility or a user-supplied tenant ID for security. | P0 |
| FND-007 | White-label configuration | Organization-controlled brand, logo, color tokens, URLs, app configuration, messages and notification templates. Same maintained codebase across brands; optional separately distributed branded apps only if supportable. | P0 |
| FND-008 | Module configuration | Enable products and associated modules at entitlement level; configure geography, currencies, languages, billing policies, working calendars and escalation rules. Disable navigation and unauthorized operations when a module is absent. | P0 |
| FND-009 | Audit | Capture actor, time, action, target, scope, correlation ID, changed fields or approved reason. Restrict sensitive contents; preserve tamper-evident audit evidence according to retention policy. | P0 |
| FND-010 | Data portability | Authorized import/export with validation, column mapping, dry run, error report, idempotency and explicit scope. Export project or community records on transition with integrity checks. | P0 |

### 2.2 Reusable engines

| Engine | Feature and behavior | Ownership and safeguards |
|---|---|---|
| Document and evidence | Upload, scan, version, classify, link, search, download, request signatures, record status, attach photos/videos and immutable signed versions. | Per-document ACL, secure storage, expiring links, malware detection, retention and redaction; signatures via verified provider where needed. |
| Workflow and approvals | Configurable states, assignments, prerequisites, approval thresholds, escalation, delegation, reminders, reopen and cancellation. | Enforce authorization and version checks. Store decision reason and related evidence. No self-approval where segregation is required. |
| Task, ticket and work order | Create structured issues, categorize, prioritize, assign, schedule, exchange messages, track SLA, attach evidence, resolve, verify and reopen. | Distinct policies and queues for buyer, defect, security, facility and tenant cases. Reuse engine, not a globally visible ticket list. |
| Notifications | Event-driven in-app inbox, push, email, optional SMS and WhatsApp, reminders, templates, language selection, delivery status and retry. | Consent/purpose rules, rate limits, suppression, opt-out for promotional messages, escalation for urgent operational failures. |
| Payment orchestration | Build payment links, handle gateway events, receipts, failed payments, allocation and reconciliation status. | No custody of funds by Mindlooms by default. Verified webhooks, event deduplication, amount/currency checks, refunds through approved workflow. Financial journal ownership stays in the relevant product. |
| Calendar and bookings | Time slots, resource capacity, time-zone awareness, booking holds, expiry, cancellation, recurring rules and conflicts. | Atomic concurrency protection, accessibility and manual overrides with reasons. |
| Communications | Authorized threaded messages, announcements, stakeholder responses and case history. | Purpose-limited visibility, abuse/reporting routes, privacy-preserving contacts, storage retention. |
| Reporting | Role-based filters, KPIs, drill-down to underlying source records, scheduled reports, exports and freshness indicators. | Scoped datasets, reconciliation with source transactions, access restrictions and export auditing. |
| Automation | Event triggers, conditions, timers, actions, approval steps, dry-run, status log, retry, failure routing. Second-stage configurable builder. | Idempotent jobs, versioned rules, rollback/disable, human approval for high-impact changes. |
| Integration | Adapter contracts, APIs, inbound/outbound webhooks, external ID mapping, sync status, queues, retries and reconciliation. | Least-privilege credentials, secret rotation, signed events, backoff, no silent failure or automatic incorrect overwrite. |
| AI assistance | Permission-aware retrieval, document extraction, summarization, classification, drafting, analytics questions and proposed next actions. | Source grounding, confidence/error handling, approved data use, human review for material decisions, prompt-injection defenses, no cross-tenant training or leakage by default. |

### 2.3 Interfaces

Only one shared system should underpin these role-specific experiences:

| Interface | Users | Core experience |
|---|---|---|
| Public project website and showroom | Prospects, agents | Browse and compare available property, view 3D/media, submit enquiries and book visits |
| Developer web workspace | Executives, sales, project, finance and after-sales staff | Dashboards, structured records, workflows, approvals, exports and configuration |
| Developer-branded buyer/resident application and web portal | Buyers, owners, tenants and authorized household members | Show the relevant journey stage and permitted modules; preserve account continuity without conflating access rights |
| Society/operations web workspace | Committee, management, accountant, facility manager | Society records, tickets, facilities, finance, governance and operations |
| Guard/technician mobile experience | Guards, supervisors, technicians, staff | Fast, task-oriented entries, checklists, work orders, offline queue and incident escalation |
| Partner/contractor portal | Brokers, vendors, contractors | Restricted lead, quotation, work order, invoice, task and status workflows |
| Mindlooms internal operations console | Authorized support/SRE/implementation | Provisioning and health; scoped and audited support access, never unrestricted customer browsing |

### 2.4 Default role matrix (minimum policy, not exhaustive)

| Role | May do | Must not do by default |
|---|---|---|
| Developer executive | Authorized portfolio summaries and corporate reports | Browse society private communications or visitor data after control is transferred |
| Sales staff | Assigned leads, approved inventory, offers and visits | View resident gate history or unrelated buyer records |
| Relationship manager | Assigned buyer, booking status and documents | Approve financial adjustments without delegation |
| Project manager | Project milestones, inspections, assigned contractors | Access buyer private documents unrelated to work |
| Committee administrator | Its society membership, settings and operations | Control unrelated projects or developer ERP |
| Accountant | Scoped invoices, allocations and reports | Approve own disbursements or edit posted entries |
| Guard | Current gate access and operational incident records | See payment balances, full KYC data or resident marketing information |
| Technician | Assigned work orders and necessary location/contact | Browse all resident or buyer records |
| Broker | Authorized inventory, own leads and commissions | See competitor pipelines or unassigned lead details |
| Resident/buyer | Own household/unit and entitled community features | See other households' private records |
| Auditor | Time-bounded read/export of approved evidence | Create/alter operational or financial records |

Authorization must support scoped, time-limited delegation. Post-handover access rights must be reviewed and changed when authority transfers.

## 3. Product 1 — Mindlooms Sales

**Product objective:** Turn digital property discovery into structured, trackable enquiries, appointments, reservations and sales.  
**Primary users:** Property prospects, sales representatives, marketing team, sales head, channel partners, developer administrators.  
**Primary outcome measures:** Qualified lead conversion; lead-to-visit conversion; visit-to-booking conversion; response time; sales attribution completeness; inventory conflict rate.

### S01 — Project showroom and digital experience

| ID / priority | Feature | What it does |
|---|---|---|
| S01-01 P0 | Project website CMS | Create branded project pages from approved property records, amenities, descriptions, location context, disclosures, media and contact information. Preview and publish revisions. |
| S01-02 P0 | Interactive property inventory | Display a tower/floor/unit selector with configuration, area, price information subject to authorization, availability timestamp and selected unit detail. Hide internal-only inventory and customer identities. |
| S01-03 P0 | Floor plans and comparison | Present approved plans with selectable configurations, comparison of area/features and accessible labels. Link every asset to the correct property revision. |
| S01-04 P0/P1 | 3D showcase and virtual tour | Render developer-approved 3D or panoramic assets with hotspots, navigation and fallback images/floor plans. Offer project-specific staged visualizations labelled as illustrative where applicable. Content production remains a separate implementation activity, not automatic from arbitrary plans. |
| S01-05 P0 | Enquiry and site visit CTA | Capture minimum necessary contact information, consent and selected unit or configuration; create linked lead and appointment request in CRM. Return acknowledgement even if downstream sync needs retry. |
| S01-06 P1 | Pricing and plan estimator | Show approved price components, indicative payment schedule or illustrative financing estimate with clear assumptions. Not a binding quotation, loan approval or financial advice. |
| S01-07 P1 | Sales-gallery presentation | Responsive presentation mode for demonstrations, guided navigation, unit shortlists and shareable approved brochures. |
| S01-08 P1 | Digital asset management | Manage media metadata, copyright/permission records, publication revisions, image compression and responsive variants. Restrict unpublished or obsolete content. |
| S01-09 P0 | Performance and accessibility | Provide responsive web experience, keyboard access, alternative non-3D path, loading/error states and analytics that do not require intrusive tracking. |

**Acceptance:** A prospect can discover units on mobile, select an available unit and submit an enquiry tied to the exact project/unit. Unavailable or unapproved information never appears as available. If 3D fails, the prospect can still navigate plans and submit an enquiry.

### S02 — Lead capture and CRM

| ID / priority | Feature | What it does |
|---|---|---|
| S02-01 P0 | Unified lead inbox | Capture leads from forms, showroom, manual walk-ins and approved imports; preserve source, origin timestamp, campaign and contact permission. Add connector-based lead sources in P1. |
| S02-02 P0 | Duplicate detection | Match normalized phone/email and defined project rules, propose duplicates for review, preserve source attribution and conversation history. Do not silently merge different people. |
| S02-03 P0 | Sales opportunity pipeline | Progress inquiry through new, contacted, qualified, visit, negotiation, booked, won/lost or closed; allow configurable states with transition reasons. |
| S02-04 P0 | Assignment and task queue | Assign by project, team, capacity or approved routing rule; show owner, due actions and reassignment history. Escalate unhandled leads. |
| S02-05 P0 | Customer timeline | Consolidate permitted enquiries, calls/notes, appointments, shortlists, messages, offers and decisions against contact/opportunity. |
| S02-06 P1 | CRM integrations | Sync approved fields with an incumbent CRM; map external IDs, conflict rules and stage mapping. Support import fallback and reconcile sync exceptions. |
| S02-07 P1 | Lead assistance | AI drafts summaries, identifies missing information and suggests follow-up using permitted context. Avoid profiling on sensitive attributes; staff can review and override suggestions. |
| S02-08 P0 | Data hygiene | Record opt-outs, source provenance, duplicate decisions, stale status and deletion/retention requests. Restrict exports by project/team. |

**Acceptance:** Every lead has a source, owner/status and timeline; authorized staff can reassign and find it; a duplicate import does not create parallel active bookings or erase provenance.

### S03 — Marketing and sales communication

| ID / priority | Feature | What it does |
|---|---|---|
| S03-01 P0 | Campaign attribution | Capture campaign/UTM and channel metadata, show leads, visits and bookings attributed according to a documented policy. |
| S03-02 P1 | Advertising connectors | Import approved campaign spend/statistics and match to leads using available identifiers; mark unknown attribution rather than invent it. |
| S03-03 P0 | Communications templates | Store approved message templates for enquiries, visits, documents, offers and follow-ups; track sent/delivered/failure status. |
| S03-04 P1 | Journey automation | Trigger allowed follow-ups after an enquiry, missed visit, requested update or published promotion; respect consent, quiet hours and stop on opt-out. |
| S03-05 P1 | Omnichannel communication | Integrate approved email, WhatsApp, SMS or calling providers. Preserve permission-scoped conversation history where supported. |
| S03-06 P1 | Campaign reporting | Compute cost per lead/visit/booking from actual spend and a named attribution window; differentiate gross booking value from realized revenue. |
| S03-07 P1 | Referral/loyalty programme | Generate opt-in resident/customer referral links, register referred leads with consent, apply attribution policy, track eligibility and rewards. Keep promotions separate from operational access. |

**Acceptance:** Consent withdrawal suppresses future marketing; an operational booking confirmation may still be sent under the applicable permitted basis. Reports identify the data window and attribution definition.

### S04 — Appointments, inventory and quotations

| ID / priority | Feature | What it does |
|---|---|---|
| S04-01 P0 | Site visit scheduling | Book available staff/project slots; confirm, reschedule, check in, cancel and record outcome. Associate lead, channel and project. |
| S04-02 P0 | Live inventory | Maintain authorized unit lifecycle: available, held, reserved, booked/sold, withdrawn; track status history. Sync with authoritative external inventory if present. |
| S04-03 P0 | Reservation hold | Atomically hold one unit for the permitted time; expire automatically; prevent conflicting channel/internal sales or simultaneous reservation. |
| S04-04 P0 | Pricing and quotations | Apply approved price list, area/type, scheme, concessions, optional charges and tax configuration to produce versioned quotes. Show assumptions and validity. |
| S04-05 P0 | Discount approval | Route exceptions through delegated approval thresholds; prohibit salesperson override outside approved limits. Record approved version and reason. |
| S04-06 P0 | Booking registration | Convert an eligible reservation to booking after agreed prerequisites, document status and verified token/payment status. Produce booking intake record for Develop/ERP. |
| S04-07 P1 | Booking amendments/cancellation | Require authorization, record reason, unwind reservation/booking state and trigger controlled refund or adjustment review and broker commission review. |
| S04-08 EXT | Agreements/payment integration | Send approved booking details to agreement/signing and payment providers or external ERP; record references and status; do not generate legally guaranteed documents from unreviewed templates. |

**Acceptance:** Concurrent requests cannot reserve the same exclusive unit. Repeated payment callbacks cannot create duplicate bookings. Quote revisions preserve the original approved commercial record.

### S05 — Channel partner management

| ID / priority | Feature | What it does |
|---|---|---|
| S05-01 P0 | Partner onboarding | Register partner entity, contacts, verification status, agreements and regional registration evidence as applicable; approve project-specific permissions. |
| S05-02 P0 | Partner portal | Present approved project inventory, marketing assets, own enquiry and site-visit history, own booking and commission status. |
| S05-03 P0 | Lead registration and attribution | Timestamp partner-submitted leads, detect duplicate claims, apply documented exclusivity/expiry policy, escalate disputes for authorized review. |
| S05-04 P1 | Allocation and offers | Limit access to allocated units or partner-specific offers; automatically prevent sale of unavailable stock. |
| S05-05 P1 | Commission calculation | Configure authorized tier and milestone rules, calculate draft entitlement using bookings/verified collection events, record reversals and disputes. |
| S05-06 P1 | Payout workflow | Approve eligible commission, accept invoice references, send to ERP or external finance, synchronize payment reference/reconciliation status. |
| S05-07 P1 | Partner performance | Show approved funnel statistics, quality, conversion and earnings for management; partner can only see own scope. |

**Acceptance:** An unattributed or disputed lead cannot silently trigger commission payout. A canceled booking initiates reconciliation/reversal review without deleting its historical records.

### S06 — Sales management and handoff

| ID / priority | Feature | What it does |
|---|---|---|
| S06-01 P0 | Sales dashboards | Project/tower funnel, lead ageing, visit conversion, inventory status and sales performance using defined metrics and permission scopes. |
| S06-02 P1 | Sales forecasting | Forecast indicative bookings by pipeline and documented assumptions; display uncertainty, historical comparison and forecast date. |
| S06-03 P0 | Booking handoff | Transfer authorized buyer relationship, unit, booking reference, agreed plan and document checklist to Develop; create external ERP references if connected. |
| S06-04 P0 | Audit and integrations | Log offers, price changes, reservations and conversion history; reconcile sales CRM data against booking and finance source systems. |

**Sales end-to-end definition of done:** Published project → enquiry → qualified lead → site visit → approved quote → exclusive reservation → verified booking → buyer onboarding. Failure, cancellation, duplicate lead, conflicting hold, late payment and integration outage each have a defined, testable alternative path.

## 4. Product 2 — Mindlooms Develop

**Product objective:** Give a developer one operational record from project establishment and redevelopment commitments through construction, buyer communication, possession and warranty.  
**Primary users:** Development head, redevelopment and liaison teams, project managers, engineers, contractors, customer relationship managers, buyers, existing society members, handover and after-sales staff.  
**Outcome measures:** Obligation completion; documentation completeness; overdue milestones; buyer enquiries; on-time possession; unresolved critical defects; warranty repair time; repeat-defect rate.

### D01 — Development and land records

| ID / priority | Feature | What it does |
|---|---|---|
| D01-01 P1 | Land/project intake | Register site, survey/plot identifiers, transaction type, legal entities, contact records, project feasibility assumptions and responsible owner. |
| D01-02 P2 | Feasibility workspace | Store area, permitted-development assumptions, cost, anticipated saleable area, pricing and scenario inputs; retain version and reviewer. Do not certify zoning or entitlement automatically. |
| D01-03 P1 | Due diligence checklist | Track title, encumbrance, consent, technical, legal and other locally required evidence; assign reviewers; distinguish submitted, verified, expired and missing documents. |
| D01-04 P1 | Acquisition milestones | Store signed commitment references, consideration schedules, due dates and evidence; send approved financial obligations to ERP. No unreviewed legal conclusions. |
| D01-05 P1 | Project activation | Convert approved land/project record to phase/tower/unit hierarchy; assign internal teams and link source drawings and approvals. |
| D01-06 P1 | Risk and dependency register | Record risks, ownership, mitigation, due dates, blockers and supporting evidence; escalate overdue reviews. |

**Acceptance:** A developer can establish a new project with verified scope and accountable owners; preliminary assumptions remain clearly distinguished from approved evidence.

### D02 — Redevelopment member and agreement management

| ID / priority | Feature | What it does |
|---|---|---|
| D02-01 P0 | Existing society register | Create society, existing buildings, member household/ownership relationships, unit details, tenancy and occupant records; restrict personal documents. |
| D02-02 P0 | Entitlement and area mapping | Record existing and proposed carpet area, rehabilitation unit, special-case notes and evidence. Maintain revisions and prevent inconsistent duplicate mappings. |
| D02-03 P0 | Member onboarding | Import member list, invite authorized member or representative, collect required documents via secure request, mark review status and missing items. |
| D02-04 P0 | Proposal and meeting records | Publish approved proposals/notices, collect acknowledgements and structured queries, store meeting minutes and resolutions with version history. |
| D02-05 P0 | Consent and agreement tracking | Store documented consent/agreement status, signer identity/reference, version, date and evidence. Support joint ownership and authorized representation. Do not declare legal validity or statutory voting sufficiency without qualified review. |
| D02-06 P1 | Dispute and exception cases | Register disputed entitlement, ownership or agreement details, assign reviewer, attach evidence, restrict visibility and prevent unresolved cases from appearing as finalized. |
| D02-07 P0 | Member portal | Let each authorized household see its own agreement/obligation status, project milestones, shared notices, contact and grievance route. Provide export of permitted records. |

**Acceptance:** Multiple joint owners can be represented without duplicate entitlements. A member cannot access another household's private documents. Revised agreements preserve the prior signed version and evidence.

### D03 — Redevelopment obligation management

| ID / priority | Feature | What it does |
|---|---|---|
| D03-01 P0 | Obligation ledger | Record each agreed obligation by member and signed source: recurring displacement rent, brokerage, corpus, hardship compensation, accommodation or other agreed consideration. Capture amount, frequency, start/end, due date and policy. |
| D03-02 P0 | Schedule generation | Generate draft obligations for verified agreement terms, including prorated periods where configured; support authorized amendments and stop conditions. |
| D03-03 P0 | Payment-status tracking | Record payment request, approval, bank/payment reference, verified settlement, partial payment, arrears, adjustment and dispute. Integrate financial posting with ERP/external accounting. |
| D03-04 P0 | Member statement | Show member-specific obligation due, paid, pending and disputed balances, supporting payment evidence and status date. |
| D03-05 P0 | Reminder and escalation | Alert assigned developer team before due dates, highlight missed/partial payments, escalate unresolved exceptions; send appropriate member updates. |
| D03-06 P1 | Forecast and cash requirement | Aggregate upcoming obligation schedules by project and period, export finance forecast with assumptions. |
| D03-07 P0 | Settlement/transition review | Track final entitlement allocation, clearance review, compensation balance and property possession eligibility based on authorized decision, not automated coercion. |

**Example flow:** Agreement approved → eligible obligation configured → monthly schedule generated → finance receives payment request → verified settlement received → statement updated → exceptions routed → final closure reviewed.

**Acceptance:** Re-running the schedule does not duplicate a month's obligation. Partial and corrected payments reconcile to the statement. An amended agreement has an effective date and never destroys payment history.

### D04 — Project and construction progress

| ID / priority | Feature | What it does |
|---|---|---|
| D04-01 P0 | Project planning | Create work breakdown by phase, tower, activity, responsible team, baseline dates, dependencies and milestone acceptance criteria. |
| D04-02 P0 | Milestone progress | Record planned/actual dates, percentage or discrete completion, evidence, reviewer and reason for delay. Distinguish work completed from milestone formally certified. |
| D04-03 P0 | Site updates | Submit dated site photos/videos, progress notes, issue flags and attachments; require authorized publication before sharing with buyers/members. |
| D04-04 P1 | Daily site reports | Track work progress, attendance/resource summaries, deliveries, weather/site observations, exceptions and handover notes; enable mobile/offline draft capture. |
| D04-05 P1 | Project dependencies | Track blockers, drawing approvals, materials, inspections and preceding activities; alert assigned owner when critical work becomes late. |
| D04-06 P1 | Contractor coordination | Maintain authorized contractor assignments, work packages, progress submissions, issue lists and completion evidence; link commercial work orders to ERP. |
| D04-07 P2 | Detailed planning and cost | Import WBS/schedule, track quantities, planned/actual cost and earned-value metrics using approved baselines and ERP actuals; maintain change history. |
| D04-08 P2 | BIM/drawing visualization | Associate model/drawing references with activity/location/asset; display revisions and progress evidence. Treat model ingestion and quantity extraction as validated specialized integrations. |

**Acceptance:** Progress can be reported without changing a certified milestone. Any buyer communication or construction-linked payment trigger uses the approved, appropriate milestone version rather than unreviewed photos.

### D05 — Drawings, approvals and project documents

| ID / priority | Feature | What it does |
|---|---|---|
| D05-01 P0 | Project document register | Categorize plans, certificates, correspondence, agreements, approvals, manuals and internal evidence; apply revision history and role scopes. |
| D05-02 P1 | Drawing/RFI workflow | Submit/receive drawings and requests for information; review, approve, revise or reject, assign deadlines, notify affected teams of superseded versions. |
| D05-03 P1 | Approval tracker | Maintain jurisdiction-configured checklist, required evidence, application/reference, submission date, authority status, expiry and responsible reviewer. |
| D05-04 P0 | Buyer document vault | Publish only authorized customer documents and approved project updates; support access logs and downloadable current/signed versions. |
| D05-05 EXT | E-signing and registry integration | Send approved documents to authorized signing provider and ingest signed reference/version/status, where legally suitable. Store evidence of actions without pretending every form is eligible for online signature. |
| D05-06 P1 | Renewal/compliance alerts | Notify owners on expiring permissions, missing evidence or upcoming review. Human/legal signoff remains required. |

**Acceptance:** A superseded drawing or unsigned agreement cannot appear as the approved current document. Only entitled buyers can retrieve their own private agreement.

### D06 — Buyer onboarding and self-service

| ID / priority | Feature | What it does |
|---|---|---|
| D06-01 P0 | Booking intake | Create buyer/unit relationship from verified Sales or external CRM record; validate unique booking reference and preserve original source. Handle multiple authorized applicants. |
| D06-02 P0 | Buyer activation | Invite buyer into developer-branded app/web, verify account, show document checklist and relationship manager contact. Support authorized representative/delegation. |
| D06-03 P0 | Purchase overview | Display booked unit, relevant plan, approved commercial summary, milestone timeline, upcoming actions and contact/support route. |
| D06-04 P0 | Document requests | Collect required documents with purpose, status, missing-item/rejection reason and upload instructions. Limit staff access; avoid collecting unnecessary sensitive identifiers. |
| D06-05 P0 | Personalized updates | Publish approved progress, appointment, documentation and possession updates by project/unit/relationship. |
| D06-06 P1 | Buyer choices | Offer approved materials, fittings, customization selections, deadlines, price-impact review and change record where supported. |
| D06-07 P0 | Buyer support | One case route for purchase, progress, payment, documentation, possession and service queries; display status and authorized communication. |

**Acceptance:** A buyer awaiting possession sees their own unit and purchase records, not occupied-community security features they are not entitled to. Another buyer's documents cannot be retrieved by changing IDs.

### D07 — Payment plan and collections visibility

| ID / priority | Feature | What it does |
|---|---|---|
| D07-01 P0 | Contractual payment schedule | Import or create approved time-linked, construction-linked or hybrid plan from agreement; preserve version, amounts and triggers. |
| D07-02 P0 | Demand and statement | Generate or import approved demand letter/reference and buyer statement; include due amount, date, verified receipts and pending/adjusted sums. ERP/external ledger is authoritative for actual financial posting. |
| D07-03 P0 | Payment link and receipt | Initiate configured payment method; show pending vs verified success; display receipt or finance-generated reference and allocation. |
| D07-04 P1 | Collection queue | Aging, upcoming due, partial/late payment, disputed balance and assigned follow-up. Configurable communications and controlled escalation. |
| D07-05 P1 | Loan/disbursement tracking | Record lender or verified callback status, sanction/disbursement milestones, NOC requirements, pending document checklist; no underwriting or approval promised. |
| D07-06 P0 | Adjustment and cancellation sync | Reflect finance-authorized credit/debit, refund, amended plan or cancellation; show original transactions for audit. |
| D07-07 P1 | Cashflow visibility | Aggregate expected and actual collections with source timestamps, payment-plan assumptions and reconciliation exceptions. |

**Acceptance:** Pending bank/gateway transactions do not count as settled. Partial allocation and an approved refund update the displayed statement correctly; neither app nor AI may independently alter contract price or post a financial journal.

### D08 — Quality inspections

| ID / priority | Feature | What it does |
|---|---|---|
| D08-01 P0 | Inspection templates | Define property/room/component checklist, required evidence, pass/fail/not applicable/blocked options and reviewer. Support versioned templates. |
| D08-02 P0 | Inspection capture | Schedule inspector, location and unit; capture notes, photos, defects, timestamps and offline drafts; sync idempotently. |
| D08-03 P0 | Defect register | Classify issue, severity, affected component, responsible contractor, due date, evidence and dependencies. Flag critical issues to human team. |
| D08-04 P0 | Rectification workflow | Assign work, accept updates/evidence, schedule verification, reopen failed repair and preserve history. |
| D08-05 P1 | Floor plan pinning | Place issue markers on approved floor plan/room; preserve location and plan revision. Support list fallback. |
| D08-06 P1 | Quality analytics | Aggregate recurring issue categories by project, contractor, location and installed product. Show evidence and require qualified investigation of potential systemic defects. |

**Acceptance:** A repair is not marked verified solely because the contractor submits a photo. Inspector/reviewer confirms it or reopens with evidence. Critical findings remain visible until an authorized resolution.

### D09 — Possession and digital handover

| ID / priority | Feature | What it does |
|---|---|---|
| D09-01 P0 | Readiness checklist | Display inspection, required approval/document, contract/payment status, critical snag and authorized possession review. Do not treat the system alone as legal permission to withhold or deliver possession. |
| D09-02 P0 | Appointment scheduling | Offer available inspection/key handover slots; confirm, reschedule and track attendance. |
| D09-03 P0 | Buyer walkthrough | Conduct guided inspection and capture buyer-reported defects, acknowledgement and unresolved items with evidence. |
| D09-04 P0 | Handover pack | Publish authorized key/access inventory, manuals, agreements/acknowledgement, warranty terms and pending follow-ups. Record delivery/receipt. |
| D09-05 P0 | Handover approval | Authorized staff confirm possession event and rationale/status; preserve timeline of approvals, outstanding items and acknowledgement. |
| D09-06 P0 | Property onboarding handoff | Request eligible owner/occupancy mapping in Property, invite residents and transfer only the authorized operational records. |
| D09-07 P1 | Handover analytics | Track units ready, appointments, completed possession, pending items, time-to-close, satisfaction and exceptions. |

**Acceptance:** A handover event creates a single authoritative possession record. Replaying it does not create duplicate residents. Warranty and open developer defects remain owned by Develop after community activation.

### D10 — Property passport and warranty

| ID / priority | Feature | What it does |
|---|---|---|
| D10-01 P0 | Digital property passport | Link approved unit layout, equipment references, manuals, installation dates, inspection and handover evidence and warranty records. Segment permanent property data from personal owner records. |
| D10-02 P0 | Warranty register | Configure terms, applicable components, start/end dates, exclusions and contract/source; verify coverage with authorized review. |
| D10-03 P0 | Service intake | Accept resident/buyer request with category, location, evidence, contact preference and urgency; assign to correct warranty/ordinary-maintenance queue. |
| D10-04 P0 | Warranty decision | Show relevant policy and facts to authorized staff; record eligible, ineligible, uncertain or pending review, with reason and appeal/escalation. |
| D10-05 P0 | Repair coordination | Schedule contractor visit, record access permission, work done, parts, proof, verification, closure and reopen. |
| D10-06 P1 | Recurrence intelligence | Identify repeated defects by component, building or contractor; generate review queue and trend reports, not automated engineering diagnosis. |
| D10-07 P1 | AI assistance | Retrieve builder-approved warranty documents and ask structured questions; summarize case with citations. Never provide hazardous electrical/gas/fire repair instructions; urgent issues route to qualified human response. |
| D10-08 P1 | Ownership transition | With authority and consent where applicable, transfer relevant unit manuals, transferable warranty and property service history; exclude former residents' personal data. |

**Acceptance:** A warranty case can be routed from Property without duplicate tickets; ownership transfer does not expose prior owner's private documents; dangerous complaints are escalated rather than handled only by a chatbot.

### D11 — Developer communications, satisfaction and dashboards

| ID / priority | Feature | What it does |
|---|---|---|
| D11-01 P0 | Relationship manager workspace | Assigned buyers/members, open requests, pending documents and approved financial status; task inbox and escalation. |
| D11-02 P0 | Milestone communications | Publish targeted progress/possession updates and collect acknowledgement or feedback; avoid sharing unapproved milestones. |
| D11-03 P1 | Customer feedback | Trigger surveys after defined milestones, possession or service closure; route low scores for review and summarize by project. |
| D11-04 P0 | Executive dashboard | Project milestones, handover readiness, open defects, customer cases and redevelopment obligations in scoped reports; drill to evidence. |
| D11-05 P1 | Operational forecasts | Flag overdue dependencies, possible risks and expected workload using explicit data and assumptions. Staff verifies before decision. |
| D11-06 P0 | Developer-to-society transition | Prepare inventory, transferable asset/document records, active warranty obligations, ownership/occupancy baseline and authority transition checklist. Export and reconcile before transfer. |

**Develop end-to-end definition of done:** A developer can onboard an existing redevelopment member or booked buyer, capture approved obligations/milestones, display progress and verified payment status, inspect a unit, handle defects, schedule possession, produce handover evidence and transition eligible resident records without duplicating or leaking data.

## 5. Product 3 — Mindlooms Property

**Flagship product.** The complete society and property management system; resident services, security, accounting, facility operations, leasing and authorized after-market services are modules inside this product, not separate products.

**Product objective:** Enable a small standalone society, developer-led property, large township or commercial portfolio to operate efficiently while giving residents a reliable, low-friction branded experience.  
**Primary users:** Residents, owners, tenants, committee members, community manager, estate manager, accountant, guards, security supervisor, technicians, vendors, leasing manager, commercial tenant administrators and developer administrators with appropriate permissions.  
**Outcome measures:** Resident activation; successful access throughput; billing accuracy; reconciled collection rate; ticket resolution; maintenance compliance; amenity utilization; operational cost; resident satisfaction.

### P01 — Community setup and member lifecycle

| ID / priority | Feature | What it does |
|---|---|---|
| P01-01 P0 | Community configuration | Establish building/tower structure, units, parking, common areas, amenities, gates, association/operator, applicable policies, emergency contacts and fiscal/calendar settings. |
| P01-02 P0 | Owner and resident register | Record owner/co-owner, tenant/occupant, household members and relationship effective dates. Maintain changes without exposing historical private records to subsequent occupants. |
| P01-03 P0 | Invitation and verification | Invite by secure channel, confirm identity/relationship using authorized policy, review pending requests, resend, deactivate departed residents and recover accounts. |
| P01-04 P0 | Move-in/out requests | Collect necessary information, scheduled date, authorized approvals, access changes, fee reference and handover checklist; support exceptions for residents without smartphones. |
| P01-05 P0 | Parking and vehicle registry | Associate assigned/visitor slots and permitted vehicles with effective dates; detect conflicts, change allocations and audit access deactivation. |
| P01-06 P1 | Multiple properties/residencies | Allow one account to select multiple authorized units/roles, with clear current context and distinct billing, communications, access rules and visibility. |
| P01-07 P0 | Society transition | Import developer handover baseline, review completeness and establish committee/controller authority. Transfer only authorized documents, open developer warranty issues and operational records. |
| P01-08 P0 | Admin and staff roles | Scope managers and staff to assigned building, gate, task, finance or facility permissions. Support time-limited delegation and leaver reviews. |

**Acceptance:** A resident moves out on the effective date; relevant temporary credentials are revoked without deleting society financial history, open maintenance evidence or permanently required records. A new tenant does not inherit former resident's private gate history, documents or messages.

### P02 — Resident app and communication

| ID / priority | Feature | What it does |
|---|---|---|
| P02-01 P0 | Resident home | Display actionable due payments, visitor requests, open complaints, bookings, current notices and emergency assistance without irrelevant modules. |
| P02-02 P0 | Notices and announcements | Publish authorized notices by community/tower/segment with attachments, scheduled time, expiry, priority and acknowledgement; record edits and delivery. |
| P02-03 P0 | Notification inbox | Show actionable and informational events, mark read, preserve context links and language preference; allow user to manage nonessential notifications. |
| P02-04 P1 | Community discussions | Moderated posts, comments, topic channels, photos and report/delete workflow; restrict member directory exposure and address abuse. |
| P02-05 P1 | Events | Publish event, capacity, RSVP, waitlist, fee or free registration, reminders, cancellation and participation summary. |
| P02-06 P0 | Document library | Present approved bylaws, circulars, forms and shared records with permission scope; avoid public links to sensitive files. |
| P02-07 P1 | Resident directory | Optional, consent-controlled contact discovery; no unrestricted disclosure of phone numbers or ownership/tenancy information. |
| P02-08 P0 | Multilingual accessibility | Localizable UI/text, accessible navigation, minimum-text workflows for guards/residents, scalable font and alternative manual/assisted routes. |

**Acceptance:** A resident receives relevant society notices and can access the linked action. Opt-out suppresses marketing, not essential authorized operational notifications. A manager cannot post another community's notice.

### P03 — Governance, forms and approvals

| ID / priority | Feature | What it does |
|---|---|---|
| P03-01 P0 | Committee and governance records | Record committee roles, term, meeting schedule, minutes, resolutions, assigned actions and approved document versions. |
| P03-02 P1 | AGM and polls | Configure eligible voters, topic, window, privacy, quorum settings, vote record/aggregate and controlled publication; distinguish informal poll from legally binding vote. Local validity requires specialist review. |
| P03-03 P0 | Digital forms | Configurable requests for renovation, move, parking, pet, facility or other approved community operations; evidence, review, approved/rejected reasons and status history. |
| P03-04 P1 | Rule and violation workflow | Record issue, policy reference, evidence, notification and review/appeal route; manual authorized determination. Avoid automatic punitive actions or discriminatory profiling. |
| P03-05 P0 | Approval matrix | Set delegated approvals for expenses, access exceptions, forms, documents and vendor activities. Preserve decision actor, thresholds and separation of duties. |
| P03-06 P1 | Meeting action tracker | Follow assigned resolutions, due dates, progress, closure and documentation. Report overdue actions to authorized committee. |

**Acceptance:** A submitted form receives traceable approval or rejection and appeal/escalation route. A poll restricts voting to configured eligible users and never claims statutory validity without review.

### P04 — Visitor, delivery and parcel management

| ID / priority | Feature | What it does |
|---|---|---|
| P04-01 P0 | Visitor pre-authorization | Resident creates time-limited pass for expected visitor, delivery or service provider; configure permitted gate and expiry; revoke pass. |
| P04-02 P0 | Walk-in visitor | Guard captures minimum authorized identity/contact/reason, requests resident or authorized desk approval, records decision and entry/exit. Provide assisted fallback when app is unavailable. |
| P04-03 P0 | Gate dashboard | Show current queue, valid/expired/used passes, authorized entries and pending approvals; fast lookup, retry and supervisor exception. |
| P04-04 P0 | Guest notifications | Send arrival request/status to relevant household; allow authorize/deny subject to lawful access policy. Track delivery failures and fallback. |
| P04-05 P0 | Check-in/out | Log authenticated guard/device decision, timestamp, gate, visit category, unit/reference and status; handle missing checkout and exception correction with reason. |
| P04-06 P0 | Delivery workflow | Register arrival, notify resident, approve pickup/drop according to policy; separate courier/parcel record from unnecessary visitor profiling. |
| P04-07 P1 | Parcel desk | Track parcel received, notified, stored, collected using permitted token or alternative verification, and exceptions. Avoid storing photos of private parcel contents. |
| P04-08 P0 | Temporary contractor access | Scope by unit/work order, authorized time and location; end access after expiry/closure. |
| P04-09 P0 | Gate reports | Provide authorized counts and incident-relevant records with retention and access restrictions. No cross-property unrestricted visitor database. |

**Acceptance:** An expired/revoked visitor QR is not accepted as valid; guard can follow approved manual fallback; duplicate scan does not create duplicate active entries. Residents without phones are not denied lawful access to their homes.

### P05 — Security, smart access and hardware

| ID / priority | Feature | What it does |
|---|---|---|
| P05-01 P0 | Guard and gate assignment | Manage guard shifts, gate/device assignment, supervisor review, duty handover and emergency instructions. |
| P05-02 P0 | Offline gate operations | Store scoped, short-lived authorized pass/device configuration cache; queue event IDs offline, show last sync and reconcile conflicts after reconnect. Preserve manual procedures and fail-safe policy. |
| P05-03 P1/EXT | QR and credentials | Issue scoped, expiring and revocable credentials; integrate supported scanner, card, PIN or RFID. Prevent replay where device capability permits; distinguish credential from legal right of access. |
| P05-04 P1/EXT | Vehicle access and parking | Integrate authorized barriers, vehicle credentials and available parking status; allow guard override with recorded reason and physical safety checks. |
| P05-05 P2/EXT | Intercom and smart lock integration | Send authorized, time-limited requests to supported vendor devices; record result, health and failures. No promise of universal hardware compatibility. |
| P05-06 P1 | Security patrol and incident log | Assign patrol checkpoints, record authorized check-in and exceptions, incident category, evidence, response, handover and closure with restricted visibility. |
| P05-07 P0 | Emergency assistance | Dedicated emergency contact/alert workflow with visible delivery/status, local procedure and direct alternative emergency channels. The app must not be the only emergency communication method. |
| P05-08 P1 | Hardware fleet monitoring | Register device, property/gate, adapter, connection/last seen and supported firmware configuration; alert outages and permit safe rollback/reprovisioning. |
| P05-09 P2/EXT | CCTV reference integration | Link permitted incident reference/time/location or vendor evidence where contract and law permit. Avoid broad facial recognition or indiscriminate recording/monitoring by default. |

**Hardware non-negotiables:** Physical gate safety and emergency egress are designed and certified by qualified integrators; software must never obstruct fire egress or essential resident access. Keep staffed/manual or other non-smartphone alternative. Before commercial hardware sale, test power loss, network outage, retry, revoked credentials, device disconnect, controller failure and emergency mode at the installed site.

**Acceptance:** A gate can continue safe essential operations during service or connectivity loss, display cache freshness and reconcile once recovered. No remote command triggers unsafe barrier behavior, and every privileged action is traceable.

### P06 — Staff and vendor operations

| ID / priority | Feature | What it does |
|---|---|---|
| P06-01 P0 | Household staff register | Residents manage authorized recurring staff access and schedule; limit personal data and do not publish unrestricted worker ratings/profiles. |
| P06-02 P0 | Community staff register | Track employees/contracted staff, role, duty, building, activation/deactivation and authorized contact records. |
| P06-03 P1 | Attendance and roster | Log duty attendance/shift events, exceptions and supervisor confirmation. Export approved summaries to payroll/agency; no arbitrary deductions. |
| P06-04 P0 | Vendor directory | Record contracted vendors, service category, agreements, contact, authorized team, coverage and expiry. |
| P06-05 P1 | Vendor self-service | Restricted portal for assigned requests, quotations, work orders, proof, invoices and payment status. |
| P06-06 P1 | Performance reviews | Report service delivery, resolution, repeat work and feedback at contract level, with correction and review of disputed evidence. |

**Acceptance:** A worker leaving a contract loses related access promptly; payroll-affecting corrections require authorized approval and retain evidence.

### P07 — Complaints, service desk and requests

| ID / priority | Feature | What it does |
|---|---|---|
| P07-01 P0 | Complaint intake | Resident submits category, location, description, attachments, preferred service window and urgency; receives ID and status. Allow manager/desk intake on behalf of resident. |
| P07-02 P0 | Classification and routing | Assign by category/location/responsibility, separate ordinary society issue from developer warranty, external emergency or shared facility matter. |
| P07-03 P0 | SLA and escalations | Configure working calendars, response/resolution targets, responsible group, escalation levels, pause reasons and breach alerts; preserve actual timeline. |
| P07-04 P0 | Work order and appointment | Assign staff/vendor, schedule visit, obtain access permission, track accepted/in progress/blocked/resolved and evidence, route reassignment. |
| P07-05 P0 | Resolution/reopen | Staff records work and evidence; authorized reviewer or resident verifies when appropriate; allow reopen and satisfaction feedback. |
| P07-06 P1 | Omnichannel requests | Intake approved email/chat/WhatsApp or call summary and link to same case with duplicate handling and privacy restrictions. |
| P07-07 P1 | AI issue assistance | Translate, classify and summarize request, propose routing and knowledge-base answer with human escalation for urgent, uncertain or sensitive cases. |
| P07-08 P0 | Complaint reports | Backlog, ageing, first-response, resolution, reopened and overdue by category/property; preserve scope and ticket counts. |

**Acceptance:** One unresolved case has one active authoritative record despite repeated messages. Residents can track progress and escalate/reopen. A developer warranty route shares only the necessary case data and keeps visible responsibility.

### P08 — Amenity, resource and parking bookings

| ID / priority | Feature | What it does |
|---|---|---|
| P08-01 P0 | Amenity catalog | Define facility, hours, capacity, eligibility, closure, maintenance window, usage rule and contact. |
| P08-02 P0 | Booking and availability | Select available dates/slots, apply capacity and allowed usage limits, place short payment hold where relevant, confirm or release atomically. |
| P08-03 P0 | Charges and cancellations | Apply configured fee/deposit/refund rules, payment status, cancellation reason and approved ledger link. |
| P08-04 P1 | Waiting list and approvals | Join waitlist, offer released slot within expiry, route special events or permits for authorized review. |
| P08-05 P1 | Check-in/usage | Record permitted attendance/check-in and facility condition; report no-show and damage through documented review. |
| P08-06 P1 | Visitor/commercial parking | Offer assigned or temporary parking allocation with capacity, time window, eligibility and charge; avoid overlapping reservations. |
| P08-07 P1 | Usage reports | Show availability, peak time, bookings, cancellation and facility revenue with approved data; help schedule maintenance. |

**Acceptance:** Concurrent reservation requests cannot exceed capacity; failed payment releases hold; maintenance closure informs affected residents and routes any refund/alternative booking.

### P09 — Billing, dues and payments

| ID / priority | Feature | What it does |
|---|---|---|
| P09-01 P0 | Charge configuration | Version maintenance, fixed/area-based charge, utility, parking, booking fee, reserve contribution and applicable approved tax/interest policies; effective dates and owner/tenant responsibility. |
| P09-02 P0 | Invoice generation | Create draft recurring/one-time invoices by unit/liable account; preview counts/totals, detect missing inputs, approve and issue one unique invoice per applicable period. |
| P09-03 P0 | Member statement | Present issued invoices, payments, allocations, adjustments, outstanding, due date and status history with downloadable receipts. |
| P09-04 P0 | Payment gateways | Initiate approved online payment; process signed callback idempotently; confirm amount/currency, allocation and settlement status; support manual cash/cheque/bank reference according to policy. |
| P09-05 P0 | Reconciliation | Import bank/settlement records, suggest exact matches, retain unmatched/duplicate/partial cases and reviewer approval. Distinguish gateway success from bank settlement. |
| P09-06 P0 | Reminders and ageing | Upcoming due, overdue, partial payment, dispute and late charge status; communicate respectfully with appropriate scope. No automated blocking of home access for arrears. |
| P09-07 P0 | Credits, refunds and corrections | Authorized credit/debit note, payment reallocation, refund request, cheque return and reversal linked to financial transaction. Preserve original posted record. |
| P09-08 P1 | Utility billing | Capture validated meter readings, unit conversion, tariff version and common allocation; flag anomalies and allow approved correction with evidence. |
| P09-09 P0 | External accounting handoff | Export structured invoice/payment/journal records or integrate approved ledger; show posting failures and reconciliation difference rather than suppressing them. |

**Acceptance:** Retrying invoice generation does not duplicate charges. A partial payment reduces only allocated outstanding; a reversed payment restores correct balance. Signed callbacks with wrong amount or repeated event go to safe exception handling.

### P10 — Society accounting and expense governance

| ID / priority | Feature | What it does |
|---|---|---|
| P10-01 P0/EXT | Society chart of accounts | Use approved chart, cost centers/funds, opening balances and fiscal year; pilot through external accounting or a controlled internally validated ledger, not both as independent masters. |
| P10-02 P1 | Double-entry ledger | Post balanced, immutable debit/credit journals from approved operational source events; period locks, reversal/adjusting entries, audit and reconciliation. Use exact monetary decimal/minor-unit rules; no floating-point money. |
| P10-03 P0 | Expense request | Staff/committee requests amount/category/vendor with justification and evidence; approvals based on authorized threshold and budget. |
| P10-04 P0 | Vendor invoices | Register invoice, verify duplicate, attach goods/service evidence, assign account/category, route for approval and record payment status. |
| P10-05 P1 | Purchase orders and receipt | Issue approved PO, receipt of goods/services, verify invoice against agreed order and receipt, route discrepancies. |
| P10-06 P0 | Budget control | Annual/period budget by category/property, actual/committed/remaining, variance alerts and explanation. |
| P10-07 P1 | Cash/bank and petty cash | Track bank or cash ledger references, authorized receipts/disbursements, reconciliation and petty cash settlement. No one approves own payment. |
| P10-08 P1 | Financial statements | Trial balance, balance sheet, income/expenditure or equivalent configured reports, member/vendor ageing, utility and budget reports. Reconcile to ledger; qualified accountant signs off. |
| P10-09 P1 | Audit and period close | Lock closed periods, document adjustments, export authorized reports and audit evidence, end-of-period checklist and retention. |
| P10-10 P1 | AI invoice extraction | Draft vendor invoice fields from scanned file, confidence per critical field, duplicate warnings, human verification before posting. |

**Release constraint:** Real invoices can use external finance integration during the initial release. Do not claim full accounting parity until double-entry controls, financial reports, reconciliation, accountant review and test fixtures pass. Regional tax/filing adapters require specialist validation.

### P11 — Facilities, assets and preventive maintenance

| ID / priority | Feature | What it does |
|---|---|---|
| P11-01 P0 | Asset register | Register lifts, pumps, generators, fire systems, HVAC, electrical installations, gym and other equipment: location, model, serial, installation, status, manuals and responsible party. |
| P11-02 P0 | QR asset tag | Generate authorized unique asset tag; scan to display permitted details or start inspection/work order. No public exposure of sensitive building details. |
| P11-03 P0 | Service schedule | Define periodic maintenance, checklist, required qualification, vendor, due date and service evidence; generate tasks and reminders. |
| P11-04 P0 | AMC and warranty calendar | Track contract scope, vendor, term, pricing reference, visits, expiry, SLA, warranty and renewal review. |
| P11-05 P0 | Work orders | Create planned/reactive job, assign technician/vendor, required tools/parts, scheduling, safety/permit checklist, progress, cost reference and verified completion. |
| P11-06 P1 | Spare parts and consumables | Track stock, location, issue/return, reorder level and supplier; integrate ERP inventory if relevant. |
| P11-07 P1 | Facility inspections | Configurable inspection checklists by asset/location; capture evidence, failed items, corrective task, reviewer and overdue actions. |
| P11-08 P1 | Asset lifecycle | Track repairs, replacement recommendation, downtime, cost and disposal/transfer approval. Depreciation sourced from relevant validated accounting ledger. |
| P11-09 P2/EXT | IoT/energy/water | Connect supported meters/sensors for telemetry and anomalies, report trends and missing data. No safety-critical automated control or unverified predictive guarantee. |
| P11-10 P1 | Facility dashboard | Upcoming services, asset downtime, overdue AMC, worker workload, cost and repeat failure; source and freshness visible. |

**Acceptance:** Scheduled maintenance produces exactly one task per configured occurrence, and an overdue or failed safety-related inspection remains visible and escalated to qualified humans. A resident cannot access restricted equipment controls or internal building security configuration.

### P12 — Rental, leasing and commercial tenancy

| ID / priority | Feature | What it does |
|---|---|---|
| P12-01 P1 | Rental inventory | Mark owner/operator-authorized rental units, availability, configuration, terms and current occupancy; prevent duplicate active exclusive lease. |
| P12-02 P1 | Tenant onboarding | Record approved tenant/applicant relationship, verified required documents, authorized occupants and dates; review and delete unnecessary rejected-applicant data. |
| P12-03 P1 | Lease register | Store signed lease reference, rent, deposit, escalation, lock-in, renewal/notice dates, permitted uses and responsibilities. Do not interpret legal enforceability automatically. |
| P12-04 P1 | Rent and charges | Generate approved rent schedule, common area/parking/utility charges and statements; calculate according to versioned signed terms and reconcile payments. |
| P12-05 P1 | Deposits and adjustments | Track deposit receipt, deductions with evidence, settlement/refund approval, dispute and financial posting reference. |
| P12-06 P1 | Renewals and exit | Remind before expiry, generate proposed renewal terms, review/approve and record new agreement or move-out/inspection. Deactivate temporary credentials. |
| P12-07 P1 | Commercial tenant services | Tenant administrator accounts, scoped team access, shared service requests, visitor appointments and approved tenant billing/documents. |
| P12-08 P2 | Fit-out approvals | Submit plans, contractor access and work windows, review required evidence, permits and inspections; record approval status and conditions. |
| P12-09 P1 | Leasing reports | Occupancy, vacancy, lease expiry, rent ageing, expected rent and outstanding deposit liabilities; distinguish contractual and collected amounts. |
| P12-10 P2 | Other commercial workflows | Configurable commercial expense allocation, turnover-related charge inputs or workspace resource rules, only with contracted requirements and qualified review. |

**Acceptance:** A future lease does not grant present access before its effective date. Lease termination revokes tenant entitlements, retains required history and produces authorized settlement review. The system cannot release a deposit without approved financial workflow.

### P13 — Resale, ownership transfer and developer relationship

| ID / priority | Feature | What it does |
|---|---|---|
| P13-01 P1 | Authorized listings | Owner/operator may opt in to publish rental/resale availability, approved media, expected price/rent and contact route; remove listing promptly on withdrawal. |
| P13-02 P1 | Enquiry handoff | Capture consented enquiry, send to approved owner/representative or Sales for developer project, preserve attribution and avoid revealing private resident details. |
| P13-03 P1 | Transfer checklist | Record ownership transfer request, required evidence, payment/status review and authorized effective date; update property relationship through controlled workflow. Not a title registry. |
| P13-04 P1 | Property passport transfer | Share transferable manuals, asset/warranty and maintenance data with newly entitled owner; retain prior owner private records separately. |
| P13-05 P1 | Developer project discovery | Show consented upcoming project updates, offers, booking CTA and resident-to-buyer referral. Support dismissal/opt-out and keep separate from gate/dues workflow. |
| P13-06 P2 | Service marketplace | Curated optional services (interior, moving, home maintenance) with transparent providers, terms, referral/fee disclosure and user-controlled requests. Validate marketplace model before building. |

**Acceptance:** A resident may decline promotional messages without losing operational features. No visitor logs, maintenance dues or private resident data are used for targeting absent a separately validated purpose and authorization.

### P14 — Portfolio, operational automation and insights

| ID / priority | Feature | What it does |
|---|---|---|
| P14-01 P0 | Manager dashboard | Building-level occupancy, resident requests, upcoming tasks, access incidents (authorized only), collections and facility utilization. Drill into authorized records. |
| P14-02 P0 | Multi-property view | Aggregate selected metrics across authorized projects/towers with date, comparison, ownership scope and data completeness. Never assume developer retains society operations access. |
| P14-03 P1 | Scheduled reports | Generate role-scoped operational/financial summary; controlled recipients, expiry, delivery and secure download. |
| P14-04 P1 | Automation rules | Event-triggered reminders, ticket routing, overdue work, booking expiry, staff access expiry and administrative review with logs, dry-run and rollback/disable. |
| P14-05 P1 | AI resident helper | Answer from approved community FAQ/own records with citations and status freshness; route uncertain, emergency or sensitive request to human path. |
| P14-06 P1 | Portfolio AI | Permission-aware natural-language analytics, trend summaries and identified data gaps; no autonomous payment, punitive access or regulatory decision. |
| P14-07 P0 | Support, export and continuity | Community administrator can view data health, manage authorized exports and request transition; preserve approved operational history, document retention and support audit. |

**Property end-to-end definition of done:** Activate a new society; verify resident/occupancy; publish notice; process a visitor with and without connectivity; raise/resolve a complaint; book an amenity; issue, pay and reconcile maintenance billing; create and verify an asset service task; handle a move-out or transfer and ensure entitlements change. Financial/physical-access exceptions and outages must be tested, not only normal paths.

## 6. Product 4 — Mindlooms ERP

**Product objective:** Establish a controlled enterprise resource, procurement and financial management system for a developer/operator. ERP is a later product, not a prerequisite for deployment of Mindlooms Sales, Develop or Property. Initial enterprise customers can keep their existing ERP and integrate.

**Primary users:** CFO, controller, accountants, procurement, quantity surveyor/billing engineer, treasury, project control, stores, vendor, HR/operations administration, executive and auditor.  
**Outcome measures:** Reconciliation accuracy; budget variance; committed/actual project cost; purchasing cycle time; inventory variance; close readiness; receivables/payables ageing; approval exceptions.

### E01 — Enterprise configuration and financial foundation

| ID / priority | Feature | What it does |
|---|---|---|
| E01-01 P0 | Legal entity and company master | Configure entity, registration references, fiscal year, tax/currency settings, business units and bank/accounting relationships. |
| E01-02 P0 | Chart of accounts | Version approved chart, account classification, opening balance import, cost centers, funds/projects and transaction posting rules. |
| E01-03 P0 | General ledger | Balanced double-entry journals, source-event linkage, base/transaction currency, exact precision, period rules and controlled reversal. Reject unbalanced, duplicate or unapproved entries. |
| E01-04 P0 | Maker-checker workflows | Configure posting/disbursement/adjustment approval thresholds, approval chain, no self-approval, delegated authorization and separation of duties. |
| E01-05 P0 | Opening balances and migration | Validate imported account balances, subledger totals, open invoice references, control accounts and reconciliation; retain signed migration evidence. |
| E01-06 P1 | Multi-entity and currency | Entity-specific books, exchange-rate source/version, approved conversion, intercompany entries and reconciliation. Consolidation only once accounting policy and elimination controls are validated. |
| E01-07 P0 | Period close | Run close checklist, trial balance and reconciliation, restrict last posting date, lock period and require qualified approval for adjustment/reopening. |

**Acceptance:** Every posted transaction balances; duplicate source event does not duplicate journal; unbalanced or locked-period entry fails; reversal preserves original journal and audit trail. Qualified accountant validates scenarios and reports before production use.

### E02 — Project accounting and budgets

| ID / priority | Feature | What it does |
|---|---|---|
| E02-01 P0 | Project and cost code | Link cost center/work package to project, phase, activity, developer entity and approved budget. |
| E02-02 P0 | Budget register | Establish approved baseline by project/category/period; track proposed revisions, authorizer, date and rationale; preserve original version. |
| E02-03 P0 | Commitment control | Check purchase requisition, PO, contract/change order and relevant expense against authorized budget; show committed/actual/available; configurable controlled exception. |
| E02-04 P1 | Project cost reporting | Allocate posted costs from invoices/material issues/approved labor or contractor bills to project/activity; report budget, commitments, actuals, variances, estimates to complete. |
| E02-05 P1 | Revenue and WIP configuration | Track approved recognition, work-in-progress and capitalization rules configured by qualified accounting team. Do not equate booking value, cash receipts and recognized revenue. |
| E02-06 P1 | Cashflow forecast | Combine approved contract milestones, expected buyer collections, obligations, procurement and payable schedule; show assumptions and risk. |

**Acceptance:** A budget report includes committed and posted amounts without double counting; revised budget approvals and change-order history are visible; every reported actual drills to journal/source.

### E03 — Vendor and procurement (procure-to-pay)

| ID / priority | Feature | What it does |
|---|---|---|
| E03-01 P0 | Vendor onboarding | Register organization, service/material category, contract and verification records, approved bank/payment details and permissions. Changes to bank details require independent review. |
| E03-02 P0 | Purchase requisition | Request materials/services with project, specification, required date, quantity, estimated cost and budget code; approve or reject with reason. |
| E03-03 P1 | Request for quotation | Invite authorized suppliers, receive versioned quotations, compare quantity/rate/tax/terms and record evaluation. Restrict bid access; sealed-bid workflow only if validated. |
| E03-04 P0 | Purchase order | Convert approved procurement into versioned order with vendor, quantity, unit/rate, delivery location, terms and approval; send and confirm. |
| E03-05 P0 | Goods/service receipt | Record received quantity, quality acceptance/rejection, shortages, partial receipt and supporting evidence; update inventory or verified service completion. |
| E03-06 P0 | Three-way match | Match PO, goods/service receipt and vendor invoice; flag quantity/rate/tax variance and duplicates; allow authorized tolerance only according to policy. |
| E03-07 P1 | Returns/change orders | Return or reject items, amend approved PO/quantity/rate, update commitment and issue linked adjustment/reconciliation. |
| E03-08 P1 | Vendor portal | Restricted view of invitations, orders, delivery notices, invoice upload, work status and payable status; no access to competing bids. |
| E03-09 P1 | Procurement analytics | Cycle time, spend by vendor/project, approved price comparison, variance and outstanding receipts/invoices. |

**Acceptance:** An unapproved order cannot enter normal payable workflow. A partial receipt supports matching only authorized quantity. Bank detail change cannot redirect an already-approved payment without independent review.

### E04 — Materials, stores and inventory

| ID / priority | Feature | What it does |
|---|---|---|
| E04-01 P0 | Material master | Define SKU, specification, unit of measure, conversion rules, location, reorder settings and cost/valuation configuration. |
| E04-02 P0 | Stock receipt | Post approved receipt and lot/serial where relevant to correct site/store; capture evidence and quality status. |
| E04-03 P0 | Material issue and return | Issue accepted stock to contractor/site/work order against authorization, record quantity and recipient, process returns; avoid unauthorized negative stock. |
| E04-04 P0 | Store transfer | Transfer between locations with dispatch, in-transit and receipt state; resolve discrepancies without duplicating stock. |
| E04-05 P1 | Stock count | Plan physical count, enter observed amounts, compare, approve adjustments and retain evidence; freeze/handle concurrent movements according to policy. |
| E04-06 P1 | Consumption and reorder | Compare actual issue/consumption with approved requirement, raise shortage/reorder and cost-variance review. Distinguish issued versus consumed. |
| E04-07 P1 | Inventory valuation | Apply approved accounting valuation method and currency policy consistently; reconcile quantity and inventory ledger. Specialist validation required. |

**Acceptance:** Receipt, issue, return and transfer preserve quantity conservation; duplicate offline submission cannot add stock twice; adjustment needs authorized approval and reported reason.

### E05 — Contracts, contractor bills and retention

| ID / priority | Feature | What it does |
|---|---|---|
| E05-01 P1 | Contract master | Record signed contract, scope, rates/BOQ, period, payment terms, retention, amendments, security/guarantee references and responsible approver. |
| E05-02 P1 | Work order | Issue approved work package referencing project/contract, quantities, budget, acceptance criteria and delegated reviewer. |
| E05-03 P1 | Work measurement | Record measurable completed quantities, evidence and inspection approval; link Develop progress without treating percent complete as certified billable quantity. |
| E05-04 P1 | Running-account bill | Prepare contractor progress claim against previous certified amount, quantity, approved rate, change order, recovery and tax configuration; route billing engineer review. |
| E05-05 P1 | Retention and advances | Track contract-authorized retention, advance recovery, guarantee expiry and approved release milestone; reconcile to payable and liability records. |
| E05-06 P1 | Change and dispute | Register scope/rate amendment, delay claim, disputed amount, supporting evidence, approval and revised obligation without erasing history. |
| E05-07 P1 | Invoice/posting integration | Transfer certified bill to AP only after approval; link source event and status; route unmatched claim or failed posting for review. |

**Acceptance:** Claim cannot exceed authorized quantity/rate without controlled approved amendment; repeated certified-bill event cannot post twice; retention release requires authorized approval and documented condition review.

### E06 — Accounts payable

| ID / priority | Feature | What it does |
|---|---|---|
| E06-01 P0 | Vendor invoice intake | Capture approved invoice, vendor, source order/receipt, dates, currency, amounts and tax/reference data; detect duplicates and require correction review. |
| E06-02 P0 | Payable recognition | Convert validated approved invoice to balanced journal and vendor subledger balance with due dates. Route mismatch to exception queue. |
| E06-03 P0 | Payment proposal | Build due payment list using approved outstanding amounts, terms, discounts, retention and dispute holds; generate batch draft. |
| E06-04 P0 | Disbursement review | Require segregated approval, verified account and limit checks; send to bank/provider only through approved integration where available. Store reference and status. |
| E06-05 P0 | Credits and reversals | Process debit/credit notes, authorized adjustment, payment reversal or refund; reconcile to invoice and ledger. |
| E06-06 P1 | Invoice extraction assistant | Extract structured fields from permitted documents, show confidence and discrepancies against PO/receipt; human reviews financial data before posting. |
| E06-07 P0 | Payables ageing | Report outstanding by vendor, due date, retention, disputed and unpaid status; drill to transaction and reconcile to control account. |

**Acceptance:** An unapproved payment proposal cannot disburse; failed payment remains unresolved rather than paid; vendor subledger agrees with control account.

### E07 — Accounts receivable and collections

| ID / priority | Feature | What it does |
|---|---|---|
| E07-01 P0 | Customer/contract account | Link approved booking/lease/service contract to customer, entity/project, schedule and authorized billing inputs. |
| E07-02 P0 | Demand/invoice posting | Generate or accept authorized demand/invoice event from Sales/Develop/operator, verify amount/version, post receivable and tax rules where configured. |
| E07-03 P0 | Receipts and allocation | Import verified bank/gateway/manual receipt, allocate to invoices or authorized on-account balance, preserve partial/unmatched payments. |
| E07-04 P0 | Collection management | Age receivables, create tasks/reminders and disputes; use approved data, respect communication permissions and qualified escalation for legal steps. |
| E07-05 P0 | Adjustments and refunds | Control credit note, cancellation, write-off, refund and reversal via approval; update relevant buyer/customer statement through event. |
| E07-06 P1 | Forecast and delinquency | Analyse expected receipts, ageing and variance by project; do not present speculative model as certain or use protected attributes for automated adverse decisions. |

**Acceptance:** One verified receipt may be allocated across multiple invoices without exceeding its available amount; failed allocation leaves reviewable exception; canceled booking and approved refund preserve source record and reconcile.

### E08 — Banking, treasury and cash management

| ID / priority | Feature | What it does |
|---|---|---|
| E08-01 P0 | Bank accounts and imports | Establish approved bank accounts by entity/currency, import bank statements securely or connect authorized bank provider. |
| E08-02 P0 | Bank reconciliation | Match statement entries to ledger/receipts/payments, suggest matches, resolve partial/unmatched/duplicate cases with reviewer and history. |
| E08-03 P1 | Cash position | Report verified balances, pending settlements, future liabilities and expected receipts, with source timestamps. |
| E08-04 P1 | Payment batch control | Prepare/approve batch, validate beneficiaries and limits, track initiated/success/failed/reversed states and provider references; no unauthorized auto-release. |
| E08-05 P1 | Escrow/restricted funds tracking | Maintain configurable designated account restrictions and transfers/evidence according to reviewed local obligations; require qualified accounting/legal validation. |
| E08-06 P1 | Treasury forecast | Compare cash forecasts, scenarios and funding needs by project/entity; present assumptions and no investment recommendation. |

**Acceptance:** Reconciliation never treats a payment request as confirmed bank debit; duplicate statement lines are flagged; batch retry cannot pay twice.

### E09 — Fixed assets and capital expenditure

| ID / priority | Feature | What it does |
|---|---|---|
| E09-01 P1 | Fixed asset master | Register capital asset, entity/location/project, cost, acquisition date, source invoice, category and operational asset reference. |
| E09-02 P1 | Capitalization and WIP | Route capital expense/construction completion to approved capitalization workflow, validate amounts and timing under accountant policy. |
| E09-03 P1 | Depreciation | Calculate schedule with configured approved method, useful life, start date, residual value and period; accountant verifies. |
| E09-04 P1 | Asset transfer/disposal | Approve location/entity transfer, impairment/disposal consideration and journal reference; retain operational/financial history. |
| E09-05 P1 | Asset reconciliation | Link Property asset service history to accounting asset only where authorized; reconcile costs and ownership without duplicating ownership. |

**Acceptance:** Capitalized cost reconciles to approved source, depreciation uses versioned policy, and disposed asset no longer generates ordinary depreciation after approved effective event.

### E10 — People, resource and administrative operations

| ID / priority | Feature | What it does |
|---|---|---|
| E10-01 P1 | Organization/team master | Maintain departments, project assignments, roles, approval hierarchy and cost center; synchronize identity from approved HR system. |
| E10-02 P1 | Workforce allocation | Assign personnel or contractor teams to projects/tasks, shift and work period; track approved timesheet/resource summary. |
| E10-03 P1/EXT | Payroll and attendance integration | Export validated attendance, timesheet and cost center summaries; receive approved payroll posting reference from HRMS/payroll system. Do not create full payroll product by default. |
| E10-04 P1 | Employee expense | Submit expense evidence, cost center and category, approve according to policy, reimburse through AP/banking workflow. |
| E10-05 P1 | Administrative approvals | Configurable internal requests, delegation, escalation and audit; use shared engine. |

**Acceptance:** Departed employees have application access revoked on approved offboarding; payroll-affecting data remains restricted; reimbursement requires evidence and approval.

### E11 — Regional tax, compliance and reporting

| ID / priority | Feature | What it does |
|---|---|---|
| E11-01 P0 | Financial report foundation | Trial balance, GL drilldown, profit/loss, balance sheet, cashflow, AR/AP ageing and project profitability according to validated accounting policy. |
| E11-02 P0 | Tax data configuration | Version tax categories, registrations, effective dates, invoice fields and exemptions as reviewed by qualified local advisors. Do not hard-code one jurisdiction across tenants. |
| E11-03 P1/EXT | India tax integrations | Scope qualified requirements for GST, TDS/TCS, e-invoicing, reconciliation and statutory exports based on customer applicability; integrate authorized providers after verification of current rules. |
| E11-04 P2/EXT | International localization | Country-specific currency, chart/accounting, invoicing, withholding, reporting, data residency and approved regulatory adapters; validate each jurisdiction separately. |
| E11-05 P1 | Audit evidence | Provide controlled ledger/source drilldown, approval history, period close checklist, exception review and secure exports to authorized auditor. |
| E11-06 P1 | Compliance calendar | Store reviewed filing/review deadlines, responsible owner, status and evidence; no guarantee of compliance merely from completion flags. |

**Acceptance:** Report totals reconcile to ledger and source, and every regional filing output is validated by an appropriate specialist against the customer's actual obligations before use.

### E12 — Executive intelligence and asset/investment oversight

| ID / priority | Feature | What it does |
|---|---|---|
| E12-01 P0 | Executive dashboard | Entity/project budgets, actual costs, upcoming obligations, collections, current cash and exception status from authoritative sources. |
| E12-02 P1 | Scenario and forecast | Compare documented assumptions for project costs, collections, occupancy and cash needs; version models and show forecast variance. |
| E12-03 P1 | AI enterprise assistant | Answer permitted questions with sources/period; summarize variances, propose investigation or draft follow-up. Financial posting, payments and legal decisions require authorized review. |
| E12-04 P2 | Asset portfolio reporting | Aggregate asset register, occupancy, income/cost, maintenance and approved valuation references; distinguish recorded valuation from live market value. |
| E12-05 P2 | Investment reporting | Record approved investment commitments, distributions, portfolio position, investor-specific reports and authorized cash records where customer demand exists. Not automated investment advice or trading. |
| E12-06 P1 | Business intelligence integration | Export governed dataset/API to enterprise warehouse or BI with documented metric definitions and incremental sync. |

**ERP end-to-end definition of done:** Approved project budget → requisition → approved PO → receipt → verified invoice → balanced payable journal → approved payment reference → bank reconciliation. Additionally test buyer invoice/receipt/refund, inventory transfer and period close. Full ERP must not be advertised before financial integrity, specialist validation and customer UAT pass.

## 7. Cross-product workflows

These flows define the important integration contracts. They must be tested end to end rather than merely verifying isolated screens.

### 7.1 One property and customer lifecycle

~~~mermaid
flowchart TD
    A[Project and unit master] --> B[Sales showroom and CRM]
    B --> C[Approved quote and reservation]
    C --> D[Verified booking]
    D --> E[Develop buyer onboarding]
    D --> F[ERP or external accounting]
    E --> G[Milestones and payment visibility]
    G --> H[Inspection and possession]
    H --> I[Property resident onboarding]
    H --> J[Develop warranty]
    I --> K[Community operations and facilities]
    K --> J
    I --> L[Authorized rental, resale or referral]
    L --> B
~~~

1. The project/unit master is created once, with an external mapping if needed.
2. Sales owns enquiry, reservation and approved booking state.
3. Verified booking creates/updates one dated buyer relationship; Develop opens its permitted onboarding records.
4. Approved payment/demand events are recorded in ERP/external ledger and sent to the buyer display.
5. Construction updates are published with approved status, not raw unreviewed site records.
6. Possession creates handover event and activates only the appropriate Property relationship with review.
7. Developer warranty continues in Develop; Property residents can initiate a request routed to the responsible warranty team.
8. If ownership changes, the authorized new relationship begins and only transferable operational/property records move.
9. A new project enquiry or referral is passed to Sales only with the necessary authorized data and consent.

### 7.2 Redevelopment workflow

| Stage | Record/trigger | Responsible party | Result |
|---|---|---|---|
| Society intake | Existing member and unit import | Redevelopment team | Validated baseline and exception list |
| Agreement | Documented approval/review and entitlement | Authorized developer/member/legal team | Signed source reference and versioned commitments |
| Rehabilitation | Recurring obligation due | Developer finance | Approved payment request and status |
| Statement | Verified receipt/bank reconciliation | Finance/redevelopment staff | Member-visible status and evidence |
| Construction | Approved milestone/progress | Project team | Published update; dependent review |
| Allocation | Verified old-to-new unit mapping | Authorized redevelopment team | Assigned rehabilitation unit |
| Possession | Readiness review and handover | Handover team | Possession event, open defects and documents |
| Community | Accepted transition package | Association/operator | Resident relationship, operational records and retained warranty obligations |

### 7.3 Society-to-independent-management transition

This is a high-priority product decision, not just an export button:

- Define operating authority, roles, data controller/processor responsibilities, contracted entitlements and effective transfer date.
- Inventory records by category: property/master, society operations, finance, visitor/security, developer commercial, warranty, personal documents, marketing consent.
- Transfer only records and rights permitted for the new operating entity, with signed/accepted checklist and validated reference mappings.
- Revoke outdated developer/committee roles. Preserve required audit and developer warranty obligations in their own scopes.
- Revalidate app branding/publisher, notification sender, accounting settlement account and hardware administrator.
- Provide resident continuity and authorized portability; channel choice must not eliminate essential service access.
- Keep reconciled export/transfer evidence, exceptions and agreed retention/archival responsibilities.

### 7.4 Warranty versus community maintenance

- Resident reports issue in Property; categorization proposes ordinary community maintenance, personal-unit private maintenance, developer warranty or urgent safety response.
- Human or approved policy confirms responsible queue. Route minimum evidence to Develop if warranty-related.
- Develop records eligibility and warranty work order; Property displays the authorized status with a linked case reference.
- Do not bill society maintenance for a developer warranty repair automatically.
- If route changes, retain history and reason; neither product duplicates active tasks or silently loses accountability.

### 7.5 Financial event flow

- Source product proposes event with unique ID, entity, references, approved amount/currency, approval evidence and occurred/effective time.
- Financial source validates entitlement, posting policy and uniqueness, records balanced journal or sends to external ledger.
- Financial source emits status/reconciliation/adjustment event back to operational view.
- A failed posting remains an exception with retry/review. Operational completion does not imply journal posting or bank settlement.
- Refund/cancellation/reversal must reference original event and authorizer; no deletion of issued invoice or posted journal.

## 8. Core domain data model

This is a conceptual entity inventory for design and backlog decomposition, not final physical SQL. Final fields, unique constraints, data retention, indexing and migrations need domain review.

| Domain | Key entities and relationships | Important invariants |
|---|---|---|
| Identity | Organization, LegalEntity, User, Person, Company, Household, Role, Permission, Membership, Delegation, Consent, Session | Scope authorization on every request; dated memberships; no global permission inheritance across customers |
| Property | Project, Phase, Site, Building, Floor, Unit, Location, ParkingSlot, Amenity, Gate, PropertyRelationship | Stable IDs, explicit hierarchy, effective-date ownership/occupancy, controlled overlap rules |
| Sales | Lead, Contact, Opportunity, Campaign, Attribution, SiteVisit, PriceList, Quote, Reservation, Booking, ChannelPartner, PartnerClaim, CommissionRule, CommissionEntitlement | One exclusive active reservation/booking per unit per applicable sales context; approved quote revision; attribution traceable |
| Development | LandRecord, FeasibilityRevision, DevelopmentApproval, ProjectMilestone, WorkPackage, DrawingRevision, SiteReport, RedevelopmentMember, Entitlement, AgreementReference, ObligationSchedule, ObligationInstance | Version material terms; separate draft vs approved milestones; unique obligation occurrence; verify member entitlement |
| Homebuyer | BuyerRelationship, BuyerChecklist, DocumentRequest, PaymentPlan, DemandReference, PurchaseStatement, HandoverAppointment, PossessionRecord | Booking source unique; buyer scope and multiple applicants; financial status sourced from ledger; one valid possession event |
| Quality/care | InspectionTemplate, Inspection, InspectionItem, Defect, WarrantyPolicy, WarrantyCoverage, PropertyPassport, ServiceTicket, WorkOrder, Verification | Defect closure requires configured verification; linked responsibility; property records distinct from prior owner personal records |
| Property operation | Community, ResidentInvitation, Notice, CommunityForm, Meeting, Poll, VoteEligibility, AmenityBooking, MoveRequest, ViolationCase | Scope by community; booking capacity; access/eligibility dates; authorized decisions |
| Access | VisitorPass, Visit, GateEvent, AccessCredential, Device, DeviceAssignment, GuardShift, Parcel, SecurityIncident | Expiry/revocation; idempotent event IDs; offline conflict handling; least data retention |
| Facilities | Asset, AssetTag, ServiceSchedule, AMCContract, TechnicianAssignment, WorkOrder, Inspection, StockItem | Unique asset tag; one schedule occurrence, history; approved maintenance responsibility |
| Rental | Listing, Lease, LeaseTermRevision, TenantRelationship, RentalCharge, Deposit, Renewal, ExitInspection | No conflicting exclusive lease; effective dates; authorized financial adjustment |
| Finance | Account, FiscalPeriod, Journal, JournalLine, Invoice, InvoiceLine, Receipt, Allocation, Refund, CreditNote, BankTransaction, Reconciliation, PaymentProposal | Debits = credits; exact amounts; immutable posted entries; source-event uniqueness; allocation limits; period lock |
| Procurement | Vendor, Requisition, RFQ, Quotation, PurchaseOrder, ReceiptOfGoods, VendorInvoice, MatchResult, Material, StockMovement, WorkContract, CertifiedBill | Segregation of duties, quantity conservation, approved rates and tolerances, auditable amendments |
| Shared | Document, DocumentVersion, WorkflowDefinition, WorkflowInstance, Approval, Activity, Notification, IntegrationMapping, EventOutbox, AuditEvent, AutomationRule | Immutable approved evidence/versioning, authorization, deduplication, reliable events, traceability |

### 8.1 State machines (illustrative minimum)

| Entity | Successful states | Exception/terminal states | Required guard rules |
|---|---|---|---|
| Lead | New → Assigned → Contacted → Qualified → Visit → Negotiating → Booked/Won | Lost, duplicate-review, opted-out | No hidden reassignment; documented close reason; opt-out affects marketing not required records |
| Unit reservation | Available → Held → Reserved → Booked | Expired, canceled, withdrawn | Atomic conditional transition, expiry, active booking exclusivity |
| Redevelopment obligation | Scheduled → Due → Payment requested → Approved → Settled | Overdue, partial, disputed, adjusted, canceled-by-amendment | Ledger reconciliation; unique schedule occurrence; source agreement and effective date |
| Inspection/defect | Reported → Triaged → Assigned → In progress → Ready for review → Verified closed | Blocked, rejected, reopened | Critical escalation; verification; no silent delete |
| Possession | Pending → Readiness review → Scheduled → Inspected → Approved → Recorded | Rescheduled, exception review, canceled | Authorized decision and evidence; idempotent activation |
| Complaint/work order | Open → Assigned → Accepted → In progress → Resolved → Closed | Waiting, blocked, rejected, reopened | SLA pause reason; resolution evidence; approved reassignment |
| Visitor credential | Issued → Active → Used/checked in → Checked out | Expired, canceled, revoked, exception | Valid scope/time, replay checks, offline/manual policy |
| Booking of amenity | Requested → Held → Confirmed → Used/completed | Expired, canceled, failed payment, waitlisted | Capacity and eligibility; payment/status verification |
| Invoice | Draft → Approved → Issued → Part-paid/Paid | Overdue, disputed, credited, reversed | Ledger authority; issuance uniqueness; traceable corrections |
| Payment | Initiated → Provider pending → Verified → Allocated/Reconciled | Failed, expired, disputed, refunded, reversed | Signed source, idempotency, currency/amount validation; don't infer settlement |
| PO | Draft → Submitted → Approved → Issued → Part-received/Received → Closed | Rejected, amended, canceled, returned | Budget/approval, ordered quantity, receipt and invoice matching |
| Journal | Draft → Validated → Approved → Posted | Rejected, reversal-posted | Balance, period open, segregation, unique source event; immutable once posted |

Do not implement all states as one global enum. Each domain defines its own transitions, permissions, versioning and audit semantics. Notifications and dashboards derive from authoritative state, not separate manually maintained flags.

## 9. Recommended engineering architecture

### 9.1 Stack and deployment approach

Proposed baseline consistent with Mindlooms' prior engineering direction:

- Spring Boot backend, with explicit domain modules and transaction boundaries.
- Next.js administrative, public showroom and customer web interfaces.
- React Native mobile experiences for buyer/resident and operational roles, sharing design system and client SDK where feasible.
- PostgreSQL as primary transactional database (proposed), managed object storage for documents/media, background job/queue infrastructure for reliable asynchronous processing.
- Begin as a modular monolith with clear module ownership, APIs and outbox events. Do not start with dozens of microservices; extract services only for justified scaling, isolation or operational needs.
- Use approved provider adapters for payments, communications, identity, e-signing, ERP, hardware and media. No static secrets in app/client bundles.
- Establish separate development, staging and production environments; versioned schema migration; automated build/deploy; feature flags; tested backup/restore and incident runbooks.

The exact hosting vendor, database tenancy topology, device vendors, app distribution model, framework/library versions and regional data hosting remain architecture decisions. Current official product documentation and licensing must be checked before selection.

### 9.2 Domain boundaries

~~~text
mindlooms-real-estate/
  platform/
    identity-access/
    tenant-config/
    property-master/
    documents/
    workflow/
    communications/
    payments/
    integrations/
    audit/
    reporting/
  sales/
    showroom/
    crm/
    inventory-reservation/
    channel-partners/
    commercial-workflows/
  develop/
    redevelopment/
    project-progress/
    buyer/
    obligations/
    inspections/
    handover-warranty/
  property/
    community/
    resident-lifecycle/
    access/
    service-desk/
    bookings/
    society-finance/
    facilities/
    leasing/
  erp/
    general-ledger/
    project-accounting/
    procurement/
    inventory/
    accounts-payable/
    accounts-receivable/
    treasury/
    financial-reporting/
  apps/
    admin-web/
    showroom-web/
    buyer-resident-mobile/
    operations-mobile/
    partner-portal/
  packages/
    design-system/
    api-contracts/
    test-fixtures/
~~~

This is a conceptual layout; engineers may implement it as separate application/workspace repositories or one monorepo as long as ownership and interfaces are maintained. No domain may directly mutate another domain's private tables without its contract.

### 9.3 API design requirements

- Version and document API contracts (e.g., OpenAPI). Keep DTO, validation, authorization, error and pagination conventions consistent.
- Derive effective tenant and scope from verified identity and membership. Reject cross-tenant ID requests without revealing existence.
- Use stable IDs; cursor pagination and permission-filtered queries; indexed frequent lookups; bounded exports and background report generation.
- Support idempotency keys for bookings, payments, invoice runs, event ingestion, imports and work order creation.
- Require concurrency guard/version on high-risk state transitions; use database transactions and constraints for reservation, billing and ledger invariants.
- Standardized error responses: validation error, authorization failure, conflict, expired, provider unavailable, rate-limited, retryable and manual-review required. Show actionable UI messaging.
- Verify inbound webhook signature/source/time window, persist event IDs, accept retry safely and process via transactional outbox or equivalent durable mechanism.
- Explicit external sync state; failed connector must be visible and recoverable; no silent data loss.

#### Illustrative endpoint inventory (design proposal)

| Product/domain | Example | Privilege/invariant |
|---|---|---|
| Foundation | POST /v1/organizations/{id}/projects | Scoped administrator; validated property hierarchy |
| Foundation | POST /v1/invitations; POST /v1/relationship-transitions | Authorized relation scope; expiry; audit |
| Sales | POST /v1/leads; GET /v1/opportunities | Form throttling/consent or authorized sales scope |
| Sales | POST /v1/units/{id}/reservations | Atomic exclusive hold and actor authorization |
| Sales | POST /v1/reservations/{id}/confirm-booking | Approved quote and valid reservation; idempotent |
| Develop | POST /v1/redevelopment/members/{id}/obligations | Authorized agreement source and schedule version |
| Develop | POST /v1/projects/{id}/milestones/{mid}/approve | Reviewer privilege; preserve evidence |
| Develop | POST /v1/inspections; POST /v1/defects/{id}/verify | Assigned inspection/verification role |
| Develop | POST /v1/units/{id}/possession | Authorized readiness decision and unique event |
| Property | POST /v1/visitor-passes; POST /v1/gates/{id}/events | Resident/gate scope, expiry, signed device event, dedupe |
| Property | POST /v1/tickets; POST /v1/tickets/{id}/transitions | Role and state-specific guard |
| Property | POST /v1/amenities/{id}/bookings | Capacity, eligibility, hold/expiry transaction |
| Property | POST /v1/communities/{id}/invoice-runs | Authorized dry run/approval/idempotent period run |
| Property | POST /v1/assets/{id}/work-orders | Scope and recurring occurrence uniqueness |
| ERP | POST /v1/purchase-requisitions; POST /v1/purchase-orders/{id}/approve | Approved budget and delegated thresholds |
| ERP | POST /v1/journals/{id}/post | Balanced immutable entry; approval; open period |
| ERP | POST /v1/payment-proposals/{id}/approve | Segregation of duties and verified payout reference |
| Shared | POST /v1/webhooks/{provider}; GET /v1/integration-jobs/{id} | Signature, idempotency, retry and scoped status |

Endpoint names are not frozen; publish actual OpenAPI only after domain contracts are signed off.

### 9.4 Event contracts

| Event | Producer → Consumers | Essential fields and safeguards |
|---|---|---|
| property.unit.created / updated | Foundation → authorized products | Unit ID, project, revision, effective time; no unrelated personal fields |
| sales.booking.confirmed | Sales/external CRM → Develop, ERP | Booking, unit, buyer reference, agreed commercial revision, approved plan/reference; idempotent |
| develop.milestone.approved | Develop → buyer portal, financial source as applicable | Milestone ID/revision, certification reference, effective date; approval-specific trigger |
| develop.obligation.due | Develop → ERP/external finance | Agreement/obligation ID, amount/currency, due date, authority reference |
| finance.payment.verified / reconciled | ERP/external source → Sales, Develop, Property as relevant | Payment/receipt ID, amount/currency, allocation, state and time; never duplicate or infer |
| develop.possession.recorded | Develop → Property, warranty | Possession/unit/relationship refs, date, open-defect references, permitted transition scope |
| property.relationship.changed | Foundation/Property → access/notifications | Relationship ID, old/new scope, effective time; revoke stale permissions |
| property.ticket.routed | Property → Develop/facilities | Case ID, approved scope, needed location/evidence, reason; use one linked authoritative issue |
| property.amenity.booking.confirmed | Property → payment/notification | Booking ID, slot, price status; preserve capacity |
| procurement.receipt.approved | ERP → inventory/project accounting | Receipt/order lines, quantity, acceptance, version and source |
| finance.journal.posted / reversed | ERP → authorized reporting | Journal ID, legal entity/project, source refs, period; minimal data and reconciliation |

Common event envelope: eventId, schemaVersion, eventType, tenantId, entityId, occurredAt, effectiveAt where relevant, correlationId, actor/source reference, minimal payload and permission-aware consumer. Consumers must tolerate duplicates, out-of-order delivery and reprocessing. Sensitive documents are references requiring separate authorization, not attached to every event.

## 10. Security, privacy, availability and quality requirements

### 10.1 Security and data governance

| Requirement | Development expectation |
|---|---|
| Tenant isolation | Every sensitive query and mutation scoped; verify with automated negative tests for cross-tenant, cross-project, cross-unit and role privilege escalation. Consider DB-level isolation defense in depth; topology selected after threat modelling. |
| Data minimization | Collect only data needed for explicit purpose; define retention by category (especially visitors, IDs, financial documents and logs), review with customer/local advisors. |
| Consent and access | Separate operational communications from optional marketing. Provide opt-out, authorized access/export and lawful correction/deletion channels; preserve records where retention required. |
| Access audits | Log privileged actions, data exports, role changes, support access, payment approvals and gate overrides; redact secrets and unnecessary personal data. |
| Authentication | Secure session/token lifecycle, credential protection, MFA for privileged users, CSRF where applicable, rate limits and secure account recovery. |
| Data transfer | Encryption in transit and at rest, managed keys/secrets, targeted encryption for sensitive fields, restore and key access roles. |
| File uploads | Size/type limits, malware scan, safe preview, object key policy, expiring authorized URLs, no executable untrusted content. |
| Dependency security | Automated vulnerability and dependency/license checks, secret scanning, code review, secure build and update practice. |
| Payments | Use approved provider flows; do not store card credentials or sensitive payment data unnecessarily. Validated callback and reconciliation; finance sign-off. |
| Mobile/offline | Encrypted minimal cache, device/session revocation, time-limited offline credentials, secure queue and supportable clock/reconnect policy; do not promise impossible offline revocation. |
| AI | Minimize provider data, account for data residency and consent/contracts, permission-filter retrieval, validate generated output, safe prompt handling, approved tool actions, cost ceilings and traceability. |
| Incident management | Monitoring/alerts, access revocation, containment and customer communication plan, evidence preservation and post-incident review. |

This is the baseline, not a certification or guarantee. India DPDP and other jurisdiction-specific obligations, accounting/statutory compliance, access-controller safety and applicable data residency require current specialist assessment before claims are made.

### 10.2 Initial proposed engineering targets

These are targets for customer-validated workloads, not measured performance or contractual SLAs.

| Area | Proposed initial target / verification |
|---|---|
| API UX | Typical interactive indexed requests p95 ≤ 500 ms under agreed pilot load; heavy exports, media and AI asynchronously; measure through load test. |
| Resident/gate UX | Common cached/online gate action should feel near-instant; validate target (e.g. p95 ≤ 1 s for local authorization lookup) per supported hardware/network environment. Safe manual fallback always. |
| Availability | Establish pilot SLO of 99.9% for core online services only after monitoring/operations prove feasible; hardware/vendor and offline behavior defined separately. |
| Data integrity | No known duplicate invoices, exclusive bookings or posted journals due to retries; automated invariant checks and reconciliation queues. |
| Backup and recovery | Proposed pilot RPO ≤ 1 hour and RTO ≤ 4 hours for core database; confirm costs and test restore. Review stricter finance/access requirements with customers; fail-safe physical procedure independent of restore time. |
| Scale envelope | Load-test representative pilots for small society, multi-tower township and multi-project developer; set concurrent users, gate throughput, invoices/month, files/GB and integrations per contract before claiming capacity. |
| Accessibility | Keyboard and screen-reader support for web core journeys, contrast and touch targets, alternate non-3D and non-smartphone access; test actual devices and user journeys. |
| Internationalization | Store dates/time zones/currency explicit; localize labels/messages, right-to-left when required; regional rules supplied by reviewed configuration. |
| Observability | Structured request/event IDs, metrics, trace and alerts for error, latency, queue lag, sync failures, ledger mismatch, hardware health and notification failures; prohibit secrets in logs. |
| Deployment | Backward-compatible migrations, rollback plan and canary/feature flags for risky workflows; qualified human approval for high-impact changes. |

## 11. Development sequence and release plan

Choose based on the first signed design partner; do not build four parallel production systems upfront.

| Work package | Deliverable | Dependencies | Release gate |
|---|---|---|---|
| A — Customer validation | Signed-off operational walkthroughs, module scope, role map, sample data, source-of-truth map and failure scenarios | Pilot prospect and domain experts | Confirm buyer and budget, real workflows and contractual pilot boundary |
| B — Foundation | Organization, identity, scopes, property hierarchy, audit, documents, notifications, integration/job baseline, responsive design system | A | Isolation and permission tests, restore drill, basic admin onboarding |
| C — Property pilot | P01/P02/P04/P07/P08/P09/P11 minimum workflows with guard-assisted fallback and external accounting | B; payment provider; society operations owner | One complete operational walkthrough; reconciliation, resident consent, gate fallback and real user UAT |
| D — Sales showroom | S01/S02/S03 basic enquiry attribution/S04 visits, with developer-approved media and CRM integration | B; 3D/design assets and sales owner | A verified enquiry and appointment reach sales system; performance/mobile checks |
| E — Property depth | P03/P05/P06/P10/P13/P14, lease module when demanded, finance and hardware expansion separately | C; accountant; hardware partner; verified support workflows | Financial UAT and hardware/site certification where applicable; governance/transition tested |
| F — Develop homebuyer | D04–D11 prioritized onboarding, progress, payment visibility, inspection, possession and warranty integration | B; external CRM/ERP; pilot developer and approved templates | Buyer-to-resident journey tested on real sample units |
| G — Develop redevelopment | D02/D03 along with relevant D01/D04/D09 modules and land/approval records when validated | B; redevelopment design partner; finance/legal reviewer | Onboard member, generate obligation, reconcile partial payment, manage entitlement revision |
| H — Sales depth | Reservations, quote, booking, channel portal, commission, marketing automation and referrals | D; inventory/finance authority established | Race/duplicate testing and conversion handoff UAT |
| I — ERP controlled pilot | Enterprise ledger, P2P, project accounting, AP/AR, bank reconciliation from E01–E08 subset | Qualified accountants + funded enterprise partner; migration plan | Parallel close, double-entry and reconciliation tests, financial sign-off |
| J — Expansion | Advanced ERP, internationalization, BIM, investment reporting, IoT and validated AI automation | Stable relevant products; documented customer case and adapter review | Module-specific specialist verification and measured value |

### 11.1 Small customer vs large enterprise

Both run the same products and domain rules. Different configurations control enabled modules, project count, entities, roles, workflow steps, retention, branding, integrations, report scope and agreed SLAs. Enterprise changes are configuration or reusable extensions, not isolated forks for every developer.

For phase C, initial Property finance can support issued bills, receipts and external accounting synchronization without a full in-house GL. For phase D, a developer can use Showcase without replacing their CRM. For phase F/G, existing ERP controls financial posting. These boundaries reduce risk while allowing real sales.

### 11.2 Minimum product release checklists

**Mindlooms Sales:** Approved project/units, public showcase, enquiry capture, salesperson queue, visit calendar, safe inventory display, attribution and CRM/export. A quote/reservation feature needs the exclusive-inventory tests before enabling.  
**Mindlooms Develop:** Approved buyer intake, documents, milestone communication, case support, inspection, possession and warranty; redevelopment release adds dated entitlement/obligation records and reconciled payment status.  
**Mindlooms Property:** Community/member role lifecycle, notices, assisted visitor access, complaints, amenity availability, issued dues, payment/receipt/reconciliation, asset servicing, scoped dashboard and export. Advanced hardware, full accounting, statutory voting and leasing can be disabled until verified.  
**Mindlooms ERP:** GL, controlled procurement, AP/AR, project budget, bank reconciliation, reports and period lock validated on sample transactions plus accountant/customer sign-off. Do not call a provisional invoice tracker a complete ERP.

## 12. Backlog and acceptance process

Convert every feature ID in sections 2–6 to one or more engineering epics/stories. Do not simply hand the entire file to a coding agent and ask it to generate all four products.

### 12.1 Standard engineering story template

~~~text
Story ID: P04-01.A
Product / module: Mindlooms Property / Visitor management
User: Authorized resident of Unit U
Goal: Pre-authorize a guest for a specific visit window
Business inputs: authorized relationship, allowed gate, visit start/end, minimum required guest data
Rules: scope check, valid window, permitted pass count; no access to unrelated households
Workflow: create pass → active during window → scan or verified assisted check-in → close / expire / revoke
UI: form, confirmation, shareable pass, pending/expired/used and revoke states
API: create pass; list own active passes; revoke pass; validate through gate workflow
Data: pass ID, unit reference, issuer, gate scope, start/end, status, audit
Events: pass.created / revoked; gate.event.recorded
Error states: unauthorized unit, expiry, provider failure, offline gate, duplicate scan
Acceptance tests: owned-unit success; unrelated unit denied; expired rejected; duplicate scan safe; manual fallback
Security/privacy: minimal guest data, server-side scope, short retention, access logging
Dependencies: identity, occupancy, notifications, gate policy
Definition of done: implementation, migration, UI, unit/integration/E2E tests, monitoring and signed UAT
~~~

### 12.2 Story slicing example — Society invoice run

| Story | Input | Expected output | Critical negative test |
|---|---|---|---|
| P09-01.A charge rules | Approved rate, charge type, effective period | Versioned charge rule | Unauthorized rate update rejected |
| P09-02.A preview | Community, units, period and rules | Draft totals and missing-data exceptions | Missing area for area-based rule flagged |
| P09-02.B issue | Approved preview, authorized actor | Unique issued invoices | Concurrent re-run produces no duplicates |
| P09-04.A payment | Issued invoice, verified gateway event | One verified payment reference | Wrong amount or replay does not settle invoice |
| P09-05.A reconcile | Bank/settlement line, receipt | Match or exception queue | Duplicate line cannot double-allocate |
| P09-03.A statement | Authorized resident/unit | Outstanding, paid and receipt history | Another unit's private statement denied |
| P09-07.A correction | Approved reversal/credit reason | Linked adjustment and correct total | Posted invoice not deleted or overwritten |

### 12.3 Test matrix

| Test group | Mandatory cases |
|---|---|
| Tenant and relationship isolation | Unauthorized tenant ID, different project/building/unit, former employee, expired tenant, buyer before possession, former owner, vendor outside assigned work |
| Inventory and concurrency | Simultaneous reservation, expired hold, double booking, duplicate external booking, closed amenity, capacity race |
| Money | Partial payment, rounding, discounts, refund/reversal, duplicated callback, wrong currency, unmatched bank line, deleted/old approval, locked period, balanced journal, control-account reconciliation |
| Redevelopment | Joint owners, revised area, agreement effective-date amendment, missed/partial rent, disputed entitlement, double schedule generation |
| Documents | Expired download, unrelated user, malware/unsupported file, signed vs draft, revoked access, missing mandatory evidence |
| Access and devices | QR replay, expiry/revocation, offline clock, network/power outage, manual guard fallback, device reconnect, unauthorized controller action, emergency egress |
| Handover and warranty | Critical snag, failed reinspection, repeat event, buyer-to-resident handoff, open developer warranty after society transfer, authorized ownership transfer |
| Facility/ERP | Duplicate preventive task, failed inspection, partial goods receipt, three-way mismatch, stock transfer at two sites, approved retention release/reversal |
| Marketing and AI | Consent withdrawal, stale campaign, ambiguous AI answer, unauthorized retrieved document, prompt injection, hallucinated amount, high-impact action requiring human approval |
| Reliability and recovery | Queue retry, out-of-order webhook, provider downtime, restore drill, migration/rollback, high-volume export, peak gate/invoice run |
| UX/accessibility | Mobile low bandwidth, 3D fallback, keyboard, screen reader, local language layouts, user with no smartphone assisted process |

### 12.4 Definition of done for every feature

1. Confirm actual customer workflow, role and business rules with named stakeholder.
2. Write UI and API/data contract, including empty, loading, error, offline where relevant, and permission states.
3. Implement domain validation, server authorization, audit, migration and integration behavior.
4. Add unit tests, database/invariant tests and appropriate integration/E2E coverage. Test failures and retries.
5. Add monitoring, metrics, failure/review queue and support runbook.
6. Complete privacy/security review; financial, hardware and legal specialists review applicable workflows.
7. Conduct customer acceptance tests with representative records; obtain sign-off or document exclusions.
8. Release behind appropriate flag and measure actual usage/value; update specification and backlog.

## 13. Commercial positioning and scope validation

Sell the four products, not every individual module. Demonstrate only workflows that are supported by the customer deployment and make the integration boundaries explicit.

| Product | Demonstration that proves value |
|---|---|
| Sales | A prospect explores a project, submits a lead, receives follow-up, books site visit and enters a traceable pipeline |
| Develop | A buyer/member sees verified progress/obligations, reports or inspects a defect, completes an authorized possession process and receives ongoing warranty support |
| Property | A society manages resident requests, verified access, billing and maintenance through one branded experience; manager sees actionable operational dashboard |
| ERP | An approved transaction is traceable from source document through budget/procurement, balanced ledger, payment approval and reconciliation |

The original commercial hypothesis of a developer implementation fee plus a fixed annual fee for the entire building can be tested for Property. Price other products separately only where their independent customer value justifies it. Do not claim a particular builder margin, revenue or price premium without validated customer evidence. Hardware, custom branding/app distribution, migration and specialist integrations have actual costs that must be assessed.

## 14. Competitive traceability and validation gaps

This specification consolidates the user-provided competitive research, not vendor-owned assets or interface designs. Reference: **Pasted text(8).txt**, feature breakdown of 35 supplied pages for ANACITY, Yuniyo, Proptera, Reterra, NoviHome, Farvision, ADDA USA and ADDA India; earlier Yardi portfolio research provided additional strategic context. Vendor statements may be marketing claims; none is treated as proof of implementation details or quality.

| Research theme | Where addressed in Mindlooms | What to validate with pilots |
|---|---|---|
| Developer-branded buyer-to-resident experience (Yuniyo, ANACITY) | FND, Develop D06/D09, Property P01/P02 | Branding/app distribution, developer-to-society transfer, actual adoption and rollout cost |
| CRM, inventory, broker and off-plan sales (Proptera, Reterra, Farvision) | Sales S02–S06 | Source system, double booking rules, commission disputes, lead attribution |
| Immersive digital project experiences (Proptera, Reterra; earlier Yardi context) | Sales S01 | Media production cost, accuracy, lead conversion, low-bandwidth UX |
| Buyer milestones and warranty (NoviHome, Yuniyo, Farvision) | Develop D04/D06–D10 | Staff effort, existing ERP sync, inspection standards, warranty ownership |
| Redevelopment/SRA-type records (Farvision) | Develop D01–D03/D09 | Actual agreement exceptions, member authority, rent/obligation reconciliation and qualified local review |
| Society, gate, approvals, accounting (ADDA, ANACITY, Yuniyo) | Property P01–P10 | Committee decision process, billing formulas, device interoperability, adoption and accounting sign-off |
| Facilities/leased property (ANACITY, Farvision, ADDA) | Property P11–P12 | On-ground technician workflow, asset inventory quality, lease charging and operator demand |
| Resident loyalty/referrals and developer growth (Farvision and other research) | Sales S03, Property P13 | Opt-in interest, marketing consent, attribution/commercial viability |
| Financial, engineering, procurement ERP (Farvision; earlier Yardi context) | ERP E01–E12; Develop D04/D05 | Chart/ledger rules, integrations, approval matrix, statutory outputs and parallel close validation |
| AI and portfolio reporting (Reterra, NoviHome, Farvision, ADDA) | Shared engines, product dashboards and P14/E12 | Accuracy, human escalation, permissions, cost, source quality and actual automation impact |

The research does not establish that any proposed feature is novel. The differentiation hypothesis is continuity of the property/customer record, coherent workflows, integration-first adoption, configured white-label delivery and better operational experience. Measure those benefits before making sales claims.

### 14.1 Decisions still to be made before detailed implementation

- Choose first paid design partner and narrow release scope; validate whether society, showroom, developer handover or redevelopment has strongest buying urgency.
- Obtain actual forms, approved sample agreements, redacted ledgers, invoices, resident lists, access policies, inspection templates and system exports with authorization.
- Decide app publishing/white-label strategy, legal controller/processor relationships, data hosting/retention, support agreements, and how handover changes authority.
- Confirm payment, CRM/ERP, hardware and messaging partner capabilities, pricing and terms.
- Define accounting policies, local legal/regulatory requirements, eligibility and exception handling with specialists.
- Design UI screens, exact schema and OpenAPI contracts feature-by-feature, beginning with validated P0 workflows.
- Establish engineering capacity, performance workload and release timelines only after backlog estimation and pilot requirements.
- Validate product names/trademark availability; proposed brand names are not legally cleared.

## 15. Product principles

1. Four products; modules remain modules.
2. One shared platform, configurable from a small society to a multi-project developer.
3. One authoritative record for each domain, with explicit integration contracts.
4. Build reliable workflows before advanced AI or automation.
5. Never compromise financial accuracy, privacy, lawful property access or physical safety for growth.
6. Integrate when the customer already has a capable system; replace only where there is clear value.
7. Build and test against real-world use cases, exceptions and constraints, not only attractive dashboards.
8. Sell only supported and verified capability; validate results rather than promising novelty or compliance.

**End of master specification.**




