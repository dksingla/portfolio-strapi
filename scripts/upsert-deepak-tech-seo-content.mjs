#!/usr/bin/env node

const STRAPI_URL = process.env.STRAPI_URL || 'https://api.deepak.tech';
const STRAPI_WRITE_TOKEN = process.env.STRAPI_WRITE_TOKEN || process.env.STRAPI_API_TOKEN;
const STRAPI_MCP_URL = process.env.STRAPI_MCP_URL || `${STRAPI_URL}/mcp`;
const STRAPI_MCP_AUTHORIZATION = process.env.STRAPI_MCP_AUTHORIZATION;
const SITE_URL = process.env.PUBLIC_SITE_URL || 'https://deepak.tech';

if (!STRAPI_WRITE_TOKEN && !STRAPI_MCP_AUTHORIZATION) {
  console.error(
    'Missing STRAPI_WRITE_TOKEN/STRAPI_API_TOKEN or STRAPI_MCP_AUTHORIZATION.'
  );
  process.exit(1);
}

const useMcp = !STRAPI_WRITE_TOKEN && Boolean(STRAPI_MCP_AUTHORIZATION);

const now = () => new Date().toISOString();

const text = (value, options = {}) => ({
  type: 'text',
  text: value,
  ...options,
});

const link = (url, value) => ({
  type: 'link',
  url,
  children: [text(value)],
});

const paragraph = (...children) => ({
  type: 'paragraph',
  children: children.flat().map((child) =>
    typeof child === 'string' ? text(child) : child
  ),
});

const heading = (level, value) => ({
  type: 'heading',
  level,
  children: [text(value)],
});

const list = (items) => ({
  type: 'list',
  format: 'unordered',
  children: items.map((item) => ({
    type: 'list-item',
    children: [text(item)],
  })),
});

const servicePage = ({
  slug,
  title,
  description,
  keywords,
  eyebrow,
  headingText,
  intro,
  imageUrl,
  imageAlt,
  imageCaption,
  sections,
  ctaHeading,
  ctaDescription,
}) => ({
  slug,
  seo: {
    metaTitle: title,
    metaDescription: description,
    keywords,
    canonicalURL: `${SITE_URL}/services/${slug.replace(/^services-/, '')}/`,
    ogTitle: title,
    ogDescription: description,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: headingText,
      url: `${SITE_URL}/services/${slug.replace(/^services-/, '')}/`,
      provider: {
        '@type': 'Person',
        name: 'Deepak Kumar',
        jobTitle: 'SaaS Architect',
      },
      areaServed: 'Worldwide',
      serviceType: sections.map((section) => section.heading),
    },
  },
  dynamic_zone: [
    {
      __component: 'dynamic-zone.service-page',
      eyebrow,
      heading: headingText,
      intro,
      imageUrl,
      imageAlt,
      imageCaption,
      services: sections.map((section) => ({
        heading: section.heading,
        description: section.body,
      })),
    },
    {
      __component: 'dynamic-zone.cta',
      heading: ctaHeading,
      description: ctaDescription,
      buttonText: 'Book a Consultation',
    },
  ],
  publishedAt: now(),
});

const article = ({
  title,
  slug,
  description,
  keywords,
  content,
  categories,
  ctaHeading,
  ctaDescription,
}) => ({
  title,
  slug,
  description,
  seo: {
    metaTitle: `${title} | Deepak`,
    metaDescription: description,
    keywords,
    canonicalURL: `${SITE_URL}/blog/${slug}/`,
    ogTitle: title,
    ogDescription: description,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description,
      author: {
        '@type': 'Person',
        name: 'Deepak Kumar',
        jobTitle: 'SaaS Architect',
      },
      mainEntityOfPage: `${SITE_URL}/blog/${slug}/`,
    },
  },
  content,
  categoryNames: categories,
  dynamic_zone: [
    {
      __component: 'dynamic-zone.cta',
      heading: ctaHeading,
      description: ctaDescription,
      buttonText: 'Book a Consultation',
    },
  ],
  publishedAt: now(),
});

