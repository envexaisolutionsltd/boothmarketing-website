import { createRequire } from 'node:module'
const maintenance = createRequire(import.meta.url)('./lib/maintenance-config.json')
// Only the explicitly named Vercel preview branch (or a local development run) may show the design.
// No production environment can be opened by this setting.
const designPreview = process.env.VERCEL_ENV === 'preview' && ['redesign/booth-infrastructure','content/buyer-focused-messaging','content/streamlined-buyer-journey','redesign/brand-growth-2027','seo/website-enquiry-guide'].includes(process.env.VERCEL_GIT_COMMIT_REF ?? '')
const localPreview = process.env.NODE_ENV === 'development' && process.env.BOOTH_LOCAL_DESIGN_PREVIEW === 'true'

/** @type {import('next').NextConfig} */
const nextConfig={
  poweredByHeader:false,
  env:{ NEXT_PUBLIC_BOOTH_PREVIEW: (designPreview || localPreview) ? 'true' : 'false' },
  images:{
    unoptimized:true
  },
  async redirects(){
    // Redirects run before middleware. Pause them so every URL is gated.
    if (maintenance.enabled && !designPreview && !localPreview) return []
    return [
      {source:'/website-audit',destination:'/automation-audit',permanent:true},
      {source:'/automation',destination:'/what-we-automate',permanent:true},
      {source:'/automation-landing',destination:'/',permanent:true},
      {source:'/v2',destination:'/',permanent:true},
      {source:'/prototypes',destination:'/#workflow-demo',permanent:true},
      {source:'/about',destination:'/how-it-works#about',permanent:true},
    ]
  },
  async headers(){
    return [{source:'/:path*',headers:[
      {key:'X-Content-Type-Options',value:'nosniff'},
      {key:'X-Frame-Options',value:'DENY'},
      {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
      {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=(), payment=()'},
      {key:'Cross-Origin-Opener-Policy',value:'same-origin'},
      {key:'Strict-Transport-Security',value:'max-age=31536000; includeSubDomains'},
      {key:'Content-Security-Policy',value:`default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; img-src 'self' data: blob:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'${process.env.NODE_ENV==='development'?" 'unsafe-eval'":""}; script-src-attr 'none'; connect-src 'self'${process.env.NODE_ENV==='development'?" ws: wss:":""}; upgrade-insecure-requests`}
    ]}, ...['/admin/:path*','/api/admin/:path*'].map(source=>({source,headers:[
      {key:'Cache-Control',value:'private, no-store, max-age=0'},
      {key:'X-Robots-Tag',value:'noindex, nofollow'}
    ]}))]
  }
}
export default nextConfig
