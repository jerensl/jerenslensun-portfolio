import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import runtimeCaching from 'next-pwa/cache.js'
import withPWA from 'next-pwa'
import withPlaiceholder from '@plaiceholder/next'
import withBundleAnalyzer from '@next/bundle-analyzer'

const contentImagesDir = fileURLToPath(
  new URL('../../packages/content-data/contents/images/', import.meta.url)
)
const rootImageVersions = Object.fromEntries(
  readdirSync(contentImagesDir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        /\.(avif|gif|jpe?g|png|svg|webp)$/i.test(entry.name)
    )
    .map((entry) => [
      entry.name,
      createHash('sha256')
        .update(readFileSync(path.join(contentImagesDir, entry.name)))
        .digest('hex')
        .slice(0, 12),
    ])
)

// eslint-disable-next-line import/no-anonymous-default-export
export default (phase, { defaultConfig }) => {
  /**
   * @type {import('next').NextConfig}
   */
  const nextConfig = {
    reactStrictMode: true,
    output: 'export',
    trailingSlash: true,
    env: {
      NEXT_PUBLIC_CONTENT_IMAGE_VERSIONS: JSON.stringify(rootImageVersions),
    },
    images: {
      formats: ['image/avif', 'image/webp'],
      loader: 'custom',
      loaderFile: './src/constant/images.ts',
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'ik.imagekit.io',
          pathname: '/jerensl/**',
        },
      ],
    },
    compiler: {
      removeConsole: process.env.NODE_ENV !== 'development',
    },
    turbopack: {
      // ...
    },
  }

  const plugins = [
    withPWA({
      dest: 'public',
      disable: process.env.NODE_ENV === 'development',
      register: true,
      skipWaiting: true,
      customWorkerDir: 'src/worker',
      runtimeCaching,
      cacheOnFrontEndNav: true,
      fallbacks: {
        document: '/offline.html',
      },
    }),
    withBundleAnalyzer({
      enabled: process.env.ANALYZE === 'true',
    }),
    withPlaiceholder,
  ]
  const config = plugins.reduce((acc, next) => next(acc), {
    ...nextConfig,
  })
  return config
}
