import Image from 'next/image'

export const metadata = {
  title: 'Website Under Development | Booth Marketing',
  description: 'The Booth Marketing website is currently undergoing development. We will be back soon.',
  robots: { index: false, follow: false },
}

export default function MaintenancePage() {
  return (
    <main className="booth-public relative flex min-h-[100svh] flex-col overflow-hidden bg-[#080808] text-[#f3f3f3]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(217,47,60,.075), transparent 55%)' }} />
      <header className="relative z-10 w-full border-b border-[#212121]">
        <div className="mx-auto flex h-[88px] w-full max-w-[1200px] items-center px-[18px] sm:px-8">
          <Image src="/booth-marketing-logo.png" alt="Booth Marketing" width={160} height={64} priority className="h-auto w-[124px] object-contain sm:w-[148px]" />
        </div>
      </header>
      <section className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-[18px] py-20 sm:px-8">
        <div className="max-w-[880px]">
          <p className="booth-kicker mb-7 flex items-center gap-3">
            <span className="inline-block h-[6px] w-[6px] rounded-full bg-[#d92f3c]" />
            Website status / Development
          </p>
          <h1 className="booth-display max-w-[840px] text-[clamp(3rem,9vw,7.75rem)] leading-[.98] tracking-[-.055em]">
            Something better is <span className="text-[#d92f3c]">in the works.</span>
          </h1>
          <div className="mt-9 h-px w-full max-w-[680px] bg-[#242424]" />
          <h2 className="mt-8 text-[18px] font-normal tracking-[-.02em] text-[#f3f3f3] sm:text-[22px]">
            Our website is going through development.
          </h2>
          <p className="mt-4 max-w-[570px] text-[14px] leading-7 text-[#999] sm:text-[16px]">
            We are refining the Booth Marketing experience. The website is temporarily unavailable while we make improvements. Thank you for your patience.
          </p>
          <p className="mt-10 font-mono text-[10px] uppercase tracking-[.18em] text-[#676767]">
            Access temporarily restricted
          </p>
        </div>
      </section>
      <footer className="relative z-10 w-full border-t border-[#212121]">
        <div className="mx-auto flex min-h-[72px] w-full max-w-[1200px] flex-wrap items-center justify-between gap-3 px-[18px] py-5 text-[11px] text-[#777] sm:px-8">
          <span>© {new Date().getFullYear()} Booth Marketing</span>
          <span>Built with purpose. Back soon.</span>
        </div>
      </footer>
    </main>
  )
}
