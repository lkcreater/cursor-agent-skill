# Next.js Metadata API - Complete Field Reference

All available fields in the Metadata API for Next.js App Router.

## Basic Fields

```typescript
import type { Metadata } from 'next'

export const metadata: Metadata = {
  // Page title - required for SEO
  title: 'Page Title',
  // or with template
  title: {
    default: 'Default Title',
    template: '%s | Site Name',
    absolute: 'Absolute Title (ignores template)',
  },
  
  // Meta description - 150-160 chars optimal
  description: 'Page description for search results',
  
  // Keywords (less important for modern SEO but still used)
  keywords: ['keyword1', 'keyword2', 'keyword3'],
  // or as string
  keywords: 'keyword1, keyword2, keyword3',
  
  // Author information
  authors: [
    { name: 'Author Name' },
    { name: 'Author 2', url: 'https://author2.com' },
  ],
  creator: 'Creator Name',
  publisher: 'Publisher Name',
  
  // Application metadata
  applicationName: 'App Name',
  generator: 'Next.js',
  referrer: 'origin-when-cross-origin',
  
  // Color scheme
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  
  // Format detection (mobile)
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
}
```

## metadataBase

**Critical** - Sets base URL for relative metadata URLs.

```typescript
export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  // Now all relative URLs will be resolved against this
}
```

Without metadataBase, OG images like `/og.jpg` won't work on social platforms.

## Robots

```typescript
export const metadata: Metadata = {
  robots: {
    index: true,
    follow: true,
    nocache: false,
    
    // Google-specific
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,     // No limit
      'max-image-preview': 'large', // large | standard | none
      'max-snippet': -1,            // No limit
    },
  },
  
  // Or as string
  robots: 'index, follow',
  
  // No index
  robots: {
    index: false,
    follow: false,
  },
}
```

## Open Graph

```typescript
export const metadata: Metadata = {
  openGraph: {
    title: 'OG Title',
    description: 'OG Description',
    url: 'https://example.com/page',
    siteName: 'Site Name',
    locale: 'en_US',
    type: 'website', // website | article | book | profile | music.* | video.*
    
    images: [
      {
        url: '/og-image.jpg',       // or absolute URL
        secureUrl: 'https://...',   // HTTPS version
        width: 1200,
        height: 630,
        alt: 'Image description',
        type: 'image/jpeg',
      },
    ],
    
    // For articles
    type: 'article',
    publishedTime: '2025-01-15T00:00:00.000Z',
    modifiedTime: '2025-01-20T00:00:00.000Z',
    expirationTime: '2025-12-31T00:00:00.000Z',
    authors: ['Author 1', 'Author 2'],
    section: 'Technology',
    tags: ['nextjs', 'seo'],
    
    // For video content
    videos: [
      {
        url: 'https://example.com/video.mp4',
        secureUrl: 'https://example.com/video.mp4',
        type: 'video/mp4',
        width: 1920,
        height: 1080,
      },
    ],
    
    // For audio content
    audio: [
      {
        url: 'https://example.com/audio.mp3',
        secureUrl: 'https://example.com/audio.mp3',
        type: 'audio/mpeg',
      },
    ],
  },
}
```

## Twitter Card

```typescript
export const metadata: Metadata = {
  twitter: {
    card: 'summary_large_image', // summary | summary_large_image | app | player
    title: 'Twitter Title',
    description: 'Twitter Description',
    creator: '@username',
    creatorId: '1234567890',
    site: '@siteusername',
    siteId: '0987654321',
    
    images: [
      {
        url: '/twitter-image.jpg',
        alt: 'Image description',
      },
    ],
    
    // For app cards
    app: {
      name: 'App Name',
      id: {
        iphone: '123456789',
        ipad: '123456789',
        googleplay: 'com.example.app',
      },
      url: {
        iphone: 'https://...',
        ipad: 'https://...',
        googleplay: 'https://...',
      },
    },
    
    // For player cards
    players: [
      {
        playerUrl: 'https://example.com/player',
        streamUrl: 'https://example.com/stream.m3u8',
        width: 640,
        height: 360,
      },
    ],
  },
}
```

