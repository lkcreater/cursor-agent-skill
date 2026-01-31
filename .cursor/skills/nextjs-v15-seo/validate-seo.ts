#!/usr/bin/env node
/**
 * Validate SEO Configuration for Next.js App
 * 
 * Checks for common SEO issues and misconfigurations.
 * 
 * Usage:
 *   npx ts-node scripts/validate-seo.ts
 *   npx ts-node scripts/validate-seo.ts --fix
 */

import * as fs from 'fs'
import * as path from 'path'

interface ValidationResult {
  passed: boolean
  message: string
  severity: 'error' | 'warning' | 'info'
  file?: string
  fix?: string
}

const results: ValidationResult[] = []

function checkFileExists(filePath: string, description: string, severity: 'error' | 'warning' = 'error'): boolean {
  const exists = fs.existsSync(filePath)
  results.push({
    passed: exists,
    message: exists 
      ? `✓ ${description} found`
      : `✗ ${description} not found`,
    severity: exists ? 'info' : severity,
    file: filePath,
  })
  return exists
}

function checkFileContains(filePath: string, searchString: string, description: string): boolean {
  if (!fs.existsSync(filePath)) {
    return false
  }
  
  const content = fs.readFileSync(filePath, 'utf-8')
  const contains = content.includes(searchString)
  
  results.push({
    passed: contains,
    message: contains
      ? `✓ ${description}`
      : `✗ ${description}`,
    severity: contains ? 'info' : 'warning',
    file: filePath,
  })
  
  return contains
}

function validateAppDirectory(): void {
  console.log('\n📁 Checking app directory structure...\n')
  
  // Check for essential SEO files
  checkFileExists('app/layout.tsx', 'Root layout (app/layout.tsx)')
  checkFileExists('app/sitemap.ts', 'Sitemap (app/sitemap.ts)', 'warning')
  checkFileExists('app/robots.ts', 'Robots.txt (app/robots.ts)', 'warning')
  
  // Check for static alternatives
  if (!fs.existsSync('app/sitemap.ts')) {
    checkFileExists('app/sitemap.xml', 'Static sitemap (app/sitemap.xml)', 'warning')
  }
  if (!fs.existsSync('app/robots.ts')) {
    checkFileExists('app/robots.txt', 'Static robots.txt (app/robots.txt)', 'warning')
  }
  
  // Check for OG images
  checkFileExists('app/opengraph-image.jpg', 'OG image (opengraph-image.jpg)', 'warning')
  checkFileExists('app/opengraph-image.png', 'OG image (opengraph-image.png)', 'warning')
  checkFileExists('app/opengraph-image.tsx', 'Dynamic OG image (opengraph-image.tsx)', 'warning')
  
  // Check for favicon
  checkFileExists('app/favicon.ico', 'Favicon (app/favicon.ico)')
  checkFileExists('app/icon.png', 'Icon (app/icon.png)', 'warning')
  checkFileExists('app/apple-icon.png', 'Apple icon (app/apple-icon.png)', 'warning')
}

function validateRootLayout(): void {
  console.log('\n📝 Checking root layout metadata...\n')
  
  const layoutPath = 'app/layout.tsx'
  if (!fs.existsSync(layoutPath)) {
    results.push({
      passed: false,
      message: '✗ Cannot validate layout - file not found',
      severity: 'error',
      file: layoutPath,
    })
    return
  }
  
  const content = fs.readFileSync(layoutPath, 'utf-8')
  
  // Check for metadataBase
  checkFileContains(layoutPath, 'metadataBase', 'metadataBase is set (critical for OG images)')
  
  // Check for title template
  checkFileContains(layoutPath, 'template:', 'Title template is configured')
  
  // Check for description
  checkFileContains(layoutPath, 'description:', 'Description is set')
  
  // Check for Open Graph
  checkFileContains(layoutPath, 'openGraph:', 'Open Graph metadata is configured')
  
  // Check for Twitter Card
  checkFileContains(layoutPath, 'twitter:', 'Twitter Card metadata is configured')
  
  // Check for robots
  checkFileContains(layoutPath, 'robots:', 'Robots metadata is configured')
  
  // Check for canonical
  checkFileContains(layoutPath, 'canonical:', 'Canonical URL is configured')
}

function validateSitemap(): void {
  console.log('\n🗺️  Checking sitemap configuration...\n')
  
  const sitemapPath = 'app/sitemap.ts'
  if (!fs.existsSync(sitemapPath)) {
    if (!fs.existsSync('app/sitemap.xml')) {
      results.push({
        passed: false,
        message: '✗ No sitemap found - create app/sitemap.ts',
        severity: 'warning',
        fix: 'Run: npx ts-node scripts/generate-metadata.ts --type=sitemap',
      })
    }
    return
  }
  
  const content = fs.readFileSync(sitemapPath, 'utf-8')
  
  // Check for dynamic content
  checkFileContains(sitemapPath, 'async function', 'Sitemap supports dynamic content')
  
  // Check for proper typing
  checkFileContains(sitemapPath, 'MetadataRoute.Sitemap', 'Sitemap is properly typed')
  
  // Check for priority
  checkFileContains(sitemapPath, 'priority:', 'Sitemap includes priority')
  
  // Check for changeFrequency
  checkFileContains(sitemapPath, 'changeFrequency:', 'Sitemap includes changeFrequency')
}

