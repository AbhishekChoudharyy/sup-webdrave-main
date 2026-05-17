import Navbar from "@/components/navbar";
import { Footer } from "@/components/Footer";
import { getHomepageContent, getContactContent } from "@/lib/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions | SUP Webdrave",
  description: "Review the terms, rules, and conditions for utilizing the platforms and services provided by Social Up Marketing.",
  robots: {
    index: true,
    follow: true,
  },
};

export default async function TermsAndConditionsPage() {
  const [homepage, contactContent] = await Promise.all([
    getHomepageContent(),
    getContactContent(),
  ]);

  const email = contactContent?.contactInfo?.email || "aman";
  const websiteUrl = "www.socialupmarketing.in";
  const effectiveDate = "May 18, 2026";

  return (
    <div className="w-full min-h-screen bg-white text-neutral-900 flex flex-col justify-between">
      <Navbar activePage="" />

      <main className="flex-grow pt-36 pb-20 px-6 sm:px-12 md:px-20 lg:px-32 w-full max-w-7xl mx-auto z-10">
        <div className="w-full flex flex-col gap-8">
          {/* Header */}
          <div className="border-b border-neutral-200 pb-8 space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-Outfit font-bold text-neutral-900">
              Terms & Conditions
            </h1>
            <div className="font-Gilroy text-xs sm:text-sm text-neutral-500 space-y-1">
              <p>Company: <strong className="text-neutral-900 font-semibold">Social Up Marketing</strong></p>
              <p>Website: <a href={websiteUrl} className="text-primary hover:underline font-semibold">{websiteUrl}</a></p>
              <p>Effective Date: {effectiveDate}</p>
            </div>
          </div>

          {/* Content Body */}
          <div className="font-Gilroy text-sm sm:text-base text-neutral-700 leading-relaxed space-y-8">
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                1. Introduction
              </h2>
              <p>
                Welcome to Social Up Marketing. These Terms & Conditions govern your access to and use of our website, services, campaigns, content, and digital platforms. By accessing our website or engaging with our services, you agree to comply with these terms.
              </p>
              <p>
                If you do not agree with any part of these Terms & Conditions, you must discontinue the use of our services immediately.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                2. About Us
              </h2>
              <p>
                Social Up Marketing is a creative marketing agency offering services including but not limited to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>UGC Content Creation</li>
                <li>Social Media Management (SMM)</li>
                <li>Influencer Collaborations</li>
                <li>Content Strategy</li>
                <li>Brand Promotions</li>
                <li>Reels & Short Form Content</li>
                <li>Social Media Growth Campaigns</li>
                <li>Creative Content Planning</li>
                <li>Community Engagement & Management</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                3. Eligibility
              </h2>
              <p>
                By using our website or services, you confirm that:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>You are at least 18 years old or accessing under parental/guardian supervision.</li>
                <li>You have the legal authority to enter into agreements.</li>
                <li>All information provided by you is accurate and up to date.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                4. Scope of Services
              </h2>
              <p>
                All project deliverables, timelines, pricing, revisions, and service scope shall be discussed separately through proposals, quotations, invoices, emails, or signed agreements.
              </p>
              <p>
                Social Up Marketing reserves the right to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Modify service structures</li>
                <li>Reject projects</li>
                <li>Pause services in case of misuse or policy violations</li>
                <li>Outsource specific tasks to trusted partners or freelancers when required</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                5. Payments & Billing
              </h2>
              
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-neutral-800">5.1 Advance Payments</h3>
                <p>Projects generally require an advance payment before initiation unless agreed otherwise in writing.</p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-neutral-800">5.2 Delayed Payments</h3>
                <p>Delayed payments may result in:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                  <li>Temporary service suspension</li>
                  <li>Delay in project delivery</li>
                  <li>Restriction of access to deliverables</li>
                  <li>Additional late charges where applicable</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-neutral-800">5.3 Non-Refundable Services</h3>
                <p>Payments made for strategy, consultation, marketing retainers, ad spends, resource allocation, or completed work are non-refundable.</p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-neutral-800">5.4 Third-Party Costs</h3>
                <p>Third-party expenses such as:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                  <li>Ad budgets</li>
                  <li>Paid software/tools</li>
                  <li>Hosting/domain charges</li>
                  <li>API costs</li>
                  <li>Influencer payouts</li>
                  <li>Production expenses</li>
                </ul>
                <p>shall be borne by the client unless explicitly included in the quotation.</p>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                6. Intellectual Property
              </h2>
              <p>
                All concepts, creatives, campaign structures, strategies, source files, codes, visuals, videos, and proprietary processes created by Social Up Marketing remain the intellectual property of the agency unless ownership transfer is specifically agreed upon in writing.
              </p>
              <p>
                Clients shall not:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Resell our work without permission</li>
                <li>Copy internal strategies</li>
                <li>Reproduce proprietary systems</li>
                <li>Claim agency-created assets as original work before final payment clearance</li>
              </ul>
              <p>
                Upon full payment, approved final deliverables may be transferred according to the agreed project scope.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                7. Revisions & Deliverables
              </h2>
              <p>
                Revision limits may vary depending on the selected package or proposal. Additional revisions beyond the agreed scope may incur extra charges.
              </p>
              <p>
                The agency is not responsible for delays caused due to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Delayed client responses</li>
                <li>Pending approvals</li>
                <li>Incomplete assets/content from client side</li>
                <li>Platform outages</li>
                <li>Third-party dependencies</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                8. Marketing Performance Disclaimer
              </h2>
              <p>
                While we aim to deliver the best possible outcomes, Social Up Marketing does not guarantee:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Fixed sales numbers</li>
                <li>Viral reach</li>
                <li>Guaranteed leads</li>
                <li>Exact ROI</li>
                <li>Platform algorithm behavior</li>
                <li>Influencer performance metrics</li>
              </ul>
              <p>
                Digital marketing performance depends on multiple external factors beyond agency control.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                9. User Conduct
              </h2>
              <p>
                You agree not to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Use our services for illegal activities</li>
                <li>Upload malicious or copyrighted material without authorization</li>
                <li>Attempt unauthorized access to systems</li>
                <li>Misuse branding or identity of the agency</li>
                <li>Spread false or defamatory information about the company</li>
              </ul>
              <p>
                Violation may result in termination of services without refund.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                10. Confidentiality
              </h2>
              <p>
                Both parties agree to maintain confidentiality regarding:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Business strategies</li>
                <li>Campaign data</li>
                <li>Financial information</li>
                <li>Login credentials</li>
                <li>Internal discussions</li>
                <li>Client-sensitive materials</li>
              </ul>
              <p>
                Confidential information shall not be shared with unauthorized third parties.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                11. Third-Party Platforms
              </h2>
              <p>
                Our services may involve platforms such as Meta, Instagram, Facebook, Google, LinkedIn, YouTube, Shopify, WordPress, and other third-party APIs & SaaS tools.
              </p>
              <p>
                We are not liable for:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Platform policy changes</li>
                <li>Account suspensions</li>
                <li>Ad account restrictions</li>
                <li>Downtime or technical failures caused by external platforms</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                12. Termination
              </h2>
              <p>
                Social Up Marketing reserves the right to suspend or terminate services if:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Terms are violated</li>
                <li>Payments remain pending</li>
                <li>Misleading information is provided</li>
                <li>The client engages in abusive or unethical conduct</li>
              </ul>
              <p>
                Clients may also terminate ongoing services by providing prior written notice as per the signed agreement.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                13. Limitation of Liability
              </h2>
              <p>
                Under no circumstances shall Social Up Marketing be liable for:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Indirect losses</li>
                <li>Business interruption</li>
                <li>Loss of revenue</li>
                <li>Loss of data</li>
                <li>Reputation damage</li>
                <li>Platform-related issues</li>
                <li>Delays caused by third-party providers</li>
              </ul>
              <p>
                Maximum liability, if applicable, shall not exceed the amount paid for the specific service.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                14. Indemnification
              </h2>
              <p>
                You agree to indemnify and hold harmless Social Up Marketing, its team members, partners, and affiliates from any claims, damages, liabilities, legal disputes, or expenses arising due to misuse of services or violation of these terms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                15. Changes to Terms
              </h2>
              <p>
                Social Up Marketing reserves the right to update these Terms & Conditions at any time without prior notice. Updated versions shall become effective immediately upon publishing on the website.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                16. Governing Law
              </h2>
              <p>
                These Terms & Conditions shall be governed by and interpreted in accordance with the laws of India. Any disputes arising shall fall under the jurisdiction of the competent courts of Delhi/NCR.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-neutral-200">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                17. Contact Information
              </h2>
              <p>
                For queries regarding these Terms & Conditions, contact:
              </p>
              <div className="bg-neutral-50 border border-neutral-200/60 rounded-2xl p-6 space-y-2 text-sm text-neutral-700">
                <p><strong className="text-neutral-900 font-semibold">Social Up Marketing</strong></p>
                <p>Calendly: <a href="https://calendly.com/amantyagi/sup-agency-hiring-call" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Schedule a Call</a></p>
                <p>Website: <a href={`https://${websiteUrl}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">{websiteUrl}</a></p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer 
        data={homepage?.globalBadges} 
        globalBadgeText={homepage?.globalBadgeText} 
        footerData={homepage?.footer} 
      />
    </div>
  );
}
