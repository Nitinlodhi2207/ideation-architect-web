# UX Plan — Ideation Architect Website

Status: **built** (all templates, 2026-11-25), awaiting UI sign-off

---

## 1. Who the site is for

**Primary visitor:** a middle to upper-middle-class family in or near Bhopal planning a new home (often G+1 or G+2 on their own plot), or an interior project. They usually arrive from Google, Instagram/Facebook or a WhatsApp forward, and **most are on a phone**.

What they want to know, roughly in this order:

1. *Is this studio right for a home like mine, in my area?*
2. *What exactly do they do, and can they help with Vastu, approvals and construction?*
3. *Have they done work I like?*
4. *How does working with them go, and what will it cost me in time and effort?*
5. *How do I start, ideally without filling in a long form?*

The design answers these in that order, and puts a way to make contact within one tap at every step.

## 2. Goals

| Business goal | UX response |
|---|---|
| Qualified enquiries | A clear CTA on every screen; WhatsApp and call as first-class options; the project enquiry form asks about plot and service |
| Trust and credibility | Real projects (demo until supplied), visible process, plain answers, no inflated claims |
| Organic and AI search visibility | Question-style headings with direct answers, FAQs on service pages, strong internal links between services, projects and articles |
| Scalable publishing | Every page is built from reusable sections, managed in Sanity |

## 3. Key journeys

- **A: Search → service → enquiry.** Google ("vastu house plan bhopal") → **service page** → reads what's included and the process → *Enquire about this service* (form pre-selects the service) or WhatsApp with a pre-filled message.
- **B: Project → contact.** Instagram/Pinterest → **project page** → gallery and facts → *Discuss a similar project* → WhatsApp or the form.
- **C: Homepage browse.** Hero → services → projects → process → FAQ → contact band.

Every journey can end in **three ways** (form, WhatsApp or call), because many visitors in this audience prefer to talk rather than type.

## 4. Global patterns

| Pattern | Decision |
|---|---|
| **Header** | Sticky, solid. Desktop: Services · Projects · About · Journal · Contact, phone number (xl+), primary CTA "Start your project". Phones: logo + Menu |
| **Mobile menu** | Full-screen modal; main links, then the CTA + WhatsApp + Call (visible without scrolling), then all services |
| **Mobile quick-contact bar** *(new)* | Fixed bar at the bottom on phones and tablets: **Call · WhatsApp · Enquire**. Thumb-reachable on every page, no JavaScript, respects the iPhone home-indicator area. Hidden on desktop, where the header CTA and phone number are visible |
| **CTA hierarchy** | One terracotta (accent) button per view for the main action; WhatsApp and call as outline buttons; text links for "see all" |
| **Breadcrumbs** | On every page below the homepage (also feeds BreadcrumbList schema in Phase 7) |
| **Contact band** | Ends every page: a short invitation + form, WhatsApp and call |
| **Footer** | Every service, studio links, full contact details, socials, privacy policy (doubles as no-JS navigation) |
| **WhatsApp messages** | Pre-filled with context: "Hello, I'm interested in Vastu-compliant planning…", or the project name on project pages |

## 5. Page blueprints

Section order, top to bottom. **(AEO)** marks content written as a direct answer to a likely question.

### Homepage `/` (pilot)
1. **Hero:** brand promise *"Create a home that defines who you are"* (the client's own line from the research report), one-sentence offer, **Start your project** + **View projects**, three highlights.
2. **Approach:** image + text: practical, Vastu-compliant homes designed for how the family lives, with drawings a contractor can build from (the positioning from the research report, in customer language).
3. **Services:** all services from the CMS, numbered cards.
4. **Selected projects:** featured projects (3).
5. **How we work:** 5 steps from first meeting to construction support. **(AEO)**
6. **Questions we're often asked:** 4–5 FAQs. **(AEO)**
7. **From the journal:** latest 3 articles.
8. **Contact band.**

### Service detail `/services/[slug]` (pilot)
1. Breadcrumbs.
2. **Service hero:** title, one-sentence summary, **Enquire about this service** + **WhatsApp**, wide image.
3. **Overview:** what the service is, in plain words **(AEO: "What is …?")**, with an *At a glance* panel (who it's for, what you receive, when to start) and a sticky enquiry prompt on desktop.
4. **What's included:** deliverables list.
5. **Why it matters:** 3 benefits.
6. **How it works:** numbered steps **(AEO)**.
7. **Related projects:** projects tagged with this service (automatic).
8. **FAQs:** expandable questions, no JavaScript **(AEO)**.
9. **Other services:** links to the rest (internal linking).
10. **Contact band.**

### Remaining templates (2B.3, after pilot review)

| Page | Section order (summary) |
|---|---|
| **Services** `/services` | Intro → all services (larger cards with image) → how we work → FAQ → contact band |
| **Projects** `/projects` | Intro → category filter (works without JS: all projects listed) → project grid → contact band |
| **Project detail** `/projects/[slug]` | Breadcrumbs → title + facts bar (location, type, floors, area, year, status) → hero image → story (brief, challenge, solution) → gallery with lightbox (renders labelled) → video embed if any → services used (links) → related projects → *Discuss a similar project* band |
| **About** `/about` | Studio story → principal architect (photo and bio once supplied) → approach/values → process → areas served → contact band. No unverified claims or credentials |
| **Journal** `/blog` | Intro → featured article → article grid → categories as filters (no thin category pages, D-021) |
| **Article** `/blog/[slug]` | Breadcrumbs → title, date, author, reading time → cover → body (headings, images, callouts) → FAQs if any → related services/projects → related articles → contact band |
| **Contact** `/contact` | Two paths side by side: quick contact (WhatsApp, call, email, address, map link, hours) and the **project enquiry form** (service pre-selected from `?service=`). Phones: quick contact first |
| **404** | Plain message + links to services, projects, contact |
| **Privacy policy** | Plain CMS page (placeholder text pending client approval) |

## 6. Content style (applies to all copy)

- Plain, specific, warm English; short sentences; no jargon without explanation.
- Address the family directly ("your plot", "your home").
- **No unverifiable claims:** no "best in Bhopal", invented years, project counts, awards, prices or timelines until the client confirms them.
- All current copy is **draft demo copy for client review** (docs/DEMO_CONTENT.md).

## 7. Accessibility and performance (non-negotiable on every template)

- One `h1` per page; logical heading order; landmarks; skip link; visible focus.
- Everything usable by keyboard; FAQs use native `<details>`.
- One LCP image per page (eager, high priority); everything else lazy; fixed image ratios (no layout shift).
- Minimal JavaScript: only the menu, nav state, project filter and gallery lightbox are interactive.
