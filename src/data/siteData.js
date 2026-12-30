export const SERVICES = [
  {
    id: 'technical-seo',
    index: '01',
    ghost: 'TECHNICAL SEO',
    title: 'Technical SEO & Site Architecture',
    shortTitle: 'Technical SEO',
    line: 'Fixing crawl blocks, broken canonicals, thin metadata, Core Web Vitals, internal linking, and Search Console indexing issues directly in code.',
    image: '/services/web-systems.webp',
    imageFallback: '/services/web-systems.jpg',
    imageWidth: 896,
    imageHeight: 1200,
    heroClaim: 'Clean crawl architecture, shipped in code.',
    heroSub:
      'Fixing crawl blocks, broken canonicals, thin metadata, Core Web Vitals, internal linking, and Search Console indexing issues directly in your codebase.',
    specs: [
      {
        code: '01',
        title: 'Crawlability & indexing',
        detail:
          'Resolving robots.txt mistakes, sitemap mismatches, redirect chains, soft 404s, and duplicate URLs in Google Search Console.',
      },
      {
        code: '02',
        title: 'Canonicals & metadata',
        detail:
          'Unique titles, descriptions, Open Graph tags, and clean canonical tags on every commercial, guide, and product page.',
      },
      {
        code: '03',
        title: 'Speed & internal linking',
        detail:
          'Trimming unnecessary frontend weight, improving Core Web Vitals, and building clear internal link paths to revenue pages.',
      },
    ],
    highlights: [
      { value: 'Indexing', label: 'Clean sitemaps and canonicals' },
      { value: 'Speed', label: 'Core Web Vitals in code' },
      { value: 'Architecture', label: 'Clear internal link structure' },
    ],
  },
  {
    id: 'geo-aeo',
    index: '02',
    ghost: 'AI SEARCH',
    title: 'GEO & AEO (AI Search Visibility)',
    shortTitle: 'GEO & AEO',
    line: 'Structuring pages, entities, JSON-LD schema, llms.txt, and answer-first copy so ChatGPT, Perplexity, Gemini, and Google AI Overviews cite your product.',
    image: '/services/automation.webp',
    imageFallback: '/services/automation.jpg',
    imageWidth: 896,
    imageHeight: 1200,
    heroClaim: 'Structured so AI answer engines can cite you.',
    heroSub:
      'Structuring pages, entities, Organization/FAQ/Product JSON-LD schema, llms.txt, and answer-first copy so ChatGPT, Perplexity, Gemini, and Google AI Overviews cite your product instead of competitors.',
    specs: [
      {
        code: '01',
        title: 'JSON-LD & entity clarity',
        detail:
          'Valid Person, Organization, Product, Service, and FAQPage structured data that connects your brand to what it sells.',
      },
      {
        code: '02',
        title: 'AI crawler access & llms.txt',
        detail:
          'Explicit robots.txt permissions for GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, and Google-Extended, plus a clean llms.txt index.',
      },
      {
        code: '03',
        title: 'Answer-first page structure',
        detail:
          'Rewriting key commercial and help pages so humans and LLMs get direct, factual answers without digging through fluff.',
      },
    ],
    highlights: [
      { value: 'JSON-LD', label: 'Valid structured data graphs' },
      { value: 'llms.txt', label: 'Crawler-ready site summary' },
      { value: 'Citations', label: 'ChatGPT, Perplexity & AI Overviews' },
    ],
  },
  {
    id: 'white-label-agencies',
    index: '03',
    ghost: 'AGENCY PARTNER',
    title: 'White-Label SEO, GEO & AEO for Agencies',
    shortTitle: 'White-Label Partner',
    line: 'Silent backend SEO, GEO, and AEO implementation for US, UK, and EU web design, Webflow, branding, and paid-ads agencies.',
    image: '/services/voice-ai.webp',
    imageFallback: '/services/voice-ai.jpg',
    imageWidth: 896,
    imageHeight: 1200,
    heroClaim: 'Keep clients after launch without hiring in-house.',
    heroSub:
      'Built for US, UK, and EU web design, branding, and paid-ads agencies that want to retain clients after launch with technical SEO, GEO, and AEO delivery under your own brand.',
    specs: [
      {
        code: '01',
        title: 'Quiet backend execution',
        detail:
          'Direct implementation in React, Astro, Next.js, Webflow, or WordPress templates under your agency workflow and Slack.',
      },
      {
        code: '02',
        title: 'Launch-ready checklists',
        detail:
          'Pre-launch technical QA covering redirects, canonicals, sitemaps, schema, robots.txt, and analytics verification.',
      },
      {
        code: '03',
        title: 'Clear monthly reporting',
        detail:
          'Plain-English summaries covering shipped fixes, indexing health, ranking shifts, and AI citation checks you can forward directly.',
      },
    ],
    highlights: [
      { value: 'White-Label', label: 'Delivered under your brand' },
      { value: 'No Overhead', label: 'No full-time SEO hire needed' },
      { value: 'Flexible', label: 'Per-project or monthly retainer' },
    ],
  },
]

