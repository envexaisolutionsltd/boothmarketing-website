import type { Metadata } from 'next'
export const metadata: Metadata = {
 title: 'CRM | Booth Marketing',
 description: 'Private Booth Marketing workspace.',
 robots: {index:false,follow:false},
}
export default function Layout({children}:Readonly<{children:React.ReactNode}>){return children}
