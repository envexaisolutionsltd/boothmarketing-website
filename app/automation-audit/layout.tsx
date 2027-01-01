import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free Growth Audit | Booth Marketing',
  description: 'Request a free growth audit to identify improvements in your website, enquiry journey and business systems.',
  alternates: { canonical: '/automation-audit' },
}

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) { return children }
