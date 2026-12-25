'use client'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { trackConversion } from '@/lib/conversion-tracking'

export default function AuditLink({ children, className }: { children: ReactNode; className?: string }) {
  return <Link href="/automation-audit" className={className} onClick={() => trackConversion('audit_cta')}>{children}</Link>
}
