import type { Metadata, Viewport } from 'next'
import './globals.css'
import './studio.css'
import WebMCPTools from '@/components/WebMCPTools'
import { SITE_URL } from '@/lib/public-urls'
import { boothMarketingPublic } from '@/lib/public-company'

const TITLE = 'Conversion Websites & AI Automation for UK Service Businesses | Booth Marketing'
const DESCRIPTION = 'More enquiries. Less admin. Conversion-focused websites and intelligent workflows for growing UK service businesses.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL), robots: (process.env.NEXT_PUBLIC_BOOTH_PREVIEW === 'true' || process.env.VERCEL_ENV === 'preview') ? { index: false, follow: false } : undefined, title: TITLE, description: DESCRIPTION,
  icons: { icon: [{ url: '/booth-marketing-mark.svg', type: 'image/svg+xml', sizes: 'any' }], shortcut: '/booth-marketing-mark.svg', apple: '/booth-marketing-logo.png' },
}
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0d0c0c', colorScheme: 'dark' }
const organizationSchema={'@context':'https://schema.org','@type':'Organization',name:boothMarketingPublic.companyName,url:SITE_URL,logo:`${SITE_URL}/booth-marketing-logo.png`,description:DESCRIPTION}
const websiteSchema={'@context':'https://schema.org','@type':'WebSite',name:boothMarketingPublic.companyName,url:SITE_URL}
const serviceSchema={'@context':'https://schema.org','@type':'Service',name:'Websites and AI Automation for Business',provider:{'@type':'Organization',name:boothMarketingPublic.companyName,url:SITE_URL},serviceType:['Conversion Website Design','AI Automation','Business Process Automation','AI Workflow Automation','AI Automation Prototyping'],areaServed:'United Kingdom'}
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en-GB"><body>{children}{process.env.NEXT_PUBLIC_BOOTH_PREVIEW !== 'true' && <WebMCPTools/>}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organizationSchema)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(websiteSchema)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(serviceSchema)}}/></body></html>}
