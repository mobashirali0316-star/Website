import { FAQS, HOME_QA, SERVICES } from '../data/siteData.js'

export const SITE_URL = 'https://www.mobashirali.in'
export const PERSON_ID = `${SITE_URL}/#person`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const BUSINESS_ID = `${SITE_URL}/#service`

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`
export const DEFAULT_IMAGE_ALT =
  'Mobashir Ali: Technical SEO, GEO, and AEO for B2B SaaS, AI tools, and agencies'

export const HOME_TITLE = 'Mobashir Ali | Technical SEO, GEO & AEO for SaaS and Agencies'
export const HOME_DESCRIPTION =
  'Technical SEO, GEO, and AEO for B2B SaaS, AI tools, and agencies. Rank in Google and get cited in ChatGPT, Perplexity, and Google AI Overviews.'

export function canonicalFor(pathname = '/') {
  if (!pathname || pathname === '/') return `${SITE_URL}/`
  const clean = pathname.endsWith('/') && pathname !== '/' ? pathname.slice(0, -1) : pathname
  return `${SITE_URL}${clean}`
}

export function fullTitleFor(meta) {
  if (!meta) return HOME_TITLE
  if (meta.fullTitleOverride) return meta.fullTitleOverride
  if (meta.title) return `${meta.title} | Mobashir Ali`
  return HOME_TITLE
}

export const PAGE_META = {
  '/': {
    fullTitleOverride: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  '/services': {
    fullTitleOverride: 'Technical SEO, GEO & AEO Services | Mobashir Ali',
    description:
      'Technical SEO, AEO, and GEO services for B2B SaaS, AI tools, and agencies. Monthly plans from $600 to $1,000.',
  },
  '/portfolio': {
    title: 'Portfolio | Technical SEO, GEO & AEO Case Studies',
    description:
      'Selected Technical SEO, GEO, and AEO case studies by Mobashir Ali, featuring RentDivider and local SEO clinic work.',
  },
  '/portfolio/rentdivider-case-study': {
    title: 'RentDivider Case Study | Technical SEO, GEO & AEO',
    description:
      'How RentDivider was built as a live product for roommate rent-splitting queries, with semantic HTML, structured data, and answer-first pages.',
  },
  '/about': {
    title: 'About | Technical SEO, GEO & AEO Specialist',
    description:
      'Meet Mobashir Ali, a Computer Science student and hands-on Technical SEO, GEO, and AEO specialist working with international SaaS founders and digital agencies.',
  },
  '/faq': {
    title: 'FAQ | SEO, GEO, AEO & Pricing',
    description:
      'Answers to common questions about Technical SEO, GEO, AEO, ChatGPT and Perplexity citation tracking, white-label agency partnerships, first 30 days, and pricing.',
  },
  '/contact': {
    title: 'Contact | Free 3-Point SEO & GEO Audit',
    description:
      'Send your website URL for a free 3-point Technical SEO, GEO, and AEO teardown or book a 15-minute call with Mobashir Ali.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy',
    description:
      'Privacy Policy explaining how Mobashir Ali handles contact form inquiries, consent-gated analytics, cookies, and data requests.',
  },
  '/terms': {
    title: 'Terms & Conditions',
    description:
      'Terms and Conditions governing use of the Mobashir Ali portfolio website, project collaborations, intellectual property, and external services.',
  },
  '/404': {
    title: '404: Page Not Found',
    description: 'The page you are looking for does not exist or has moved.',
    noIndex: true,
  },
}

export const PRERENDER_ROUTES = [
  '/',
  '/services',
  '/portfolio',
  '/portfolio/rentdivider-case-study',
  '/about',
  '/faq',
  '/contact',
  '/privacy-policy',
  '/terms',
]

export function getPageMeta(pathname) {
  return PAGE_META[pathname] || PAGE_META['/404']
}

export function personNode() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Mobashir Ali',
    url: `${SITE_URL}/`,
    email: 'mailto:ali@mobashirali.in',
    jobTitle: 'Technical SEO, GEO & AEO Specialist',
    sameAs: [
      'https://x.com/mobashir_ali_06',
      'https://www.linkedin.com/in/mobashir-ali-3ba4ba36a/',
      'https://github.com/mobashirali0316-star',
    ],
    knowsAbout: [
      'Technical SEO',
      'Generative Engine Optimization (GEO)',
      'Answer Engine Optimization (AEO)',
      'Structured Data and JSON-LD',
      'AI Search Visibility',
      'React and Static Web Architecture',
    ],
  }
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: 'Mobashir Ali',
    publisher: { '@id': PERSON_ID },
  }
}

export function professionalServiceNode() {
  return {
    '@type': 'ProfessionalService',
    '@id': BUSINESS_ID,
    name: 'Mobashir Ali | SEO, GEO & AEO Consulting',
    url: `${SITE_URL}/`,
    provider: { '@id': PERSON_ID },
    description:
      'Technical SEO, Generative Engine Optimization (GEO), and Answer Engine Optimization (AEO) for B2B SaaS, AI startups, and white-label digital agencies.',
  }
}

export function sitewideGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [personNode(), professionalServiceNode(), websiteNode()],
  }
}

export function faqPageJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function homeFaqJsonLd() {
  return faqPageJsonLd(HOME_QA)
}

export function faqRouteJsonLd() {
  return faqPageJsonLd(FAQS)
}

export function servicesJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': SERVICES.map((svc) => ({
      '@type': 'Service',
      '@id': `${SITE_URL}/services#${svc.id}`,
      name: svc.title,
      description: svc.heroSub,
      serviceType: svc.shortTitle,
      url: `${SITE_URL}/services#${svc.id}`,
      provider: { '@id': PERSON_ID },
      areaServed: 'Worldwide',
    })),
  }
}

export function caseStudyJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'RentDivider: Technical SEO, GEO & AEO Case Study',
    description:
      'Case study of RentDivider, a live product built for roommate rent-splitting queries with semantic HTML, structured data, and answer-first pages.',
    url: `${SITE_URL}/portfolio/rentdivider-case-study`,
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
    mainEntityOfPage: `${SITE_URL}/portfolio/rentdivider-case-study`,
  }
}

export function jsonLdForRoute(pathname) {
  if (pathname === '/') return [{ id: 'home-faq-jsonld', data: homeFaqJsonLd() }]
  if (pathname === '/faq') return [{ id: 'faq-page-jsonld', data: faqRouteJsonLd() }]
  if (pathname === '/services') return [{ id: 'services-jsonld', data: servicesJsonLd() }]
  if (pathname === '/portfolio/rentdivider-case-study') {
    return [{ id: 'case-study-jsonld', data: caseStudyJsonLd() }]
  }
  return []
}