## Alternates (Canonical & i18n)

```typescript
export const metadata: Metadata = {
  alternates: {
    // Canonical URL - prevents duplicate content
    canonical: '/page',  // or absolute URL
    
    // Language alternatives
    languages: {
      'en-US': '/en-US/page',
      'de-DE': '/de-DE/page',
      'ja': '/ja/page',
      'x-default': '/page',
    },
    
    // Media alternatives
    media: {
      'only screen and (max-width: 600px)': '/mobile/page',
    },
    
    // Format alternatives
    types: {
      'application/rss+xml': '/feed.xml',
      'application/atom+xml': '/atom.xml',
    },
  },
}
```

## Icons

```typescript
export const metadata: Metadata = {
  icons: {
    icon: '/favicon.ico',
    
    // Multiple sizes
    icon: [
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    
    shortcut: '/shortcut-icon.png',
    
    apple: [
      { url: '/apple-icon.png' },
      { url: '/apple-icon-180.png', sizes: '180x180', type: 'image/png' },
    ],
    
    other: [
      {
        rel: 'mask-icon',
        url: '/safari-pinned-tab.svg',
        color: '#5bbad5',
      },
    ],
  },
}
```

## Manifest

```typescript
export const metadata: Metadata = {
  manifest: '/manifest.json',
  // or
  manifest: '/site.webmanifest',
}
```

## Verification

```typescript
export const metadata: Metadata = {
  verification: {
    google: 'google-verification-code',
    yandex: 'yandex-verification-code',
    yahoo: 'yahoo-verification-code',
    other: {
      'facebook-domain-verification': 'facebook-code',
      'msvalidate.01': 'bing-code',
    },
  },
}
```

## App Links

```typescript
export const metadata: Metadata = {
  appLinks: {
    ios: {
      url: 'https://example.com/ios',
      app_store_id: '123456789',
      app_name: 'iOS App',
    },
    android: {
      package: 'com.example.app',
      app_name: 'Android App',
    },
    web: {
      url: 'https://example.com',
      should_fallback: true,
    },
  },
}
```

## Archives & Assets

```typescript
export const metadata: Metadata = {
  archives: ['https://example.com/archives'],
  assets: ['https://example.com/assets'],
  bookmarks: ['https://example.com/bookmarks'],
  category: 'technology',
  classification: 'Business',
}
```

## Other / Custom Meta Tags

```typescript
export const metadata: Metadata = {
  other: {
    'custom-meta': 'custom-value',
    'fb:app_id': '123456789',
    'msapplication-TileColor': '#da532c',
  },
}
```

## generateMetadata Function

For dynamic metadata based on route params or data fetching:

```typescript
import type { Metadata, ResolvingMetadata } from 'next'

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { id } = await params
  
  // Fetch data
  const product = await fetch(`/api/products/${id}`).then(res => res.json())
  
  // Access parent metadata
  const previousImages = (await parent).openGraph?.images || []
  
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      images: [product.image, ...previousImages],
    },
  }
}
```

## File-based Metadata

Next.js also supports file-based metadata in `app/` directory:

| File | Output |
|------|--------|
| `favicon.ico` | `<link rel="icon">` |
| `icon.png` | `<link rel="icon">` |
| `icon.svg` | `<link rel="icon" type="image/svg+xml">` |
| `apple-icon.png` | `<link rel="apple-touch-icon">` |
| `opengraph-image.png` | `<meta property="og:image">` |
| `twitter-image.png` | `<meta name="twitter:image">` |
| `sitemap.xml` or `sitemap.ts` | Sitemap |
| `robots.txt` or `robots.ts` | robots.txt |
| `manifest.json` or `manifest.ts` | Web manifest |

### Dynamic Image Generation

```typescript
// app/opengraph-image.tsx
import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Site preview'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{
        fontSize: 48,
        background: 'white',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        Hello, World!
      </div>
    ),
    { ...size }
  )
}
```