export const ENGAGEMENT_OPTIONS = [
  {
    name: 'Monthly Retainer',
    price: '$600 to $1,000/month',
    description:
      'Ongoing technical SEO, GEO and AEO implementation, key page optimization, and monthly AI citation and ranking reporting.',
    points: [
      'Technical SEO and Search Console fixes shipped directly',
      'JSON-LD schema, llms.txt, and AI crawler maintenance',
      'Answer-first updates to commercial and comparison pages',
      'Monthly baseline check across Google, ChatGPT, and Perplexity',
    ],
  },
  {
    name: 'White-Label Agency Partner',
    price: 'Custom per client',
    description:
      'Flexible per-project or monthly backend delivery under your agency brand for post-launch retention and technical builds.',
    points: [
      'Pre-launch technical SEO and schema QA for client sites',
      'Ongoing GEO and AEO implementation under your agency name',
      'Clean documentation and reports ready for client review',
      'Direct collaboration with your designers and developers',
    ],
  },
]

export const PROJECTS = [
  {
    slug: 'rentdivider',
    name: 'RentDivider',
    type: 'FEATURED CASE STUDY',
    workTag: 'Product-Led SEO / GEO',
    group: 'featured',
    focusLabel: 'SEO, GEO & AEO',
    focusDesc: 'Own live product structured for search queries and AI answer engines',
    headline: 'Built from scratch for high-intent search and AI answer visibility.',
    problem:
      'People searching for how to split rent fairly by room size, windows, and private bathrooms hit bloated blogs or confusing spreadsheets instead of a fast, clear tool.',
    solution:
      'Designed and shipped RentDivider as a fast static web product with clean semantic HTML, targeted metadata, structured data, and direct answer formatting built for Google and AI answer engines.',
    description:
      'Live product built to capture high-intent roommate rent-splitting queries with clean semantic HTML, fast static load times, structured data, and direct answer formatting.',
    stack: ['Semantic HTML', 'Structured Data', 'Static React + Vite', 'Technical SEO'],
    url: 'https://rentdivider.com',
    linkText: 'rentdivider.com',
    imageWebp: '/portfolio/rentdivider.webp',
    imagePng: '/portfolio/rentdivider.png',
    imageWidth: 1024,
    imageHeight: 576,
    caseStudyPath: '/portfolio/rentdivider-case-study',
    featured: true,
  },
  {
    slug: 'vk-dental',
    name: 'VK Dental Care',
    type: 'LOCAL SEO CASE STUDY',
    workTag: 'Local SEO Build',
    group: 'local-seo',
    focusLabel: 'Structured Pages',
    focusDesc: 'Service page hierarchy, clean metadata, and React performance',
    headline: 'Structured treatment pages built for local search clarity.',
    problem:
      'Specialized dental practices need clear treatment page hierarchy, clean metadata, and fast mobile navigation so local patients and search engines understand every service.',
    solution:
      'Built a fast React and Tailwind site for Maxillofacial Surgery and Dental Implants in Bangalore with structured service sections, clean metadata, and direct appointment paths.',
    description:
      'Local SEO case study for Maxillofacial Surgery and Dental Implants in Bangalore, featuring structured service pages, clean metadata, and clear appointment paths.',
    stack: ['React', 'Tailwind CSS', 'Local SEO', 'Clean Metadata'],
    url: 'https://vk-dental-blue.vercel.app/',
    linkText: 'vk-dental-blue.vercel.app',
    imageWebp: '/portfolio/vk-dental.webp',
    imagePng: '/portfolio/vk-dental.png',
    imageWidth: 1024,
    imageHeight: 576,
    featured: false,
  },
  {
    slug: 'revive-dental',
    name: 'Revive Dental Clinic',
    type: 'LOCAL SEO CASE STUDY',
    workTag: 'Local SEO Build',
    group: 'local-seo',
    focusLabel: 'Service Architecture',
    focusDesc: 'Organized cosmetic service pages and clean mobile structure',
    headline: 'Local cosmetic clinic site structured for search and conversion.',
    problem:
      'Aesthetic dental clinics often rely on heavy template sites with unclear heading hierarchy and slow mobile loading.',
    solution:
      'Built a lightweight React portal for Revive Dental & Facial Cosmetic Clinic in Rajajinagar, Bengaluru with clean heading structure, compressed WebP assets, and direct inquiry flows.',
    description:
      'Local SEO case study for Revive Dental & Facial Cosmetic Clinic in Rajajinagar, Bengaluru, structured for clear service discovery and fast mobile load times.',
    stack: ['React', 'Tailwind CSS', 'Local SEO', 'WebP Performance'],
    url: 'https://revive-dental-hazel.vercel.app/',
    linkText: 'revive-dental-hazel.vercel.app',
    imageWebp: '/portfolio/revive-dental.webp',
    imagePng: '/portfolio/revive-dental.png',
    imageWidth: 1024,
    imageHeight: 576,
    featured: false,
  },
  {
    slug: 'kubek-dental',
    name: 'Kubek Family Dentistry',
    type: 'LOCAL SEO CASE STUDY',
    workTag: 'Astro + Local SEO',
    group: 'local-seo',
    focusLabel: 'Static Astro Build',
    focusDesc: 'Fast static HTML, patient resource guides, and local search setup',
    headline: 'Family dentistry site built on fast static Astro architecture.',
    problem:
      'Local dental patients searching on mobile need fast-loading pages, clear emergency inquiry routes, and structured patient information.',
    solution:
      'Implemented an Astro and Tailwind site for a Downtown Louisville clinic using static HTML output, structured service pages, and Markdown patient guides.',
    description:
      'Family and cosmetic dentistry site for a Downtown Louisville clinic built with static Astro speed, clean metadata, and structured patient guides for local search.',
    stack: ['Astro', 'Tailwind CSS', 'Markdown', 'Static SEO'],
    url: 'https://kubek-denral-care.vercel.app/',
    linkText: 'kubek-denral-care.vercel.app',
    imageWebp: '/portfolio/kubek-dental.webp',
    imagePng: '/portfolio/kubek-dental.jpg',
    imageWidth: 1264,
    imageHeight: 848,
    featured: false,
  },
]

