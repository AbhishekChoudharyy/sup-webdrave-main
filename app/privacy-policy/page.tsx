import Navbar from "@/components/navbar";
import { Footer } from "@/components/Footer";
import { getHomepageContent, getContactContent } from "@/lib/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | SUP Webdrave",
  description: "Read about how Social Up Marketing collects, uses, stores, and safeguards your personal information and brand data.",
  robots: {
    index: true,
    follow: true,
  },
};

export default async function PrivacyPolicyPage() {
  const [homepage, contactContent] = await Promise.all([
    getHomepageContent(),
    getContactContent(),
  ]);

  const email = contactContent?.contactInfo?.email || "hello@supdigital.agency";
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
              Privacy Policy
            </h1>
            <div className="font-Gilroy text-xs sm:text-sm text-neutral-500 space-y-1">
              <p>Company: <strong className="text-neutral-900 font-semibold">Social Up Marketing</strong></p>
              <p>Website: <a href={`https://${websiteUrl}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">{websiteUrl}</a></p>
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
                Social Up Marketing values your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and safeguard your data when you visit our website or use our services.
              </p>
              <p>
                By using our website, you consent to the practices described in this policy.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                2. Information We Collect
              </h2>
              <p>We may collect the following information:</p>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-neutral-800">Personal Information</h3>
                <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                  <li>Name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Business details</li>
                  <li>Social media handles</li>
                  <li>Billing information</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-neutral-800">Technical Information</h3>
                <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                  <li>IP address</li>
                  <li>Browser type</li>
                  <li>Device information</li>
                  <li>Operating system</li>
                  <li>Website usage behavior</li>
                  <li>Cookies and analytics data</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-neutral-800">Project Information</h3>
                <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                  <li>Brand assets</li>
                  <li>Marketing requirements</li>
                  <li>Campaign data</li>
                  <li>Access credentials shared voluntarily for service execution</li>
                </ul>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                3. How We Use Your Information
              </h2>
              <p>We use collected information for purposes including:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Providing marketing and creative services</li>
                <li>Improving user experience</li>
                <li>Managing campaigns and communication</li>
                <li>Processing payments and invoices</li>
                <li>Sending updates and promotional materials</li>
                <li>Analytics and performance tracking</li>
                <li>Customer support</li>
                <li>Security and fraud prevention</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                4. Cookies & Tracking Technologies
              </h2>
              <p>Our website may use cookies and tracking technologies to:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Analyze traffic</li>
                <li>Improve performance</li>
                <li>Remember preferences</li>
                <li>Measure marketing effectiveness</li>
                <li>Enhance browsing experience</li>
              </ul>
              <p>
                Users may disable cookies through browser settings, though certain website functionalities may be affected.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                5. Data Sharing
              </h2>
              <p>We do not sell personal information.</p>
              <p>However, information may be shared with trusted third parties such as:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Payment gateways</li>
                <li>Hosting providers</li>
                <li>Marketing platforms</li>
                <li>Analytics services</li>
                <li>CRM tools</li>
                <li>Advertising platforms</li>
                <li>Legal or regulatory authorities where required by law</li>
              </ul>
              <p>All third-party integrations are used only for legitimate business operations.</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                6. Data Security
              </h2>
              <p>
                We implement reasonable administrative, technical, and security measures to protect your information. However, no digital platform can guarantee absolute security, and users share information at their own risk.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                7. Data Retention
              </h2>
              <p>We retain information only as long as necessary for:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Service execution</li>
                <li>Legal compliance</li>
                <li>Internal business purposes</li>
                <li>Financial and accounting requirements</li>
              </ul>
              <p>Data may be securely deleted after no longer being required.</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                8. Third-Party Links
              </h2>
              <p>
                Our website may contain links to third-party platforms or websites. We are not responsible for the privacy practices or content of external websites. Users are encouraged to review third-party privacy policies separately.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                9. User Rights
              </h2>
              <p>Depending on applicable laws, users may have rights to:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                <li>Access personal data</li>
                <li>Request correction of information</li>
                <li>Request deletion of data</li>
                <li>Withdraw consent</li>
                <li>Object to certain processing activities</li>
              </ul>
              <p>Requests can be submitted through official contact channels.</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                10. Children&apos;s Privacy
              </h2>
              <p>
                Our services are not intended for individuals below the age of 13. We do not knowingly collect personal information from children.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                11. International Data Usage
              </h2>
              <p>
                If users access our website from outside India, they understand that information may be processed and stored in India or other regions where service providers operate.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                12. Policy Updates
              </h2>
              <p>
                Social Up Marketing reserves the right to modify this Privacy Policy at any time. Updated versions will be posted on the website with the revised effective date.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-neutral-200">
              <h2 className="text-xl sm:text-2xl font-Outfit font-bold text-neutral-900">
                13. Contact Us
              </h2>
              <p>For privacy-related concerns or requests:</p>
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
