import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://discover-hidden-gems.vercel.app'
  const lastModified = new Date()

  return [
    {
      url: baseUrl, 
      lastModified
    }, 
    {
      url: `${baseUrl}/about`,
      lastModified
    }
  ]
}