import fs from 'node:fs'

const read = (path) => fs.readFileSync(path, 'utf8')
const urls = read('lib/public-urls.ts')
const sitemap = read('app/sitemap.ts')
const llms = read('app/llms.txt/route.ts')
const agentInfo = read('app/agent-info/page.tsx')

const required = [
  'https://www.boothmarketing.co.uk',
  'whatWeAutomate',
  'prototypes',
  'automationAudit',
  'agentInfo',
  'companyApi',
  'llms',
  'sitemap',
  'robots',
  'faq',
  'firstAutomationGuide',
  'websiteEnquiryGuide',
]
for (const value of required) {
  if (!urls.includes(value)) throw new Error(`Missing public URL contract: ${value}`)
}
if (!sitemap.includes("@/lib/public-urls")) throw new Error('Sitemap must use centralized public URLs')
if (!llms.includes("@/lib/public-urls")) throw new Error('llms.txt must use centralized public URLs')
if (!llms.includes("isAlpha ? 'noindex, nofollow' : 'index, follow'")) throw new Error('llms.txt must prevent alpha indexing while allowing production indexing')
if (!agentInfo.includes("host === 'alpha.boothmarketing.co.uk'")) throw new Error('Agent information metadata must detect the alpha host')
if (!agentInfo.includes('index: !isAlpha, follow: !isAlpha')) throw new Error('Agent information page metadata must be noindex on alpha and indexable on production')
if (!urls.includes('https://www.boothmarketing.co.uk')) throw new Error('Public URLs must use the production canonical origin')
if (!sitemap.includes('publicUrls.firstAutomationGuide') || !llms.includes('publicUrls.firstAutomationGuide')) throw new Error('Published guide must appear in discovery routes')
if (!read('middleware.ts').includes("'/guides/what-to-automate-first'")) throw new Error('Guide must be accessible through isolated preview')
if (!agentInfo.includes('/guides/what-to-automate-first') || !read('app/faq/page.tsx').includes('/guides/what-to-automate-first')) throw new Error('Guide must have useful internal links')
if (!sitemap.includes('publicUrls.websiteEnquiryGuide') || !llms.includes('publicUrls.websiteEnquiryGuide') || !urls.includes('publicUrls.websiteEnquiryGuide')) throw new Error('Website enquiry guide must appear in discovery routes')
for (const path of ['middleware.ts', 'app/websites/page.tsx', 'app/faq/page.tsx', 'app/agent-info/page.tsx', 'app/guides/what-to-automate-first/page.tsx']) {
  if (!read(path).includes('/guides/website-not-generating-enquiries')) throw new Error('Missing website enquiry guide link or preview access: ' + path)
}
if (!read('app/guides/website-not-generating-enquiries/page.tsx').includes("pageMetadata('/guides/website-not-generating-enquiries'")) throw new Error('Website enquiry guide needs canonical metadata')
console.log('Indexing/discovery contract checks passed.')