export const HOME_QA = [
  {
    question: 'Who is Mobashir Ali?',
    answer:
      'Mobashir Ali is a Computer Science student in India who does Technical SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) for B2B SaaS companies and digital agencies.',
  },
  {
    question: 'What does a Technical SEO, GEO and AEO project include?',
    answer:
      'A Technical SEO, GEO and AEO project includes an audit, then technical fixes in the site\'s code, rewriting key pages to answer questions directly, and monthly checks of rankings and AI citations.',
  },
  {
    question: 'How much do your SEO services cost?',
    answer:
      'SEO services cost $600 to $1,000 per month, and you can start with a free 3-point audit of your site.',
  },
]

export const FAQS = [
  {
    question: 'What is the difference between SEO, GEO, and AEO?',
    answer:
      'Traditional SEO focuses on getting your pages crawled, indexed, and ranked in Google search results. AEO (Answer Engine Optimization) structures content and schema so your site gives clear, direct answers for featured snippets and Google AI Overviews. GEO (Generative Engine Optimization) helps AI tools like ChatGPT, Perplexity, and Gemini understand your brand entity and cite your pages when answering buyer questions.',
  },
  {
    question: 'How do you track whether my brand shows up in ChatGPT and Perplexity?',
    answer:
      'We build a fixed set of real buyer prompts relevant to your product category and test them consistently across ChatGPT, Perplexity, Gemini, and Google AI Overviews. Each month you get a straightforward log showing where you are cited, which URLs are referenced, which competitors appear instead, and what changed after each update.',
  },
  {
    question: 'Do you just send an audit PDF, or do you implement the fixes?',
    answer:
      'I implement the fixes directly whenever you give repo or CMS access. Instead of handing over a 60-page PDF that sits in Slack, I ship the technical SEO fixes, JSON-LD schema, robots.txt updates, llms.txt file, canonicals, internal links, and answer-first page edits myself.',
  },
  {
    question: 'Do you work white-label with web design or paid-ads agencies?',
    answer:
      'Yes. I work quietly behind the scenes for US, UK, and EU web design, Webflow, branding, and paid-ads agencies that want to offer technical SEO, GEO, and AEO to clients after launch without hiring a full-time in-house specialist.',
  },
  {
    question: 'What happens in the first 30 days of working together?',
    answer:
      'Week 1 covers the technical SEO audit and AI visibility baseline across Google, ChatGPT, and Perplexity. Weeks 2 and 3 focus on shipping technical fixes, JSON-LD schema, llms.txt, robots.txt updates, and internal linking. Week 4 covers answer-first rewrites of your priority commercial pages and setting up ongoing citation and ranking tracking.',
  },
  {
    question: 'How does pricing work?',
    answer:
      'Direct monthly retainers range from $600 to $1,000 per month depending on site size and scope, covering ongoing technical SEO, GEO/AEO implementation, page optimization, and monthly reporting. White-label agency partnerships are priced custom per client or per project.',
  },
]
