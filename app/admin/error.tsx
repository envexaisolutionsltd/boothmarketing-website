'use client'

export default function AdminError({reset}: {error: Error & {digest?: string}; reset: () => void}) {
  return <main className="min-h-screen bg-[#090a0b] px-6 py-16 text-[#f4f4f3]">
    <section className="mx-auto max-w-xl">
      <h1 className="text-3xl font-semibold">CRM page unavailable</h1>
      <p className="mt-4 leading-6 text-[#aaa]">The private workspace could not load this page. Try again or return to the overview. If you were saving changes, check the record before retrying.</p>
      <div className="mt-6 flex flex-wrap items-center gap-4"><button type="button" onClick={reset} className="min-h-11 rounded-xl bg-[#efe3cf] px-5 py-3 font-semibold text-[#151515]">Try again</button><a href="/admin" className="underline">Return to overview</a></div>
    </section>
  </main>
}
