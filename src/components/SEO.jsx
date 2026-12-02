import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const DEFAULT_OG_IMAGE = 'https://www.mobashirali.in/og-image.jpg'

export default function SEO({ title, description, noIndex = false }) {
  const location = useLocation()
  const siteUrl = 'https://www.mobashirali.in'
  const canonicalUrl = `${siteUrl}${location.pathname}`

  useEffect(() => {
    const fullTitle = `${title} | Mobashir Ali`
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
    updateMetaTag('twitter:card', 'summary_large_image')
    updateMetaTag('twitter:title', fullTitle)
    updateMetaTag('twitter:description', description)
    updateMetaTag('twitter:image', DEFAULT_OG_IMAGE)
  }, [title, description, canonicalUrl, noIndex])

  return null
}
