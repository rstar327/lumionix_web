/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://main.d27chn4kpnw0w3.amplifyapp.com',
  generateRobotsText: true,
  exclude: ['/api/*', '/admin/*', '/dashboard/*'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/dashboard/'],
      },
    ],
    additionalSitemaps: [
      'https://main.d27chn4kpnw0w3.amplifyapp.com/sitemap.xml',
    ],
  },
} 