const servicesOverviewPage = {
  slug: 'services',
  seo: {
    metaTitle:
      'SaaS, Web & Mobile Development Services | Freelance Full Stack Developer',
    metaDescription:
      'SaaS, web, and mobile application development services for startups. Freelance full stack developer specializing in scalable architecture, AI, and AWS.',
  },
  dynamic_zone: [
    {
      __component: 'dynamic-zone.service-page',
      eyebrow: 'Services',
      heading: 'Services',
      intro:
        'I help startups and product teams design, build, and scale SaaS, web, mobile, AI, and cloud systems. The work is practical: clarify the product goal, choose the right architecture, ship useful features, and keep the platform maintainable as real users arrive.',
      imageUrl: '/images/services/services-overview.webp',
      imageAlt:
        'Laptop, mobile wireframes, and architecture notes for SaaS product development',
      imageCaption:
        'Product strategy, architecture, application delivery, and cloud operations in one execution loop.',
      services: [
        {
          heading: 'SaaS, Web & Mobile Application Development',
          description: [
            paragraph(
              'I work across the full product lifecycle, from early MVPs to mature SaaS platforms, handling frontend, backend, APIs, data models, mobile flows, and cloud infrastructure. The focus is not just getting screens online; it is building a product foundation that can be understood, changed, and operated by a real team.'
            ),
            paragraph(
              'Typical work includes MVP builds, customer dashboards, internal tools, mobile app backends, admin workflows, integrations, and performance improvements. I usually help where product decisions and technical decisions overlap.'
            ),
            paragraph(
              'Learn more about ',
              link(
                '/services/saas-architecture-consultant-for-startups/',
                'SaaS architecture consulting for startups'
              ),
              '.'
            ),
          ],
        },
        {
          heading: 'AI Integrations & Data-Driven Features',
          description: [
            paragraph(
              'I help teams add AI-powered workflows that are useful in production: copilots, document processing, scoring, classification, recommendations, and automation around existing product data.'
            ),
            paragraph(
              'The important work is around product fit, data access, evaluation, cost control, fallback behavior, and observability. The goal is measurable impact, not a demo that becomes hard to maintain.'
            ),
            paragraph(
              'Learn more about ',
              link(
                '/services/ai-saas-development-integration-services/',
                'AI SaaS development and integration services'
              ),
              '.'
            ),
          ],
        },
        {
          heading: 'Cloud Architecture & DevOps',
          description: [
            paragraph(
              'I design and deploy cloud-native systems on AWS with infrastructure, CI/CD, storage, queues, logs, and monitoring shaped around the product. This can be serverless, containerized, or a simpler managed stack depending on the workload.'
            ),
            paragraph(
              'The goal is a system that is easy to operate as traffic, data, and team size grow, while keeping costs and operational overhead visible.'
            ),
            paragraph(
              'Learn more about ',
              link(
                '/blog/aws-saas-architecture-for-early-stage-products/',
                'AWS SaaS architecture for early-stage products'
              ),
              '.'
            ),
          ],
        },
        {
          heading: 'Proof from Real Product Work',
          description: [
            paragraph(
              'This work is backed by shipped products, not only architecture theory. I have worked on financial scoring platforms, AI video automation, document generation, mobile apps, SEO analysis engines, SaaS builders, and Web3 dashboards.'
            ),
            list([
              'PFScores: designed scoring architecture and improved API latency by 50%.',
              'DocuGen: rebuilt document automation flows and reduced load time from 60 seconds to 3 seconds.',
              'Sanal Drone: built AI video automation pipelines and reduced generation time by 70%.',
              'DefiniteSEO Analyzer: improved SEO analysis performance by 60%.',
              'Flirt: built backend APIs, matching flows, media uploads, and mobile notification services.',
            ]),
          ],
        },
        {
          heading: 'How Engagements Usually Work',
          description: [
            paragraph(
              'Most engagements start with a short discovery phase to understand the product, constraints, risks, and current system. From there, I turn the work into small, concrete milestones so decisions and implementation move together.'
            ),
            paragraph(
              'I can take ownership of a focused system, work alongside an existing team, or stay advisory for architecture and technical planning. The shape depends on what will unblock the product fastest.'
            ),
          ],
        },
      ],
    },
    {
      __component: 'dynamic-zone.cta',
      heading: 'Need Help Building or Scaling Your Product?',
      description:
        'Whether you need to build an MVP, scale an existing product, or make the right technical decisions early on, let us talk through your requirements and define a clear execution plan.',
      buttonText: null,
    },
  ],
  publishedAt: now(),
};

