import { defineQuery } from 'next-sanity'

/**
 * All GROQ queries live here (ARCHITECTURE §7.1). They run against Sanity, or
 * against the bundled demo documents in local demo mode (same query, D-011).
 * Public queries only ever see published documents (published perspective;
 * drafts are excluded explicitly where a query scans whole collections).
 */

const PUBLISHED = `!(_id in path("drafts.**"))`

/** Image field → { url, alt, width, height }. */
const IMAGE = `{ "url": asset->url, alt, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }`

/** Rich text; embedded images are resolved to a URL. */
const BODY = `"body": body[]{ ..., _type == "image" => { "url": asset->url, alt, caption } }`

const SERVICE_CARD = `{ title, "slug": slug.current, shortDescription, "image": heroImage${IMAGE} }`

const PROJECT_CARD = `{
  title,
  "slug": slug.current,
  "category": category->title,
  "location": coalesce(locality + ", " + location->city, location->city),
  year,
  "floors": specs.floors,
  "builtUpArea": specs.builtUpArea,
  "image": coverImage${IMAGE},
  "videos": videos[]{ _key, url, title }
}`

const ARTICLE_CARD = `{ title, "slug": slug.current, excerpt, publishedAt, "category": category->title, "image": coverImage${IMAGE} }`

const ALL_SERVICES = `*[_type == "service" && ${PUBLISHED} && defined(slug.current)] | order(displayOrder asc, title asc)`
const ALL_PROJECTS = `*[_type == "project" && ${PUBLISHED} && defined(slug.current)] | order(featured desc, year desc, title asc)`
const FEATURED_PROJECTS = `*[_type == "project" && ${PUBLISHED} && featured == true && defined(slug.current)] | order(year desc, title asc)[0...3]`
const ALL_ARTICLES = `*[_type == "article" && ${PUBLISHED} && defined(slug.current)] | order(publishedAt desc)`

/** Page-builder sections, each resolved to the data it renders (home, page, indexPage). */
const SECTIONS = `sections[]{
    _key,
    _type,
    _type == "hero" => { eyebrow, heading, emphasis, intro, primaryCta, secondaryCta, highlights, "image": image${IMAGE} },
    _type == "statement" => { eyebrow, text, emphasis, link },
    _type == "richText" => { ${BODY} },
    _type == "imageText" => { eyebrow, title, body, imagePosition, cta, "image": image${IMAGE} },
    _type == "pillars" => { eyebrow, title, "items": items[]{ _key, title, text, icon } },
    _type == "featureList" => { eyebrow, title, intro, "items": items[]{ _key, title, text } },
    _type == "servicesGrid" => {
      eyebrow, title, intro, link,
      "services": select(count(services) > 0 => services[]->${SERVICE_CARD}, ${ALL_SERVICES}${SERVICE_CARD})
    },
    _type == "projectsShowcase" => {
      eyebrow, title, intro, link,
      "projects": select(count(projects) > 0 => projects[]->${PROJECT_CARD}, ${FEATURED_PROJECTS}${PROJECT_CARD})
    },
    _type == "processSteps" => { eyebrow, title, intro, "steps": steps[]{ _key, title, text } },
    _type == "faqBlock" => { eyebrow, title, intro, "faqs": faqs[]{ _key, question, answer } },
    _type == "articlesList" => {
      eyebrow, title, link,
      "articles": select(count(articles) > 0 => articles[]->${ARTICLE_CARD}, ${ALL_ARTICLES}[0...3]${ARTICLE_CARD})
    },
    _type == "ctaBanner" => { eyebrow, title, text, primaryCta, showWhatsApp, showPhone }
  }`

export const SITE_IDENTITY_QUERY = defineQuery(
  `*[_type == "siteSettings" && _id == "siteSettings"][0]{ brandName, tagline }`,
)

/** Everything the site chrome needs: header, footer, mobile contact bar. */
export const SITE_LAYOUT_QUERY = defineQuery(`{
  "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{
    brandName,
    tagline,
    description,
    contact,
    "socialLinks": socialLinks[]{ platform, url },
    "mainNav": mainNav[]{ label, href },
    headerCta,
    "studioLinks": footer.studioLinks[]{ label, href },
    "legalLinks": footer.legalLinks[]{ label, href }
  },
  "services": ${ALL_SERVICES}{ title, "slug": slug.current }
}`)

