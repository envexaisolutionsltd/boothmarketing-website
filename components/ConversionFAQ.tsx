import { questions } from '@/lib/conversion-faq'

export default function ConversionFAQ({ compact = false }: { compact?: boolean }) {
  return <div className="bs-faq">{(compact ? questions.slice(0, 4) : questions).map(([q, a]) =>
    <details key={q}><summary>{q}</summary><p>{a}</p></details>
  )}</div>
}
