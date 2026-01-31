---
name: nextjs-seo
description: |
  Comprehensive Next.js SEO optimization skill for App Router (Next.js 14/15/16+).
  Use this skill when:
  - Creating or optimizing SEO for Next.js applications
  - Setting up metadata, Open Graph, Twitter Cards
  - Generating sitemap.xml and robots.txt
  - Implementing structured data (JSON-LD/Schema.org)
  - Optimizing Core Web Vitals and performance
  - Setting up dynamic metadata with generateMetadata
  - Configuring canonical URLs and handling duplicate content
  - Implementing internationalization (i18n) SEO
  Triggers: "Next.js SEO", "metadata API", "sitemap", "robots.txt", "structured data", "Open Graph", "generateMetadata"
---

# Next.js SEO Skill

Comprehensive SEO optimization for Next.js App Router applications.

## Quick Reference

### File Structure

```
app/
├── layout.tsx          # Root metadata (metadataBase, title.template)
├── page.tsx            # Homepage metadata + structured data
├── sitemap.ts          # Dynamic sitemap generation
├── robots.ts           # Crawler configuration
├── manifest.ts         # PWA manifest (optional)
├── opengraph-image.tsx # Dynamic OG image generation
├── twitter-image.tsx   # Dynamic Twitter image
├── icon.tsx            # Dynamic favicon
└── [dynamic]/
    └── page.tsx        # Use generateMetadata for dynamic pages
```

## Core Implementation

### 1. Root Layout Metadata

```typescript
// app/layout.tsx
import type { Metadata } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Site Name',
    template: '%s | Site Name',  // Dynamic pages inherit this
  },
  description: 'Your site description (150-160 chars optimal)',
  keywords: ['keyword1', 'keyword2'],
  authors: [{ name: 'Author Name' }],
  creator: 'Creator Name',
  publisher: 'Publisher Name',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Site Name',
    title: 'Site Name',
    description: 'Your site description',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Site preview image',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Site Name',
    description: 'Your site description',
    creator: '@username',
    images: ['/twitter-image.jpg'],
  },
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
  },
}
```

### 2. Dynamic Metadata (generateMetadata)

```typescript
// app/blog/[slug]/page.tsx
import type { Metadata, ResolvingMetadata } from 'next'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  
  // Optionally access parent metadata
  const previousImages = (await parent).openGraph?.images || []
  
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
        ...previousImages,
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  }
}
```

### 3. Sitemap Generation

```typescript
// app/sitemap.ts
import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]
  
  // Dynamic pages (fetch from DB/CMS)
  const posts = await getAllPosts()
  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.6,
  }))
  
  return [...staticPages, ...postPages]
}
```

### 4. Robots.txt

```typescript
// app/robots.ts
import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/private/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
```

### 5. Structured Data (JSON-LD)

```typescript
// components/structured-data.tsx
type JsonLdProps = {
  data: Record<string, unknown>
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

// Usage in page.tsx
import { JsonLd } from '@/components/structured-data'

export default function HomePage() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Company Name',
    url: 'https://example.com',
    logo: 'https://example.com/logo.png',
    sameAs: [
      'https://twitter.com/company',
      'https://linkedin.com/company/company',
    ],
  }
  
  return (
    <>
      <JsonLd data={organizationSchema} />
      {/* Page content */}
    </>
  )
}
```

## Common Schema Types

See `references/schema-examples.md` for complete examples of:
- Article/BlogPosting
- Product
- LocalBusiness
- FAQPage
- BreadcrumbList
- Person
- WebSite with SearchAction

## SEO Checklist

### Essential
- [ ] `metadataBase` set in root layout
- [ ] Unique `title` and `description` per page
- [ ] `canonical` URLs on all pages
- [ ] `sitemap.ts` generated and accessible
- [ ] `robots.ts` configured correctly
- [ ] Open Graph images (1200x630px)
- [ ] Twitter Card images

### Performance (Core Web Vitals)
- [ ] Use `next/image` with `alt` text
- [ ] Use `next/font` for fonts (eliminates CLS)
- [ ] Implement `priority` on above-fold images
- [ ] Use `loading="lazy"` for below-fold images

### Advanced
- [ ] Structured data (JSON-LD)
- [ ] Dynamic OG image generation
- [ ] Internationalization (hreflang)
- [ ] PWA manifest

## Common Mistakes

1. **Missing metadataBase** - OG images become relative URLs
2. **Duplicate titles** - Every page needs unique title
3. **Wrong canonical** - Must be absolute URL
4. **Blocking assets in robots.txt** - Don't block CSS/JS
5. **Missing alt text** - Required for image SEO

## Scripts

Run `scripts/generate-metadata.ts` to scaffold metadata for new pages.
Run `scripts/validate-seo.ts` to check SEO configuration.

## References

- `references/schema-examples.md` - Complete JSON-LD examples
- `references/metadata-fields.md` - All metadata API fields
- `references/image-optimization.md` - Image SEO best practices