const pages = [
  servicesOverviewPage,
  servicePage({
    slug: 'services-saas-architecture-consultant-for-startups',
    title: 'SaaS Architecture Consultant for Startups | Deepak',
    description:
      'SaaS architecture consulting for startup founders who need scalable product foundations, clear technical decisions, and fewer costly rewrites.',
    keywords:
      'SaaS architecture consultant, SaaS architect for startups, software architecture consultant, startup technical architecture',
    eyebrow: 'SaaS architecture consulting',
    headingText: 'SaaS Architecture Consultant for Startups',
    intro:
      'I help startup founders and product teams turn uncertain technical direction into a practical SaaS architecture. The goal is a foundation that supports real users, near-term delivery, future growth, and AI-enabled features without adding enterprise complexity too early.',
    imageUrl: '/images/services/saas-architecture-consulting.webp',
    imageAlt:
      'Dark monitor showing a SaaS architecture diagram with users, databases, services, and cloud infrastructure',
    imageCaption:
      'Architecture work that connects product boundaries, data ownership, infrastructure, and delivery risk.',
    sections: [
      {
        heading: 'Architecture decisions before code gets expensive',
        body: [
          paragraph(
            'Early SaaS teams move fast by making local decisions: a quick data model, a convenient API boundary, a simple deployment path, or a shortcut around permissions. Those choices can be fine, but only when the team understands which ones are temporary and which ones become expensive later.'
          ),
          paragraph(
            'I help identify the decisions that matter early: product boundaries, tenant model, data ownership, authorization, integration points, background jobs, infrastructure shape, and the trade-off between speed and long-term maintainability.'
          ),
        ],
      },
      {
        heading: 'What we usually clarify',
        body: [
          list([
            'Whether the current MVP architecture can survive the next stage of product growth.',
            'Where the system should stay simple and where design choices need to account for scale now.',
            'How to structure APIs, databases, background jobs, permissions, AI workflows, and cloud services.',
            'Which parts should be custom-built and which should use managed services or existing platforms.',
            'What technical risks could block enterprise customers, integrations, reliability, or future AI features.',
          ]),
          paragraph(
            'The output is a practical system plan your team can execute, not an abstract architecture document that sits apart from delivery.'
          ),
        ],
      },
      {
        heading: 'Typical deliverables',
        body: [
          list([
            'Architecture review of the current or planned product.',
            'Recommended system boundaries, data model direction, and API structure.',
            'Infrastructure and deployment path for the next stage.',
            'Risk register covering scale, security, maintainability, and operational gaps.',
            'Implementation roadmap with the highest-impact decisions first.',
          ]),
          paragraph(
            'For existing systems, I can also help turn the review into implementation: refactoring boundaries, improving backend structure, stabilizing data flows, or setting up the cloud foundation.'
          ),
        ],
      },
      {
        heading: 'Relevant product proof',
        body: [
          paragraph(
            'The architecture advice comes from building and improving real SaaS systems, not from generic diagrams. I have helped with scoring engines, AWS-backed mobile platforms, automation products, marketplace apps, and performance-sensitive analysis tools.'
          ),
          list([
            'PFScores: scoring engine, backend architecture, white-label configuration, AWS deployment workflows, and 50% API latency reduction.',
            'DocuGen: monday.com marketplace document automation app, rebuilt UI and Lambda/DynamoDB generation flow, reducing load time from 60 seconds to 3 seconds.',
            'SiteOre: MERN SaaS web builder platform with product architecture, CI/CD, and admin systems.',
            'DefiniteSEO Analyzer: Next.js and AWS analysis engine with 60% faster analysis time.',
          ]),
          paragraph(
            'Those projects shape how I review architecture: I look for the decisions that affect product speed, team confidence, operating cost, and the ability to add new workflows without a rewrite.'
          ),
        ],
      },
      {
        heading: 'How the engagement works',
        body: [
          paragraph(
            'We start with the product goals, current constraints, team capacity, and risk areas. From there, I review the existing or planned architecture, identify the few decisions that matter most, and turn them into a clear execution plan.'
          ),
          paragraph(
            'Depending on the stage, I can stay advisory, pair with your team, or take ownership of core architecture and backend delivery.'
          ),
          paragraph(
            'If the next architecture question is about adding AI safely, see ',
            link(
              '/services/ai-saas-development-integration-services/',
              'AI SaaS development and integration services'
            ),
            '.'
          ),
        ],
      },
    ],
    ctaHeading: 'Need architecture clarity before you build?',
    ctaDescription:
      'Book a consultation and we can map the product goals, technical risks, and next architectural decisions.',
  }),
  servicePage({
    slug: 'services-ai-saas-development-integration-services',
    title: 'AI SaaS Development & Integration Services | Deepak',
    description:
      'AI SaaS development and integration services for founders adding useful automation, intelligence, and data-driven workflows to SaaS products.',
    keywords:
      'AI SaaS development services, AI integration services for SaaS, AI SaaS product development, SaaS AI consultant',
    eyebrow: 'AI SaaS integration',
    headingText: 'AI SaaS Development and Integration Services',
    intro:
      'I help SaaS teams add AI where it creates product value: workflow automation, smarter operations, data-driven recommendations, internal copilots, and user-facing intelligence that can run reliably in production.',
    imageUrl: '/images/services/ai-saas-integration.webp',
    imageAlt:
      'Multiple monitors showing AI workflow automation, data pipelines, and product analytics dashboards',
    imageCaption:
      'Production AI needs workflows, evaluation, observability, and cost controls around the model.',
    sections: [
      {
        heading: 'AI features designed around the product, not the demo',
        body: [
          paragraph(
            'A useful AI feature needs more than an API call. It needs the right workflow, data access, fallback behavior, quality checks, privacy boundaries, cost controls, and a way to measure whether it is actually improving the product.'
          ),
          paragraph(
            'I focus on AI integrations that fit the SaaS architecture around them, so the feature can be tested, monitored, improved, and operated like the rest of the platform.'
          ),
        ],
      },
      {
        heading: 'Common AI SaaS use cases',
        body: [
          list([
            'Workflow automation for support, operations, document handling, and data entry.',
            'Product copilots that help users take action inside existing dashboards.',
            'Recommendation, scoring, classification, and matching systems.',
            'Data pipelines that prepare product data for AI features safely.',
            'Human-in-the-loop review flows for sensitive or high-impact decisions.',
            'Internal tools that help teams search, summarize, route, and act on product data.',
          ]),
        ],
      },
      {
        heading: 'What has to be designed beyond the model',
        body: [
          paragraph(
            'The model choice matters, but the surrounding system usually matters more. AI features need prompt and context management, permissions, logging, evaluation datasets, retry behavior, usage limits, and a clear path for human review when confidence is low.'
          ),
          paragraph(
            'For SaaS products, the design also has to respect tenant boundaries, private data, product roles, cost per workflow, and the experience users see when the AI is uncertain or unavailable.'
          ),
        ],
      },
      {
        heading: 'Relevant AI and automation proof',
        body: [
          paragraph(
            'The AI work is grounded in production automation and data workflows rather than prompt demos. I focus on the surrounding product system: queues, files, permissions, observability, fallbacks, and the parts users actually touch.'
          ),
          list([
            'Sanal Drone: AI video automation platform using FFmpeg, AWS Lambda, SQS, S3, and ML integrations, reducing generation time by 70%.',
            'PFScores: financial scoring SaaS with a scoring engine, product data workflows, Prisma/PostgreSQL backend, and 50% API latency reduction.',
            'Flirt: AI dating app backend with matching flows, media upload pipelines, Lambda services, and mobile live-notification support.',
            'DocuGen: document automation product using AWS Lambda and DynamoDB, reducing load time from 60 seconds to 3 seconds.',
          ]),
          paragraph(
            'That experience helps separate useful AI product work from features that look impressive in a demo but become fragile, expensive, or hard to operate.'
          ),
        ],
      },
      {
        heading: 'Production concerns I design for',
        body: [
          paragraph(
            'AI features introduce new failure modes: inconsistent output, latency spikes, token costs, prompt drift, privacy exposure, and hard-to-debug behavior. The architecture should account for those from the start.'
          ),
          paragraph(
            'That usually means clear service boundaries, logging, evaluation sets, retries, caching, provider abstraction when needed, and guardrails around data moving into and out of AI systems.'
          ),
          paragraph(
            'If the broader product foundation is still unclear, start with ',
            link(
              '/services/saas-architecture-consultant-for-startups/',
              'SaaS architecture consulting for startups'
            ),
            ' before adding AI workflows.'
          ),
        ],
      },
    ],
    ctaHeading: 'Want to add AI without creating technical risk?',
    ctaDescription:
      'Book a consultation and we can identify the AI opportunities that are worth building first.',
  }),
];

