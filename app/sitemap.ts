import type { MetadataRoute } from 'next'
import maintenance from '@/lib/maintenance-config.json'
import { publicUrls } from '@/lib/public-urls'
const updated=new Date('2026-12-31T00:00:00.000Z')
export default function sitemap():MetadataRoute.Sitemap{
if (maintenance.enabled || process.env.NEXT_PUBLIC_BOOTH_PREVIEW === 'true') return []
return [
{url:publicUrls.home,lastModified:updated,changeFrequency:'weekly',priority:1},
{url:publicUrls.websites,lastModified:updated,changeFrequency:'monthly',priority:.9},
{url:publicUrls.work,lastModified:updated,changeFrequency:'monthly',priority:.7},
...['northstead-commercial-risk','graft-haus-gym','purple-door-leeds'].map(slug=>({url:publicUrls.work+'/'+slug,lastModified:updated,changeFrequency:'monthly' as const,priority:.5})),
{url:publicUrls.whatWeAutomate,lastModified:updated,changeFrequency:'monthly',priority:.9},
{url:publicUrls.automationAudit,lastModified:updated,changeFrequency:'monthly',priority:.95},
{url:publicUrls.howItWorks,lastModified:updated,changeFrequency:'monthly',priority:.8},
{url:publicUrls.faq,lastModified:updated,changeFrequency:'monthly',priority:.5},
{url:publicUrls.firstAutomationGuide,changeFrequency:'monthly',priority:.5},
{url:publicUrls.websiteEnquiryGuide,lastModified:new Date('2027-01-01T00:00:00.000Z'),changeFrequency:'monthly',priority:.5},
{url:publicUrls.agentInfo,changeFrequency:'monthly',priority:.3},
{url:publicUrls.privacy,lastModified:updated,changeFrequency:'yearly',priority:.2},
{url:publicUrls.terms,lastModified:updated,changeFrequency:'yearly',priority:.2},
]}
