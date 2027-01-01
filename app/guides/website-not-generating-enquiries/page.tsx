import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import { StudioButton, StudioPageHero } from '@/components/StudioSections'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/guides/website-not-generating-enquiries', 'Why is my website not generating enquiries?', 'Diagnose low website enquiries with a practical checklist for UK service businesses: traffic, messaging, mobile usability, contact forms and follow-up.')

export default function WebsiteEnquiryGuide() {
  return <div className="booth-public booth-studio">
    <SiteHeader/>
    <main id="main-content">
      <StudioPageHero eyebrow="Website conversion guide" title="Why is my website not generating enquiries?" description="Before paying for a redesign, more advertising or new automation, find out where potential customers are dropping out of your enquiry journey."/>
      <article className="studio-section">
        <div className="studio-shell" style={{maxWidth:800}}>
          <div className="space-y-10 leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">Check whether the right people are finding you</h2>
              <p>A website cannot convert visitors it does not receive. Check how people arrive: search, referrals, social media or advertising. If you have access to Google Search Console, look at the searches and pages generating impressions and clicks. Compare those with the services and areas you genuinely serve.</p>
              <p>Low relevant traffic suggests an acquisition problem. If plenty of suitable visitors arrive but few contact you, investigate the page and enquiry process before spending more on traffic.</p>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">Make the offer clear to a new visitor</h2>
              <p>Ask someone unfamiliar with your business to open your main service page. Can they explain what you do, who you help, where you operate and what they should do next? A vague headline, unclear service descriptions or competing calls to action can make a suitable buyer hesitate.</p>
              <p>Use genuine examples, explain the next step and answer common questions about your process. Do not invent testimonials or promise outcomes you cannot substantiate. See our approach to <Link className="underline" href="/websites">buyer-focused conversion websites</Link>.</p>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">Test the enquiry journey on a phone</h2>
              <p>Open your website on a small screen and follow the same steps as a customer. Check that navigation works, contact details are easy to find, buttons are legible and forms can be completed without zooming. Submit a clearly labelled test enquiry using your own details, then verify that it reaches the right person or CRM and that the success message makes sense.</p>
              <p>Ask only for the information needed to respond. Make optional fields clear, explain what happens after submission and provide a way to recover when a field is incorrect.</p>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">Track what happens after an enquiry arrives</h2>
              <p>If messages arrive but appointments do not follow, the website might not be the main problem. Record the enquiry source, whether it was a suitable enquiry, who owns the response, when it was answered and whether a next step was agreed. Check for messages sitting unassigned in shared inboxes or quotes without follow-up dates.</p>
              <p>A simple workflow can log new enquiries and assign an owner. AI may help summarise free-text messages or draft a reply, while staff retain oversight. Start with our <Link className="underline" href="/guides/what-to-automate-first">guide to choosing your first automation</Link> before automating a process.</p>
            </section>
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">Measure one improvement at a time</h2>
              <p>Choose a consistent reporting period. Compare relevant visits, successful enquiries, qualified enquiries and booked conversations. Measure response time as well. Where traffic is low, a small change in counts can make percentages swing sharply, so look at the underlying numbers.</p>
              <div className="studio-detail-card lean-solution">
                <h3 className="text-xl font-semibold">Illustrative diagnosis</h3>
                <p>Suppose 200 relevant visits produce eight enquiries, four of which are suitable, and two result in conversations. That gives a 4% visit-to-enquiry rate and a 50% suitable-enquiry-to-conversation rate. These figures are illustrative, not benchmarks or client results. The next step is to inspect both the website journey and what happened to the four suitable enquiries, rather than assuming a redesign is necessary.</p>
              </div>
              <p>Choose a small change with a clear reason, test it and compare the results against the starting point. If there is a technical fault, fix that first. If the offer or traffic is wrong, automation alone is unlikely to solve it.</p>
            </section>
          </div>
        </div>
      </article>
      <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Not sure where enquiries are being lost?</h2><div><p>Share your website and the problem you are seeing. We can review the customer journey and discuss whether a website improvement or workflow would be a sensible next step.</p><StudioButton href="/automation-audit?focus=website">Request a free growth audit</StudioButton></div></div></section>
    </main>
    <SiteFooter/>
  </div>
}
