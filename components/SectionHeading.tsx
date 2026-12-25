export default function SectionHeading({ label, title, copy }: { label: string; title: string; copy?: string }) {
  return <div className="bs-heading"><p className="bs-label">{label}</p><h2>{title}</h2>{copy && <p className="bs-copy">{copy}</p>}</div>
}