function validateRobots(): void {
  console.log('\n🤖 Checking robots.txt configuration...\n')
  
  const robotsPath = 'app/robots.ts'
  if (!fs.existsSync(robotsPath)) {
    if (!fs.existsSync('app/robots.txt')) {
      results.push({
        passed: false,
        message: '✗ No robots.txt found - create app/robots.ts',
        severity: 'warning',
        fix: 'Run: npx ts-node scripts/generate-metadata.ts --type=robots',
      })
    }
    return
  }
  
  const content = fs.readFileSync(robotsPath, 'utf-8')
  
  // Check for sitemap reference
  checkFileContains(robotsPath, 'sitemap:', 'Robots.txt references sitemap')
  
  // Check for host
  checkFileContains(robotsPath, 'host:', 'Robots.txt includes host')
  
  // Check for disallow rules
  checkFileContains(robotsPath, 'disallow:', 'Robots.txt has disallow rules')
}

function validateNextConfig(): void {
  console.log('\n⚙️  Checking next.config...\n')
  
  const configPaths = ['next.config.js', 'next.config.mjs', 'next.config.ts']
  const configPath = configPaths.find(p => fs.existsSync(p))
  
  if (!configPath) {
    results.push({
      passed: true,
      message: '✓ No custom next.config found (using defaults)',
      severity: 'info',
    })
    return
  }
  
  const content = fs.readFileSync(configPath, 'utf-8')
  
  // Check for image optimization
  checkFileContains(configPath, 'images:', 'Image optimization is configured')
  
  // Check for redirects (SEO best practice)
  checkFileContains(configPath, 'redirects', 'Redirects are configured')
  
  // Check for headers (security & caching)
  checkFileContains(configPath, 'headers', 'Custom headers are configured')
}

function validateEnvVars(): void {
  console.log('\n🔐 Checking environment variables...\n')
  
  const envPaths = ['.env', '.env.local', '.env.production']
  const envPath = envPaths.find(p => fs.existsSync(p))
  
  if (envPath) {
    const content = fs.readFileSync(envPath, 'utf-8')
    
    const hasSiteUrl = content.includes('NEXT_PUBLIC_SITE_URL') || content.includes('SITE_URL')
    results.push({
      passed: hasSiteUrl,
      message: hasSiteUrl
        ? '✓ SITE_URL environment variable is set'
        : '✗ NEXT_PUBLIC_SITE_URL not found in environment',
      severity: hasSiteUrl ? 'info' : 'warning',
      fix: hasSiteUrl ? undefined : 'Add NEXT_PUBLIC_SITE_URL=https://yourdomain.com to .env',
    })
  } else {
    results.push({
      passed: false,
      message: '⚠ No .env file found',
      severity: 'warning',
      fix: 'Create .env.local with NEXT_PUBLIC_SITE_URL=https://yourdomain.com',
    })
  }
}

function printSummary(): void {
  console.log('\n' + '='.repeat(60))
  console.log('📊 SEO Validation Summary')
  console.log('='.repeat(60) + '\n')
  
  const errors = results.filter(r => !r.passed && r.severity === 'error')
  const warnings = results.filter(r => !r.passed && r.severity === 'warning')
  const passed = results.filter(r => r.passed)
  
  console.log(`✓ Passed: ${passed.length}`)
  console.log(`⚠ Warnings: ${warnings.length}`)
  console.log(`✗ Errors: ${errors.length}`)
  
  if (errors.length > 0) {
    console.log('\n🚨 Errors (must fix):')
    errors.forEach(e => {
      console.log(`  ${e.message}`)
      if (e.file) console.log(`    File: ${e.file}`)
      if (e.fix) console.log(`    Fix: ${e.fix}`)
    })
  }
  
  if (warnings.length > 0) {
    console.log('\n⚠️  Warnings (recommended):')
    warnings.forEach(w => {
      console.log(`  ${w.message}`)
      if (w.file) console.log(`    File: ${w.file}`)
      if (w.fix) console.log(`    Fix: ${w.fix}`)
    })
  }
  
  console.log('\n' + '='.repeat(60))
  
  if (errors.length === 0 && warnings.length === 0) {
    console.log('🎉 All SEO checks passed!')
  } else if (errors.length === 0) {
    console.log('✅ No critical issues. Consider addressing warnings.')
  } else {
    console.log('❌ Critical issues found. Please fix errors above.')
  }
  
  console.log('='.repeat(60) + '\n')
}

function main(): void {
  console.log('\n🔍 Next.js SEO Validator')
  console.log('=' .repeat(60))
  
  // Check if we're in a Next.js project
  if (!fs.existsSync('package.json')) {
    console.error('❌ Error: Not in a Next.js project directory')
    console.log('   Run this script from your project root.')
    process.exit(1)
  }
  
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf-8'))
  if (!packageJson.dependencies?.next && !packageJson.devDependencies?.next) {
    console.error('❌ Error: Next.js not found in dependencies')
    process.exit(1)
  }
  
  // Check for App Router
  if (!fs.existsSync('app')) {
    console.error('❌ Error: app/ directory not found')
    console.log('   This validator is for Next.js App Router projects.')
    process.exit(1)
  }
  
  // Run validations
  validateAppDirectory()
  validateRootLayout()
  validateSitemap()
  validateRobots()
  validateNextConfig()
  validateEnvVars()
  
  // Print summary
  printSummary()
  
  // Exit with error code if there are errors
  const errors = results.filter(r => !r.passed && r.severity === 'error')
  process.exit(errors.length > 0 ? 1 : 0)
}

main()
