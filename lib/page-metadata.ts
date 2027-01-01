import type { Metadata } from 'next'
import { SITE_URL } from './public-urls'

type PreviewImage={url:string;width:number;height:number;alt:string}
const brandImage:PreviewImage={url:'/growth-social.png',width:1200,height:630,alt:'Booth Marketing | More enquiries. Less admin.'}

export function pageMetadata(path:string,title:string,description:string,options:{image?:PreviewImage;index?:boolean}={}):Metadata {
 const image=options.image??brandImage
 const index=options.index!==false&&process.env.NEXT_PUBLIC_BOOTH_PREVIEW!=='true'&&process.env.VERCEL_ENV!=='preview'
 const fullTitle=title+' | Booth Marketing'
 const url=new URL(path,SITE_URL).toString()
 return {
  title:fullTitle,
  description,
  alternates:{canonical:url},
  robots:{index,follow:process.env.NEXT_PUBLIC_BOOTH_PREVIEW!=='true'&&process.env.VERCEL_ENV!=='preview'},
  openGraph:{title:fullTitle,description,url,siteName:'Booth Marketing',type:'website',locale:'en_GB',images:[{...image,url:new URL(image.url,SITE_URL).toString()}]},
  twitter:{card:'summary_large_image',title:fullTitle,description,images:[{url:new URL(image.url,SITE_URL).toString(),alt:image.alt}]},
 }
}
