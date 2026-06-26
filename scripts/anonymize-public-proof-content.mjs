#!/usr/bin/env node

const STRAPI_URL = process.env.STRAPI_URL || "https://api.deepak.tech";
const STRAPI_WRITE_TOKEN =
  process.env.STRAPI_WRITE_TOKEN || process.env.STRAPI_API_TOKEN;

if (!STRAPI_WRITE_TOKEN) {
  console.error("Missing STRAPI_WRITE_TOKEN or STRAPI_API_TOKEN.");
  process.exit(1);
}

const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${STRAPI_WRITE_TOKEN}`,
};

const replacements = [
  [/Quantfy/gi, "AI financial analytics startup"],
  [/DocuGen\s*\/\s*CloudConcept/gi, "Document automation product company"],
  [/DocuGen/gi, "Document automation product"],
  [/CloudConcept/gi, "Product company"],
  [/monday\.com/gi, "workflow marketplace"],
  [/Don[\u2011\u2010\u2013-]?Key Finance/gi, "Web3 investment platform"],
  [/SiteOre/gi, "SaaS web-builder platform"],
  [/TemplateToaster/gi, "desktop website-building product"],
  [/PFScores/gi, "financial scoring SaaS"],
  [/Sanal Drone/gi, "AI video automation platform"],
  [/Flirt/gi, "AI mobile product"],
  [/DefiniteSEO Analyzer/gi, "SEO analysis engine"],
  [/DefiniteSEO/gi, "SEO analysis engine"],
];

const portfolioUpdates = [
  {
    currentSlugs: ["pfscores", "financial-scoring-saas"],
    data: {
      slug: "financial-scoring-saas",
      title: "Financial Scoring SaaS",
      projectUrl: null,
      context:
        "Financial services platform built with security, scalability, and data privacy constraints in mind.",
      architecture: "Scoring engine, GraphQL backend, Prisma ORM, mobile apps",
      intro:
        "A personal financial scoring platform that helps users understand financial health through a clear, data-driven score across web, iOS, and Android experiences.",
      problem:
        "Users needed a simpler way to translate income, expenses, savings, and liabilities into understandable financial guidance without exposing sensitive data or overwhelming them with raw reports.",
      solution:
        "I designed and developed a full-stack scoring platform with custom financial logic, weighted scoring rules, a secure backend, responsive web flows, and mobile applications focused on accuracy, performance, privacy, and usability.",
      seo: {
        metaTitle: "Financial Scoring SaaS",
        metaDescription:
          "Financial services platform built with secure scoring logic, mobile apps, and scalable backend architecture.",
      },
    },
  },
  {
    currentSlugs: ["sanal-drone", "ai-video-commerce-platform"],
    data: {
      slug: "ai-video-commerce-platform",
      title: "AI Video Commerce Platform",
      projectUrl: null,
      context:
        "Interactive commerce platform using AI-generated media and subscription-based digital delivery.",
      architecture: "SaaS platform, AI media generation, ecommerce systems",
      intro:
        "An ecommerce SaaS platform that lets users purchase AI-generated virtual property videos through digital products and subscriptions.",
      problem:
        "Traditional property video production can be expensive, slow, and operationally complex, creating delays for agencies and property owners who need marketing assets quickly.",
      solution:
        "I built a full-stack ecommerce platform that collects property inputs, supports product and subscription purchases, integrates with an internal media-generation backend, and delivers ready-to-use promotional videos digitally.",
      seo: {
        metaTitle: "AI Video Commerce Platform",
        metaDescription:
          "Ecommerce SaaS platform for AI-generated media, subscriptions, and automated digital delivery.",
      },
    },
  },
  {
    currentSlugs: ["mobile-dating-app", "ai-mobile-matching-platform"],
    data: {
      slug: "ai-mobile-matching-platform",
      title: "AI Mobile Matching Platform",
      projectUrl: null,
      context:
        "Consumer mobile app with AI-driven matching, real-time engagement, and subscription flows.",
      architecture: "Mobile architecture, AI matching, real-time systems",
      intro:
        "An AI-powered mobile matching application built with React Native, TypeScript, native Swift modules, and cloud-backed services.",
      problem:
        "The product needed deeper personalization, smoother mobile performance, reliable real-time engagement, and scalable subscription infrastructure.",
      solution:
        "I built a scalable mobile product with AI-based matching, real-time messaging, secure payments, media flows, modular architecture, and cloud infrastructure designed for responsive user experiences at scale.",
      seo: {
        metaTitle: "AI Mobile Matching Platform",
        metaDescription:
          "Consumer mobile platform with AI matching, real-time messaging, secure payments, and scalable cloud architecture.",
      },
    },
  },
];

function sanitize(value) {
  if (typeof value === "string") {
    return replacements.reduce(
      (current, [pattern, replacement]) =>
        current.replace(pattern, replacement),
      value,
    );
  }

  if (Array.isArray(value)) {
    return value.map(sanitize);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, sanitize(entry)]),
    );
  }

  return value;
}

async function request(path, options = {}) {
  const response = await fetch(`${STRAPI_URL}${path}`, {
    ...options,
    headers: {
      ...headers,
      ...(options.headers || {}),
    },
  });

  const body = await response.text();
  const json = body ? JSON.parse(body) : null;

  if (!response.ok) {
    throw new Error(
      `${options.method || "GET"} ${path} failed: ${response.status} ${JSON.stringify(json)}`,
    );
  }

  return json;
}

async function findBySlug(contentType, slug) {
  const params = new URLSearchParams();
  params.set("filters[slug][$eq]", slug);
  params.set("pagination[pageSize]", "1");
  const response = await request(`/api/${contentType}?${params.toString()}`);
  return Array.isArray(response?.data) ? response.data[0] : null;
}

async function updateDocument(contentType, documentId, data) {
  await request(`/api/${contentType}/${documentId}`, {
    method: "PUT",
    body: JSON.stringify({ data }),
  });
}

async function anonymizeAboutPage() {
  const page = await findBySlug("pages", "about");
  if (!page) {
    console.log("Skipped about page: not found");
    return;
  }

  await updateDocument("pages", page.documentId || page.id, {
    dynamic_zone: sanitize(page.dynamic_zone),
    seo: sanitize(page.seo),
  });
  console.log("Updated page: about");
}

async function anonymizePortfolioPages() {
  for (const item of portfolioUpdates) {
    let existing = null;
    for (const slug of item.currentSlugs) {
      existing = await findBySlug("portfolio-pages", slug);
      if (existing) break;
    }

    if (!existing) {
      console.log(`Skipped portfolio item: ${item.data.slug} not found`);
      continue;
    }

    await updateDocument(
      "portfolio-pages",
      existing.documentId || existing.id,
      item.data,
    );
    console.log(`Updated portfolio item: ${item.data.slug}`);
  }
}

await anonymizeAboutPage();
await anonymizePortfolioPages();

console.log("Public proof content anonymization complete.");
