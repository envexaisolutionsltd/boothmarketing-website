import type { Metadata, Viewport } from 'next'
import './globals.css'
import './studio.css'
import WebMCPTools from '@/components/WebMCPTools'
import { boothMarketingPublic } from '@/lib/public-company'

const SITE_URL = 'https://www.boothmarketing.co.uk'
const TITLE = 'Conversion Websites & AI Automation for UK Service Businesses | Booth Marketing'
const DESCRIPTION = 'More enquiries. Less admin. Conversion-focused websites and intelligent workflows for growing UK service businesses.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL), robots: process.env.NEXT_PUBLIC_BOOTH_PREVIEW === 'true' ? { index: false, follow: false } : undefined, title: TITLE, description: DESCRIPTION, 
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL, siteName: 'Booth Marketing', type: 'website', images: [{ url: '/growth-social.png', width:1200, height:630, alt: 'Booth Marketing | More enquiries. Less admin.' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/growth-social.png'] },
  icons: { icon: [{ url: '/booth-marketing-mark.svg', type: 'image/svg+xml', sizes: 'any' }], shortcut: '/booth-marketing-mark.svg', apple: '/booth-marketing-logo.png' },
}
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0d0c0c', colorScheme: 'dark' }
const organizationSchema={'@context':'https://schema.org','@type':'Organization',name:boothMarketingPublic.companyName,url:SITE_URL,logo:`${SITE_URL}/booth-marketing-logo.png`,description:DESCRIPTION}
const websiteSchema={'@context':'https://schema.org','@type':'WebSite',name:boothMarketingPublic.companyName,url:SITE_URL}
const serviceSchema={'@context':'https://schema.org','@type':'Service',name:'Websites and AI Automation for Business',provider:{'@type':'Organization',name:boothMarketingPublic.companyName,url:SITE_URL},serviceType:['Conversion Website Design','AI Automation','Business Process Automation','AI Workflow Automation','AI Automation Prototyping'],areaServed:'United Kingdom'}
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en-GB"><body>{children}{process.env.NEXT_PUBLIC_BOOTH_PREVIEW !== 'true' && <WebMCPTools/>}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organizationSchema)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(websiteSchema)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(serviceSchema)}}/></body></html>}