const articles = [
  article({
    title: 'SaaS Architecture Patterns for Startups: MVP to Scale',
    slug: 'saas-architecture-patterns-for-startups',
    description:
      'A practical guide to SaaS architecture patterns for startups, covering MVP foundations, tenancy, APIs, jobs, data boundaries, and scaling decisions.',
    keywords:
      'SaaS architecture patterns, SaaS architecture for startups, MVP SaaS architecture, SaaS system design',
    categories: ['saas', 'architecture'],
    content: [
      paragraph(
        'Good SaaS architecture for a startup is not about designing the biggest system you can imagine. It is about choosing a foundation that lets you ship quickly today without forcing a rewrite as soon as customers start using the product seriously.'
      ),
      heading(2, 'Start with product boundaries'),
      paragraph(
        'Before choosing infrastructure, clarify the main product areas: users, billing, core workflow, reporting, notifications, integrations, and administration. These boundaries help decide where code should live, which data belongs together, and what can remain simple.'
      ),
      heading(2, 'Pick a tenancy model deliberately'),
      paragraph(
        'Most early SaaS products start with shared infrastructure and tenant-aware data models. That can work well if authorization, indexing, data isolation, and future migration paths are considered early.'
      ),
      list([
        'Shared database with tenant identifiers is usually fastest for an MVP.',
        'Separate schemas or databases can make sense for regulated or enterprise-heavy products.',
        'Hybrid models are useful when a few large customers need isolation later.',
      ]),
      heading(2, 'Keep the first API boring'),
      paragraph(
        'A clean REST or GraphQL API with clear resource boundaries is enough for most early products. The goal is predictable contracts, not architectural fashion. Put complexity behind services only when the domain is starting to demand it.'
      ),
      heading(2, 'Design background work early'),
      paragraph(
        'Jobs, queues, and scheduled work often appear sooner than founders expect: emails, imports, exports, scoring, AI workflows, billing events, and reporting. Treat async work as a core part of the system, not an afterthought.'
      ),
      heading(2, 'Avoid premature microservices'),
      paragraph(
        'Most startups are better served by a modular monolith or a small number of well-defined services. Microservices add deployment, observability, data consistency, and team coordination costs before they add much value.'
      ),
      heading(2, 'The pattern that usually works'),
      paragraph(
        'For many SaaS startups, the best early architecture is a modular application, a managed relational database, a queue for async work, object storage for files, clear API contracts, and cloud infrastructure that can be reproduced with code.'
      ),
      paragraph(
        'For founder-level architecture help, see ',
        link(
          '/services/saas-architecture-consultant-for-startups/',
          'SaaS architecture consulting for startups'
        ),
        '. For the AWS-specific version of this topic, read ',
        link(
          '/blog/aws-saas-architecture-for-early-stage-products/',
          'AWS SaaS Architecture for Early-Stage Products'
        ),
        '.'
      ),
    ],
    ctaHeading: 'Need help choosing the right SaaS architecture?',
    ctaDescription:
      'Book a consultation and we can review your product stage, risks, and technical foundation.',
  }),
  article({
    title: 'AWS SaaS Architecture for Early-Stage Products',
    slug: 'aws-saas-architecture-for-early-stage-products',
    description:
      'How early-stage SaaS teams can use AWS without overbuilding: practical choices for hosting, data, storage, queues, security, and cost control.',
    keywords:
      'AWS SaaS architecture, AWS SaaS architecture for startups, SaaS cloud architecture, AWS SaaS MVP',
    categories: ['aws', 'saas', 'architecture'],
    content: [
      paragraph(
        'AWS gives SaaS teams almost every building block they need, but that abundance can make early architecture harder than it should be. The right setup is usually the one your team can operate confidently while the product is still changing.'
      ),
      heading(2, 'Choose services your team can run'),
      paragraph(
        'For an early SaaS product, managed services are usually more valuable than highly customized infrastructure. A simple stack built around ECS or Lambda, RDS, S3, CloudFront, SQS, and CloudWatch can cover a large range of products.'
      ),
      heading(2, 'A practical early AWS stack'),
      list([
        'Frontend on CloudFront backed by static hosting or a managed frontend deployment.',
        'API on Lambda or ECS depending on workload shape and team preference.',
        'PostgreSQL on RDS for transactional SaaS data.',
        'S3 for user files, exports, generated media, and private assets.',
        'SQS for background jobs and AI or data-processing workflows.',
        'CloudWatch logs, alarms, and basic dashboards from the beginning.',
      ]),
      heading(2, 'Design for cost visibility'),
      paragraph(
        'SaaS cost issues usually come from unbounded usage: AI calls, media processing, large exports, noisy tenants, or background jobs. Tag resources, watch per-feature costs, and put limits around expensive workflows early.'
      ),
      heading(2, 'Security basics that should not wait'),
      paragraph(
        'Use least-privilege IAM roles, private networking where appropriate, managed secrets, HTTPS everywhere, backups, audit logs for sensitive actions, and tenant-aware authorization tests. These are easier to add before the product has many users.'
      ),
      heading(2, 'When to evolve the architecture'),
      paragraph(
        'Do not split systems just because AWS makes it possible. Split when a module has different scaling needs, operational ownership, reliability requirements, or data boundaries. Until then, keep the system understandable.'
      ),
      paragraph(
        'This cloud architecture should support the product architecture, not replace it. For the broader pattern, read ',
        link(
          '/blog/saas-architecture-patterns-for-startups/',
          'SaaS Architecture Patterns for Startups'
        ),
        ' or review ',
        link(
          '/services/saas-architecture-consultant-for-startups/',
          'SaaS architecture consulting'
        ),
        '.'
      ),
    ],
    ctaHeading: 'Planning an AWS SaaS foundation?',
    ctaDescription:
      'Book a consultation and we can map the cloud architecture that fits your product stage.',
  }),
  article({
    title: 'How to Avoid a Costly SaaS Platform Rewrite',
    slug: 'avoid-costly-saas-platform-rewrite',
    description:
      'A founder-focused guide to avoiding expensive SaaS platform rewrites by spotting architecture risk, technical debt, and scaling bottlenecks early.',
    keywords:
      'avoid SaaS platform rewrite, SaaS technical debt, SaaS scalability checklist, startup architecture risk',
    categories: ['saas', 'technical debt'],
    content: [
      paragraph(
        'A rewrite rarely starts as a single bad decision. It usually starts as many small shortcuts that were reasonable at the time but never got revisited as the product grew.'
      ),
      heading(2, 'The warning signs appear early'),
      list([
        'Every new feature requires touching unrelated parts of the codebase.',
        'Performance problems are solved with one-off fixes instead of clearer boundaries.',
        'Data models no longer match the product workflow.',
        'Background jobs, integrations, and reporting keep breaking core user flows.',
        'The team is afraid to change important parts of the system.',
      ]),
      heading(2, 'Separate debt from normal startup speed'),
      paragraph(
        'Not every shortcut is dangerous. Early-stage products need speed. The risky shortcuts are the ones that hide important product assumptions: tenancy, permissions, billing, data ownership, auditability, and integration flow.'
      ),
      heading(2, 'Create upgrade paths before you need them'),
      paragraph(
        'You do not need enterprise architecture on day one, but you do need a path. That might mean clear module boundaries, a migration-friendly data model, infrastructure as code, and background jobs that can move out of the main request path.'
      ),
      heading(2, 'Use refactoring windows deliberately'),
      paragraph(
        'The best time to reduce architectural risk is usually after a product signal becomes real but before scale turns the problem into an emergency. Small, planned refactors are cheaper than a full rewrite under customer pressure.'
      ),
      heading(2, 'A practical founder checklist'),
      list([
        'Can we explain the system boundaries in plain language?',
        'Can one tenant or workflow overload the whole platform?',
        'Can we add AI, reporting, or integrations without reshaping the core app?',
        'Do we have enough observability to know where failures come from?',
        'Is the next major growth step blocked by the current architecture?',
      ]),
      paragraph(
        'If AI is part of the next growth step, review ',
        link(
          '/services/ai-saas-development-integration-services/',
          'AI SaaS development and integration services'
        ),
        '. If the core platform needs a broader architecture review, start with ',
        link(
          '/services/saas-architecture-consultant-for-startups/',
          'SaaS architecture consulting'
        ),
        '.'
      ),
    ],
    ctaHeading: 'Worried your SaaS foundation will not scale?',
    ctaDescription:
      'Book a consultation and we can review the architecture risks before they become rewrite-sized.',
  }),
];

