// pages/api/sitemap.xml.ts

import { NextApiRequest, NextApiResponse } from 'next';

const BASE_URL = process.env.NEXTAUTH_URL;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Static pages
  const staticPaths = [
    '/',
    '/about-us',
    '/privacy-policy',
    '/terms-and-conditions',
    '/faq',
    '/contact-us',
    '/auth/login',
    '/auth/register',
  ];

  const allPaths = [...staticPaths];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths
  .map(
    (path) => `
  <url>
    <loc>${BASE_URL}${path}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
`
  )
  .join('')}
</urlset>`;

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();
}
