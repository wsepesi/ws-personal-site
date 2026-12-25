import type { Metadata } from 'next'
import { SITE_URL, siteTitle } from '@/lib/content'

const DEFAULT_IMAGE = '/opengraph-image' // app/opengraph-image.tsx

type PageMetadata = {
  title: string
  description: string
  path: string
  keywords?: string[]
  socialTitle?: string
  image?: string
  publishedTime?: string // Set for posts
}

/**
 * Next merges metadata shallowly, so a page that sets `openGraph` or `alternates` loses the
 * layout's values. Building the whole object here keeps every page complete.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  socialTitle = `${title} | ${siteTitle}`,
  image = DEFAULT_IMAGE,
  publishedTime,
}: PageMetadata): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: socialTitle }]

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
      types: { 'application/rss+xml': '/rss.xml' },
    },
    openGraph: {
      title: socialTitle,
      description,
      url: `${SITE_URL}${path}`,
      siteName: siteTitle,
      images,
      ...(publishedTime ? { type: 'article', publishedTime } : { type: 'website' }),
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images,
    },
  }
}
