import type { MetadataRoute } from 'next'

// Do not advertise paused routes while maintenance mode is active.
export default function sitemap(): MetadataRoute.Sitemap {
  return []
}
