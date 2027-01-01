import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import { StudioButton, StudioPageHero } from '@/components/StudioSections'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/guides/what-to-automate-first', 'What should a small business automate first?', 'A practical guide for UK service businesses: identify repetitive work, estimate time saved, choose a workflow and test it before investing.')

export default function FirstAutomationGuide() {
  return <div className="booth-public booth-studio">
    <SiteHeader/>
    <main id="main-content">
      <StudioPageHero eyebrow="Business automation guide" title="What should a small business automate first?" description="Start with a repetitive process that has a clear owner, predictable inputs and a measurable cost. You do not need to automate your entire business."/>
      <article className="studio-section">
        <div className="studio-shell" style={{maxWidth:800}}>
          <div className="space-y-10 leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">1. Find the work that repeatedly holds people up</h2>
              <p>For one working week, ask your team to record each recurring task, how often it happens, how long it takes and what goes wrong. Look for work that repeats across customers, rather than a rare or unusually complicated job.</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>New enquiries that need to be copied from email into a spreadsheet or CRM.</li>
                <li>Quotes that need an owner and a follow-up reminder.</li>
                <li>Routine documents whose details need to be checked and entered into software.</li>
                <li>Common customer questions that staff answer using approved information.</li>
              </ul>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">2. Estimate the value before you build</h2>
              <p>Measure the time spent on the task today. Subtract the expected time for review, exceptions and maintenance. Compare that potential capacity saving with build cost and ongoing software charges.</p>
              <div className="studio-detail-card lean-solution">
                <h3 className="text-xl font-semibold">Illustrative example: enquiry logging</h3>
                <p>Suppose a team handles 30 enquiries each week and spends eight minutes recording and routing each one. That's four hours a week. If a tested workflow reduces that work to two minutes of human checking per enquiry, the potential time saving is three hours a week (before exceptions and maintenance).</p>
                <p>This is a hypothetical calculation, not a client result or guarantee. Time released is not automatically a cash saving.</p>
              </div>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">3. Decide whether AI is needed</h2>
              <p>Conventional automation is often sufficient when a form contains consistent fields and the next action is known. AI can be useful when the workflow needs to classify a free-text enquiry or prepare a draft. Keep decisions about unusual, sensitive or high-impact cases with your team.</p>
              <p>Before buying new software, check whether the tools you already use can solve the problem with their built-in features.</p>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">4. Pilot one workflow</h2>
              <p>Use sample information first, test missing and incorrect inputs, and decide who handles exceptions. Compare real processing time and error rates against your starting measurements before expanding the workflow.</p>
              <p>For a visual example, <Link className="underline" href="/#workflow-demo">try our interactive enquiry workflow simulation</Link>. You can also <Link className="underline" href="/what-we-automate">explore the types of business processes we help improve</Link>.</p>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">When not to automate yet</h2>
              <p>If your team cannot agree how the task should work, if the task rarely occurs, or if an existing feature already solves the issue, fix that first. Automation should support a sensible process, not multiply the problems in a broken one.</p>
              <p>See our <Link className="underline" href="/faq">answers about implementation, costs and safeguards</Link> or <Link className="underline" href="/guides/website-not-generating-enquiries">diagnose why your website is not generating enquiries</Link>, or learn <Link className="underline" href="/how-it-works">how we scope a project</Link>.</p>
            </section>
          </div>
        </div>
      </article>
      <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Not sure which task to start with?</h2><div><p>Tell us about the work your team repeats. Our free initial audit helps identify whether it is worth investigating further.</p><StudioButton href="/automation-audit">Request a free growth audit</StudioButton></div></div></section>
    </main>
    <SiteFooter/>
  </div>
}
