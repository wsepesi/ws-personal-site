import { SITE_URL, fullName, siteTitle } from '@/lib/content'

type StructuredDataProps =
  | { type: 'person' }
  | { type: 'website' }
  | {
      type: 'article'
      title: string
      description: string
      datePublished: string
      url: string
      image?: string
    }

const author = { '@type': 'Person', name: fullName, url: SITE_URL }

function getSchema(props: StructuredDataProps) {
  switch (props.type) {
    case 'person':
      return {
        ...author,
        jobTitle: 'Machine Learning Researcher and Engineer',
        sameAs: [
          'https://twitter.com/wsepesi',
          'https://github.com/wsepesi',
          'https://www.linkedin.com/in/william-sepesi/',
        ],
        alumniOf: {
          '@type': 'EducationalOrganization',
          name: 'Washington University in St. Louis',
          sameAs: 'https://wustl.edu',
        },
        worksFor: { '@type': 'Organization', name: 'Therap Services' },
      }
    case 'website':
      return {
        '@type': 'WebSite',
        name: siteTitle,
        url: SITE_URL,
        description: `${fullName}'s personal website - machine learning researcher and engineer.`,
        author,
      }
    case 'article':
      return {
        '@type': 'BlogPosting',
        headline: props.title,
        description: props.description,
        datePublished: props.datePublished,
        image: props.image,
        author,
        url: props.url,
        mainEntityOfPage: props.url,
      }
  }
}

export default function StructuredData(props: StructuredDataProps) {
  const schema = { '@context': 'https://schema.org', ...getSchema(props) }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape < so post text can't close the script tag
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  )
}
