export const GA_MEASUREMENT_ID = 'G-22STST04JX'
export const CONSENT_STORAGE_KEY = 'mobashirali_cookie_consent'

let gaLoaded = false

export function getConsentChoice() {
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY)
  } catch {
    return null
  }
}

export function loadGoogleAnalytics() {
  if (typeof window === 'undefined' || gaLoaded) return
  if (getConsentChoice() !== 'accepted') return

  window[`ga-disable-${GA_MEASUREMENT_ID}`] = false
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  script.id = 'ga4-consent-script'
  document.head.appendChild(script)

  window.gtag('js', new Date())
  window.gtag('config', GA_MEASUREMENT_ID, {
    anonymize_ip: true,
    send_page_view: true,
  })
  gaLoaded = true
}

export function setConsentChoice(choice) {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice)
  } catch {
    // ignore storage errors
  }

  if (choice === 'accepted') {
    loadGoogleAnalytics()
  } else if (typeof window !== 'undefined') {
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = true
    const existing = document.getElementById('ga4-consent-script')
    if (existing) existing.remove()
    gaLoaded = false
  }
}

export function trackPageView(path) {
  if (typeof window === 'undefined' || !gaLoaded || typeof window.gtag !== 'function') return
  if (getConsentChoice() !== 'accepted') return
  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  })
}