async function request(path, options = {}) {
  const response = await fetch(`${STRAPI_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${STRAPI_WRITE_TOKEN}`,
      ...(options.headers || {}),
    },
  });

  const body = await response.text();
  let json;
  try {
    json = body ? JSON.parse(body) : null;
  } catch {
    json = body;
  }

  if (!response.ok) {
    throw new Error(`${options.method || 'GET'} ${path} failed: ${response.status} ${JSON.stringify(json)}`);
  }

  return json;
}

async function mcpRequest(method, params) {
  const response = await fetch(STRAPI_MCP_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      Authorization: STRAPI_MCP_AUTHORIZATION,
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: Date.now(),
      method,
      params,
    }),
  });

  const body = await response.text();
  const dataLine = body.split('\n').find((line) => line.startsWith('data: '));
  const json = dataLine ? JSON.parse(dataLine.slice(6)) : JSON.parse(body);

  if (!response.ok || json.error) {
    throw new Error(
      `${method} failed: ${response.status} ${JSON.stringify(json.error || json)}`
    );
  }

  return json.result;
}

async function mcpTool(name, args) {
  const result = await mcpRequest('tools/call', {
    name,
    arguments: args,
  });

  const textResult = result?.content?.find((item) => item.type === 'text')?.text;
  return textResult ? JSON.parse(textResult) : result;
}

