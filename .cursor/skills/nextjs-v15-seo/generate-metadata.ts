#!/usr/bin/env node
/**
 * Generate Metadata Template for Next.js Pages
 * 
 * Usage:
 *   npx ts-node scripts/generate-metadata.ts --type=static --path=app/about
 *   npx ts-node scripts/generate-metadata.ts --type=dynamic --path=app/blog/[slug]
 */

import * as fs from 'fs'
import * as path from 'path'

interface TemplateOptions {
  type: 'static' | 'dynamic'
  pagePath: string
  title?: string
  description?: string
}

function generateStaticMetadata(options: TemplateOptions): string {
  const { title = 'Page Title', description = 'Page description' } = options
  
  return `import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '${title}',
  description: '${description}',
  alternates: {
    canonical: '/${options.pagePath.replace('app/', '')}',
  },
  openGraph: {
    title: '${title}',
    description: '${description}',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: '${title}',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '${title}',
    description: '${description}',
  },
}

export default function Page() {
  return (
    <main>
      <h1>${title}</h1>
      {/* Page content */}
    </main>
  )
}
`
}

function generateDynamicMetadata(options: TemplateOptions): string {
  // Extract dynamic segment name from path like [slug] or [id]
  const dynamicSegment = options.pagePath.match(/\[(\w+)\]/)?.[1] || 'slug'
  
  return `import type { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'

type Props = {
  params: Promise<{ ${dynamicSegment}: string }>
}

// Data fetching function - replace with your actual data source
async function getData(${dynamicSegment}: string) {
  // Example: fetch from API or database
  // const res = await fetch(\`https://api.example.com/items/\${${dynamicSegment}}\`)
  // return res.json()
  
  return {
    title: 'Item Title',
    description: 'Item description',
    image: '/item-image.jpg',
    publishedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    author: 'Author Name',
  }
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { ${dynamicSegment} } = await params
  const data = await getData(${dynamicSegment})
  
  if (!data) {
    return {}
  }
  
  // Optionally access parent metadata
  const previousImages = (await parent).openGraph?.images || []
  
  return {
    title: data.title,
    description: data.description,
    alternates: {
      canonical: \`/${options.pagePath.replace('app/', '').replace(`[${dynamicSegment}]`, `\${${dynamicSegment}}`)}\`,
    },
    openGraph: {
      title: data.title,
      description: data.description,
      type: 'article',
      publishedTime: data.publishedAt,
      modifiedTime: data.updatedAt,
      authors: [data.author],
      images: [
        {
          url: data.image,
          width: 1200,
          height: 630,
          alt: data.title,
        },
        ...previousImages,
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.description,
      images: [data.image],
    },
  }
}

export default async function Page({ params }: Props) {
  const { ${dynamicSegment} } = await params
  const data = await getData(${dynamicSegment})
  
  if (!data) {
    notFound()
  }
  
  return (
    <main>
      <article>
        <h1>{data.title}</h1>
        {/* Page content */}
      </article>
    </main>
  )
}
`
}

function generateRootLayout(): string {
  return `import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'
const SITE_NAME = 'Your Site Name'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: \`%s | \${SITE_NAME}\`,
  },
  description: 'Your site description - keep it under 160 characters',
  keywords: ['keyword1', 'keyword2', 'keyword3'],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  publisher: SITE_NAME,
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
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: 'Your site description',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: \`\${SITE_NAME} preview\`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: 'Your site description',
    creator: '@yourusername',
    images: ['/twitter-image.jpg'],
  },
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
`
}

function generateSitemap(): string {
  return `import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'

// Replace with your actual data fetching
async function getAllPosts() {
  // Example: fetch from database or CMS
  return [
    { slug: 'post-1', updatedAt: new Date() },
    { slug: 'post-2', updatedAt: new Date() },
  ]
}

async function getAllProducts() {
  // Example: fetch from database or CMS
  return [
    { slug: 'product-1', updatedAt: new Date() },
    { slug: 'product-2', updatedAt: new Date() },
  ]
}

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
      url: \`\${SITE_URL}/about\`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: \`\${SITE_URL}/contact\`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]

  // Dynamic pages - blog posts
  const posts = await getAllPosts()
  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: \`\${SITE_URL}/blog/\${post.slug}\`,
    lastModified: post.updatedAt,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }))

  // Dynamic pages - products
  const products = await getAllProducts()
  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: \`\${SITE_URL}/products/\${product.slug}\`,
    lastModified: product.updatedAt,
    changeFrequency: 'daily' as const,
    priority: 0.7,
  }))

  return [...staticPages, ...postPages, ...productPages]
}
`
}

function generateRobots(): string {
  return `import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/private/',
          '/_next/',
          '/static/',
        ],
      },
      // Block specific bots if needed
      // {
      //   userAgent: 'GPTBot',
      //   disallow: ['/'],
      // },
    ],
    sitemap: \`\${SITE_URL}/sitemap.xml\`,
    host: SITE_URL,
  }
}
`
}

// Main execution
function main() {
  const args = process.argv.slice(2)
  const typeArg = args.find(arg => arg.startsWith('--type='))
  const pathArg = args.find(arg => arg.startsWith('--path='))
  
  const type = typeArg?.split('=')[1] as 'static' | 'dynamic' | 'layout' | 'sitemap' | 'robots' | undefined
  const pagePath = pathArg?.split('=')[1]
  
  if (!type) {
    console.log(`
Next.js SEO Metadata Generator

Usage:
  npx ts-node generate-metadata.ts --type=<type> [--path=<path>]

Types:
  static   - Generate static page with metadata
  dynamic  - Generate dynamic page with generateMetadata
  layout   - Generate root layout with base metadata
  sitemap  - Generate sitemap.ts
  robots   - Generate robots.ts

Examples:
  npx ts-node generate-metadata.ts --type=static --path=app/about
  npx ts-node generate-metadata.ts --type=dynamic --path=app/blog/[slug]
  npx ts-node generate-metadata.ts --type=layout
  npx ts-node generate-metadata.ts --type=sitemap
  npx ts-node generate-metadata.ts --type=robots
`)
    return
  }
  
  let output: string
  
  switch (type) {
    case 'static':
      if (!pagePath) {
        console.error('Error: --path is required for static pages')
        return
      }
      output = generateStaticMetadata({ type, pagePath })
      console.log('// Static Page Template (page.tsx)')
      break
    case 'dynamic':
      if (!pagePath) {
        console.error('Error: --path is required for dynamic pages')
        return
      }
      output = generateDynamicMetadata({ type, pagePath })
      console.log('// Dynamic Page Template (page.tsx)')
      break
    case 'layout':
      output = generateRootLayout()
      console.log('// Root Layout Template (app/layout.tsx)')
      break
    case 'sitemap':
      output = generateSitemap()
      console.log('// Sitemap Template (app/sitemap.ts)')
      break
    case 'robots':
      output = generateRobots()
      console.log('// Robots Template (app/robots.ts)')
      break
    default:
      console.error(`Unknown type: ${type}`)
      return
  }
  
  console.log(output)
}

main()
