import React from 'react'
import { Helmet } from 'react-helmet-async'

export default function SEO({ title, description, url, image }) {
  const site = 'https://www.angelkellogg.com'
  const metaTitle = title ? `${title} | Angel Kellogg` : 'Angel Kellogg'
  const metaDesc = description || 'Official site of Angel Kellogg.'
  const metaUrl = url ? `${site}${url}` : site
  const metaImage = image || '/favicon.svg'

  return (
    <Helmet>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDesc} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:url" content={metaUrl} />
      <meta property="og:image" content={metaImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={metaImage} />
      <link rel="canonical" href={metaUrl} />
    </Helmet>
  )
}