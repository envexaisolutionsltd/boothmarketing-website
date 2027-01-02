'use client'

export default function ErrorPage({reset}: {error: Error & {digest?: string}; reset: () => void}) {
  return <main className="mx-auto flex min-h-[55vh] max-w-xl flex-col items-start justify-center gap-4 px-6 py-16">
    <h1 className="text-3xl font-semibold">Something went wrong</h1>
    <p className="leading-6">This page could not load. Please try again. If you were submitting a request, check its status before submitting again.</p>
    <button type="button" onClick={reset} className="min-h-11 rounded-xl border border-current px-5 py-3 font-semibold">Try again</button>
    <a href="/" className="underline">Return to the homepage</a>
  </main>
}
