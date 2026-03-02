/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: process.env.SITE_URL || 'https://domain-placeholder.com',
    generateRobotsTxt: true,
    outDir: 'out',
    generateIndexSitemap: false,
};