async function findBySlug(contentType, slug) {
  if (useMcp) {
    const singular = contentType.replace(/ies$/, 'y').replace(/s$/, '');
    const response = await mcpTool(`list_${singular}`, {
      filters: { slug: { $eq: slug } },
      pageSize: 1,
      locale: 'en',
    });
    return response?.results?.[0] || null;
  }

  const params = new URLSearchParams();
  params.set('filters[slug][$eq]', slug);
  params.set('pagination[pageSize]', '1');
  const response = await request(`/api/${contentType}?${params.toString()}`);
  return Array.isArray(response?.data) ? response.data[0] : null;
}

async function findCategoryByName(name) {
  if (useMcp) {
    const response = await mcpTool('list_category', {
      filters: { name: { $eq: name } },
      pageSize: 1,
    });
    return response?.results?.[0] || null;
  }

  const params = new URLSearchParams();
  params.set('filters[name][$eq]', name);
  params.set('pagination[pageSize]', '1');
  const response = await request(`/api/categories?${params.toString()}`);
  return Array.isArray(response?.data) ? response.data[0] : null;
}

async function upsertCategory(name) {
  const existing = await findCategoryByName(name);
  if (existing) return existing.documentId || existing.id;

  if (useMcp) {
    const created = await mcpTool('create_category', {
      data: { name },
    });
    return created.documentId || created.data?.documentId || created.id || created.data?.id;
  }

  const created = await request('/api/categories', {
    method: 'POST',
    body: JSON.stringify({ data: { name } }),
  });

  return created.data.documentId || created.data.id;
}

