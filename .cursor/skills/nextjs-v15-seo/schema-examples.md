# Schema.org / JSON-LD Examples for Next.js

Complete structured data examples for common use cases.

## Article / Blog Post

```typescript
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Article Title (max 110 chars)',
  description: 'Article description',
  image: [
    'https://example.com/image-1x1.jpg',
    'https://example.com/image-4x3.jpg',
    'https://example.com/image-16x9.jpg',
  ],
  datePublished: '2025-01-15T08:00:00+00:00',
  dateModified: '2025-01-20T09:00:00+00:00',
  author: {
    '@type': 'Person',
    name: 'Author Name',
    url: 'https://example.com/author/name',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Publisher Name',
    logo: {
      '@type': 'ImageObject',
      url: 'https://example.com/logo.png',
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://example.com/article-url',
  },
}
```

## BlogPosting (for blog articles)

```typescript
const blogPostSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Blog Post Title',
  description: 'A brief summary of the blog post',
  image: 'https://example.com/blog-image.jpg',
  datePublished: '2025-01-15',
  dateModified: '2025-01-20',
  author: {
    '@type': 'Person',
    name: 'Author Name',
  },
  keywords: 'nextjs, seo, web development',
  wordCount: 1500,
  articleBody: 'The full text of the article...',
}
```

## Product

```typescript
const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Product Name',
  image: [
    'https://example.com/product-1.jpg',
    'https://example.com/product-2.jpg',
  ],
  description: 'Product description',
  sku: 'SKU-12345',
  mpn: 'MPN-12345',
  brand: {
    '@type': 'Brand',
    name: 'Brand Name',
  },
  offers: {
    '@type': 'Offer',
    url: 'https://example.com/product',
    priceCurrency: 'USD',
    price: '99.99',
    priceValidUntil: '2025-12-31',
    availability: 'https://schema.org/InStock',
    seller: {
      '@type': 'Organization',
      name: 'Seller Name',
    },
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.5',
    reviewCount: '120',
  },
  review: {
    '@type': 'Review',
    reviewRating: {
      '@type': 'Rating',
      ratingValue: '5',
    },
    author: {
      '@type': 'Person',
      name: 'Reviewer Name',
    },
    reviewBody: 'Great product!',
  },
}
```

## LocalBusiness

```typescript
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://example.com',
  name: 'Business Name',
  description: 'Business description',
  url: 'https://example.com',
  telephone: '+1-555-555-5555',
  email: 'contact@example.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '123 Main Street',
    addressLocality: 'City',
    addressRegion: 'State',
    postalCode: '12345',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '40.7128',
    longitude: '-74.0060',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:00',
    },
  ],
  image: 'https://example.com/business-image.jpg',
  priceRange: '$$',
}
```

## FAQPage

```typescript
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is Next.js?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Next.js is a React framework for building full-stack web applications.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I optimize SEO in Next.js?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Use the Metadata API, generate sitemaps, implement structured data, and optimize Core Web Vitals.',
      },
    },
  ],
}
```

## BreadcrumbList

```typescript
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://example.com',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Blog',
      item: 'https://example.com/blog',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Article Title',
      item: 'https://example.com/blog/article-slug',
    },
  ],
}
```

## WebSite with SearchAction (Sitelinks Search Box)

```typescript
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Site Name',
  url: 'https://example.com',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: 'https://example.com/search?q={search_term_string}',
    },
    'query-input': 'required name=search_term_string',
  },
}
```

## Person

```typescript
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'John Doe',
  url: 'https://example.com/about',
  image: 'https://example.com/john-doe.jpg',
  jobTitle: 'Software Engineer',
  worksFor: {
    '@type': 'Organization',
    name: 'Company Name',
  },
  sameAs: [
    'https://twitter.com/johndoe',
    'https://linkedin.com/in/johndoe',
    'https://github.com/johndoe',
  ],
}
```

## Organization

```typescript
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Organization Name',
  url: 'https://example.com',
  logo: 'https://example.com/logo.png',
  description: 'Organization description',
  foundingDate: '2020',
  founders: [
    {
      '@type': 'Person',
      name: 'Founder Name',
    },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-555-555-5555',
    contactType: 'customer service',
    availableLanguage: ['English'],
  },
  sameAs: [
    'https://facebook.com/organization',
    'https://twitter.com/organization',
    'https://linkedin.com/company/organization',
  ],
}
```

## SoftwareApplication

```typescript
const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'App Name',
  operatingSystem: 'Web',
  applicationCategory: 'BusinessApplication',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '500',
  },
}
```

## Usage in Next.js

### JsonLd Component

```typescript
// components/json-ld.tsx
type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[]
}

export function JsonLd({ data }: JsonLdProps) {
  const jsonLdString = JSON.stringify(
    Array.isArray(data) ? data : data,
    null,
    process.env.NODE_ENV === 'development' ? 2 : 0
  )
  
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdString }}
    />
  )
}
```

### Multiple Schemas

```typescript
// app/blog/[slug]/page.tsx
export default function BlogPost({ post }) {
  const schemas = [
    articleSchema,
    breadcrumbSchema,
    websiteSchema,
  ]
  
  return (
    <>
      {schemas.map((schema, index) => (
        <JsonLd key={index} data={schema} />
      ))}
      {/* Page content */}
    </>
  )
}
```

## Testing Tools

- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Schema.org Validator](https://validator.schema.org/)
- [JSON-LD Playground](https://json-ld.org/playground/)
