# Image Optimization for SEO in Next.js

Best practices for optimizing images for SEO and performance.

## Using next/image

```typescript
import Image from 'next/image'

// Basic usage
<Image
  src="/hero.jpg"
  alt="Descriptive alt text for SEO"  // Required!
  width={1200}
  height={630}
/>

// Priority loading (above-fold images)
<Image
  src="/hero.jpg"
  alt="Hero image description"
  width={1200}
  height={630}
  priority  // Disables lazy loading, preloads image
/>

// Responsive images
<Image
  src="/banner.jpg"
  alt="Banner description"
  fill  // Makes image fill container
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  style={{ objectFit: 'cover' }}
/>

// With placeholder blur
<Image
  src="/photo.jpg"
  alt="Photo description"
  width={800}
  height={600}
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

## Alt Text Best Practices

### Good Alt Text
```typescript
// Descriptive and relevant
<Image alt="Golden retriever playing fetch in a sunny park" />

// For products
<Image alt="Nike Air Max 90 white sneakers - side view" />

// For icons with meaning
<Image alt="Download PDF document" />
```

### Bad Alt Text
```typescript
// Too generic
<Image alt="Image" />
<Image alt="Photo" />

// Keyword stuffing
<Image alt="best shoes buy shoes online cheap shoes sneakers" />

// File names
<Image alt="IMG_1234.jpg" />
```

### When to Use Empty Alt
```typescript
// Decorative images only
<Image alt="" aria-hidden="true" />
```

## Image Dimensions for SEO

### Open Graph Images
```
Recommended: 1200 x 630 pixels
Aspect ratio: 1.91:1
Max file size: 8MB (aim for < 200KB)
Format: JPEG or PNG
```

### Twitter Card Images
```
Summary card: 120 x 120 pixels (minimum)
Summary with large image: 300 x 157 pixels (minimum)
Recommended: 1200 x 628 pixels
Aspect ratio: 2:1
```

### Favicon Sizes
```
favicon.ico: 48x48 (or multi-size: 16, 32, 48)
icon.png: 32x32, 192x192, 512x512
apple-icon.png: 180x180
```

## Performance Optimization

### Lazy Loading
```typescript
// Default (lazy loaded)
<Image
  src="/below-fold.jpg"
  alt="Description"
  width={800}
  height={600}
  loading="lazy"  // Default behavior
/>

// Eager loading for critical images
<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={630}
  loading="eager"
  priority
/>
```

### Image Formats

Next.js automatically serves modern formats (WebP/AVIF) when supported.

```typescript
// next.config.js
module.exports = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
}
```

### Quality Settings

```typescript
<Image
  src="/photo.jpg"
  alt="High quality photo"
  width={1200}
  height={800}
  quality={85}  // Default is 75
/>
```

## Dynamic OG Image Generation

```typescript
// app/blog/[slug]/opengraph-image.tsx
import { ImageResponse } from 'next/og'
import { getPost } from '@/lib/posts'

export const runtime = 'edge'
export const alt = 'Blog post preview'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)
  
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#1a1a2e',
          padding: 40,
        }}
      >
        <div
          style={{
            fontSize: 60,
            fontWeight: 'bold',
            color: 'white',
            textAlign: 'center',
            marginBottom: 20,
          }}
        >
          {post.title}
        </div>
        <div
          style={{
            fontSize: 30,
            color: '#888',
          }}
        >
          {post.author} • {post.date}
        </div>
      </div>
    ),
    { ...size }
  )
}
```

## External Images Configuration

```typescript
// next.config.js
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '**.cloudinary.com',
      },
    ],
  },
}
```

## Responsive Images with sizes Attribute

```typescript
// Full-width hero
<Image
  src="/hero.jpg"
  alt="Hero"
  fill
  sizes="100vw"
/>

// Grid layout (3 columns on desktop)
<Image
  src="/card.jpg"
  alt="Card"
  fill
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
/>

// Sidebar image
<Image
  src="/sidebar.jpg"
  alt="Sidebar"
  fill
  sizes="(max-width: 768px) 100vw, 300px"
/>
```

## Image SEO Checklist

- [ ] All images have descriptive `alt` text
- [ ] Hero/above-fold images use `priority`
- [ ] Below-fold images use default lazy loading
- [ ] `sizes` attribute set for responsive images
- [ ] OG images are 1200x630px
- [ ] Twitter images are 1200x628px
- [ ] File names are descriptive (not IMG_1234.jpg)
- [ ] Images are compressed (< 200KB ideally)
- [ ] Using modern formats (WebP/AVIF via Next.js)
- [ ] External domains configured in next.config.js

## Image Sitemap

For large image-heavy sites, consider adding images to sitemap:

```typescript
// app/sitemap.ts
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://example.com/gallery',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
      // Note: Next.js sitemap doesn't natively support image sitemap
      // Use next-sitemap package for full image sitemap support
    },
  ]
}
```

## Avoiding CLS (Cumulative Layout Shift)

```typescript
// Always specify dimensions or use fill with container
<Image
  src="/photo.jpg"
  alt="Photo"
  width={800}   // Required for layout stability
  height={600}  // Required for layout stability
/>

// Or use fill with sized container
<div style={{ position: 'relative', width: '100%', aspectRatio: '16/9' }}>
  <Image
    src="/photo.jpg"
    alt="Photo"
    fill
    style={{ objectFit: 'cover' }}
  />
</div>
```