async function upsert(contentType, slug, data) {
  const existing = await findBySlug(contentType, slug);
  const body = JSON.stringify({ data });

  if (useMcp) {
    const singular = contentType.replace(/ies$/, 'y').replace(/s$/, '');
    const { publishedAt, ...mcpData } = data;

    if (existing) {
      const documentId = existing.documentId;
      await mcpTool(`update_${singular}`, {
        documentId,
        data: mcpData,
        locale: 'en',
      });
      if (singular === 'page' || singular === 'article') {
        await mcpTool(`publish_${singular}`, { documentId, locale: 'en' });
      }
      console.log(`Updated ${contentType}: ${slug}`);
      return;
    }

    const created = await mcpTool(`create_${singular}`, {
      data: mcpData,
      locale: 'en',
    });
    const documentId = created.documentId || created.data?.documentId;
    if (documentId && (singular === 'page' || singular === 'article')) {
      await mcpTool(`publish_${singular}`, { documentId, locale: 'en' });
    }
    console.log(`Created ${contentType}: ${slug}`);
    return;
  }

  if (existing) {
    const id = existing.documentId || existing.id;
    await request(`/api/${contentType}/${id}`, {
      method: 'PUT',
      body,
    });
    console.log(`Updated ${contentType}: ${slug}`);
    return;
  }

  await request(`/api/${contentType}`, {
    method: 'POST',
    body,
  });
  console.log(`Created ${contentType}: ${slug}`);
}

for (const page of pages) {
  await upsert('pages', page.slug, page);
}

for (const item of articles) {
  const categoryIds = [];
  for (const name of item.categoryNames) {
    categoryIds.push(await upsertCategory(name));
  }

  const { categoryNames, ...articleData } = item;
  await upsert('articles', item.slug, {
    ...articleData,
    categories: useMcp ? { set: categoryIds } : categoryIds,
  });
}

console.log('SEO content upsert complete.');
