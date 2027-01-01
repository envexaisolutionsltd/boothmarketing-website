import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'How Booth Marketing Works | Booth Marketing',
  description: 'See how Booth Marketing diagnoses, prioritises, prototypes and builds conversion websites and useful AI automation around real business processes.',
  alternates: { canonical: '/how-it-works' },
  openGraph: {
    title: 'How Booth Marketing Works | Booth Marketing',
    description: 'See how Booth Marketing diagnoses, prioritises, prototypes and builds conversion websites and useful AI automation around real business processes.',
    url: '/how-it-works',
  },
}

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
