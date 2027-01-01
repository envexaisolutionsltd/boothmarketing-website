import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata("/book", "Book a conversation", "Book a conversation with Booth Marketing about your website, enquiries or business systems.", {index:false})

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) { return children }