export const HOME_QUERY = defineQuery(`*[_type == "home" && _id == "home"][0]{ seo, "sections": ${SECTIONS} }`)

/** Heading, intro and extra sections of /services, /projects, /blog and /contact. */
export const INDEX_PAGE_QUERY = defineQuery(
  `*[_type == "indexPage" && _id == $id][0]{ eyebrow, title, intro, seo, "sections": ${SECTIONS} }`,
)

export const PAGE_SLUGS_QUERY = defineQuery(`*[_type == "page" && ${PUBLISHED} && defined(slug.current)].slug.current`)

export const PAGE_QUERY = defineQuery(
  `*[_type == "page" && ${PUBLISHED} && slug.current == $slug][0]{ eyebrow, title, shortTitle, intro, seo, "slug": slug.current, "sections": ${SECTIONS} }`,
)

// --- Services ---------------------------------------------------------------

export const SERVICE_SLUGS_QUERY = defineQuery(`${ALL_SERVICES}.slug.current`)

export const SERVICES_QUERY = defineQuery(`${ALL_SERVICES}${SERVICE_CARD}`)

/** One service with its related projects (any project that references it) and the other services. */
export const SERVICE_QUERY = defineQuery(`*[_type == "service" && ${PUBLISHED} && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  overviewHeading,
  overview,
  atAGlance,
  deliverables,
  "benefits": benefits[]{ _key, title, text },
  "process": process[]{ _key, title, text },
  "faqs": faqs[]{ _key, question, answer },
  seo,
  "image": heroImage${IMAGE},
  "relatedProjects": *[_type == "project" && ${PUBLISHED} && references(^._id) && defined(slug.current)]
    | order(featured desc, year desc, title asc)[0...3]${PROJECT_CARD},
  "otherServices": *[_type == "service" && ${PUBLISHED} && _id != ^._id && defined(slug.current)]
    | order(displayOrder asc, title asc){ title, "slug": slug.current, shortDescription }
}`)

// --- Projects ---------------------------------------------------------------

export const PROJECT_SLUGS_QUERY = defineQuery(`${ALL_PROJECTS}.slug.current`)

export const PROJECTS_QUERY = defineQuery(`${ALL_PROJECTS}${PROJECT_CARD}`)

export const PROJECT_QUERY = defineQuery(`*[_type == "project" && ${PUBLISHED} && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  "category": category->title,
  "location": coalesce(locality + ", " + location->city, location->city),
  status,
  year,
  summary,
  specs,
  "videos": videos[]{ _key, url, title },
  seo,
  ${BODY},
  "image": coverImage${IMAGE},
  "gallery": gallery[]{ _key, caption, isRender, "url": asset->url, alt },
  "services": services[]->{ title, "slug": slug.current },
  "sameCategory": *[_type == "project" && ${PUBLISHED} && _id != ^._id && category._ref == ^.category._ref && defined(slug.current)]
    | order(year desc, title asc)[0...3]${PROJECT_CARD},
  "others": *[_type == "project" && ${PUBLISHED} && _id != ^._id && defined(slug.current)]
    | order(year desc, title asc)[0...3]${PROJECT_CARD}
}`)

// --- Journal ----------------------------------------------------------------

export const ARTICLE_SLUGS_QUERY = defineQuery(`${ALL_ARTICLES}.slug.current`)

export const ARTICLES_QUERY = defineQuery(`${ALL_ARTICLES}${ARTICLE_CARD}`)

export const ARTICLE_QUERY = defineQuery(`*[_type == "article" && ${PUBLISHED} && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  updatedAt,
  seo,
  "category": category->title,
  "author": author->{ name, role },
  ${BODY},
  "faqs": faqs[]{ _key, question, answer },
  "image": coverImage${IMAGE},
  "relatedServices": relatedServices[]->${SERVICE_CARD},
  "relatedProjects": relatedProjects[]->${PROJECT_CARD},
  "moreArticles": *[_type == "article" && ${PUBLISHED} && _id != ^._id && defined(slug.current)]
    | order(publishedAt desc)[0...3]${ARTICLE_CARD}
}`)
