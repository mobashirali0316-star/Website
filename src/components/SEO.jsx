import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  DEFAULT_IMAGE_ALT,
  DEFAULT_OG_IMAGE,
  canonicalFor,
  fullTitleFor,
} from '../seo/site.js'

export default function SEO({
  title,
  description,
  fullTitleOverride,
  noIndex = false,
  jsonLd = null,
  jsonLdId = 'route-jsonld',
}) {
  const location = useLocation()
  const canonicalUrl = canonicalFor(location.pathname)

  useEffect(() => {
    const fullTitle = fullTitleFor({ title, fullTitleOverride })
    document.title = fullTitle

    const updateMetaTag = (property, value) => {
      let tag =
        document.querySelector(`meta[property="${property}"]`) ||
        document.querySelector(`meta[name="${property}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        if (property.startsWith('og:')) {
          tag.setAttribute('property', property)
        } else {
          tag.setAttribute('name', property)
        }
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', value)
    }

    updateMetaTag('description', description)
    updateMetaTag(
      'robots',
      noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    )

    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.setAttribute('href', canonicalUrl)

    updateMetaTag('og:title', fullTitle)
    updateMetaTag('og:description', description)
    updateMetaTag('og:url', canonicalUrl)
    updateMetaTag('og:type', 'website')
    updateMetaTag('og:image', DEFAULT_OG_IMAGE)
    updateMetaTag('og:image:alt', DEFAULT_IMAGE_ALT)
    updateMetaTag('twitter:card', 'summary_large_image')
    updateMetaTag('twitter:title', fullTitle)
    updateMetaTag('twitter:description', description)
    updateMetaTag('twitter:image', DEFAULT_OG_IMAGE)
    updateMetaTag('twitter:image:alt', DEFAULT_IMAGE_ALT)
  }, [title, fullTitleOverride, description, canonicalUrl, noIndex])

  useEffect(() => {
    if (!jsonLd) return undefined

    let script = document.getElementById(jsonLdId)
    if (!script) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = jsonLdId
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(jsonLd)

    return () => {
      const existing = document.getElementById(jsonLdId)
      if (existing) existing.remove()
    }
  }, [jsonLd, jsonLdId])

  return null
}
