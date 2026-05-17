"use client";

import React, { useState, useEffect } from "react";
import { LinkedinIcon, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Footer({ data, globalBadgeText, footerData, hideBlogs = false, isLP = false }: { data?: any[], globalBadgeText?: string, footerData?: any, hideBlogs?: boolean, isLP?: boolean }) {
  const socials = footerData || {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    youtube: "https://youtube.com",
    followUsText: "Follow Us On",
  };

  return (
    <footer className="bg-white border-t border-primary text-black relative bg-grid mt-16">
      <div className="px-6 sm:px-10 lg:px-16 pt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* BRAND */}
          <div>
            <a
              href="/"
              className="text-3xl font-ClashDisplay font-semibold text-foreground"
            >
              SUP
            </a>

            <p className="text-xs mt-2 font-Gilroy">
              Best friends for your brand{"'"}s socials!
            </p>

            <hr className="my-3 max-w-xs border-[#CCCCCC]" />

            <div className="flex flex-nowrap items-center gap-3 font-Gilroy text-xs mt-4">
              <span className="whitespace-nowrap shrink-0">{globalBadgeText || "Experts in"}</span>
              <div className="flex items-center gap-3">
                {(data && data.length > 0 ? data : [
                  { imageSrc: "/images/metaLogo.png", imageAlt: "meta" }
                ]).map((b: any, i: number) => (
                  b.imageSrc && b.imageSrc !== "" && (
                    <Image
                      key={i}
                      src={b.imageSrc}
                      alt={b.imageAlt || "badge"}
                      width={60}
                      height={30}
                      className="h-6 w-auto object-contain"
                    />
                  )
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="font-Gilroy font-medium text-[10px] text-[#6E6E6E]">
                {socials.followUsText || "Follow Us On"}
              </p>

              <div className="mt-3 flex flex-wrap gap-3">
                {socials.instagram && <Link href={socials.instagram} target="_blank"><Social>{InstagramIcon}</Social></Link>}
                {socials.linkedin && <Link href={socials.linkedin} target="_blank"><Social>{<LinkedinIcon color="white" className="w-5" />}</Social></Link>}
                {socials.facebook && <Link href={socials.facebook} target="_blank"><Social>{FacebookIcon}</Social></Link>}
                {socials.twitter && <Link href={socials.twitter} target="_blank"><Social>{XIcon}</Social></Link>}
                {socials.youtube && <Link href={socials.youtube} target="_blank"><Social>{YoutubeIcon}</Social></Link>}
              </div>
            </div>
          </div>

          {/* COMPANY */}
          <FooterCol
            title="Company"
            items={[
              { label: "Case Studies", href: "/case-studies" },
              { label: "About Us", href: "/about-us" },
              ...(!hideBlogs ? [{ label: "Blogs", href: "/blogs" }] : []),
              { label: "Contact Us", href: "/contact-us" },
            ]}
          />

          {/* SERVICES + CONTACT */}
          <div className="space-y-6">
            <FooterServicesList />
            <FooterCol
              title="Contact Info"
              items={[
                { label: "Schedule a Call", href: "https://calendly.com/amantyagi/sup-agency-hiring-call" }, 
                { label: "Get in touch", href: isLP ? "#contact-section" : "/contact-us" },
              ]}
            />
          </div>

          {/* NEWSLETTER */}
          <div>
            <h4 className="font-medium font-Gilroy text-xs text-[#6E6E6E] mb-2">
              Newsletter
            </h4>
            <p className="text-sm font-Gilroy mb-4">
              Sign up and get the latest updates
            </p>

            <form 
              onSubmit={async (e) => {
                e.preventDefault();
                const email = (e.currentTarget.elements.namedItem("newsletter-email") as HTMLInputElement).value;
                if (!email) return;
                try {
                  const res = await fetch("/api/public/lead", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, name: "Newsletter Subscriber", source: "newsletter" }),
                  });
                  if (res.ok) alert("Subscribed successfully!");
                } catch (err) {
                  console.error(err);
                }
              }}
              className="relative w-full max-w-sm"
            >
              <input
                id="newsletter-email"
                name="newsletter-email"
                type="email"
                required
                placeholder="Email address"
                className="w-full border border-primary rounded-xl font-Gilroy px-4 py-2 pr-12 focus:outline-none"
              />

              <button
                type="submit"
                className="absolute right-1 inset-y-1 flex items-center justify-center aspect-square bg-primary rounded-md"
                aria-label="Submit email"
              >
                {ArrowIcon}
              </button>
            </form>
          </div>
        </div>

        <hr className="my-8 border-primary" />

        {/* BOTTOM BAR */}
        <div className="pb-6 flex font-Gilroy flex-col sm:flex-row gap-3 sm:gap-0 sm:justify-between text-xs text-black/50">
          <p>© 2026 SUP. All Rights Reserved</p>
          <p 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="cursor-pointer hover:text-black transition-colors"
          >
            Back To Top
          </p>
          <p className="space-x-1">
            <Link href="/privacy-policy" className="hover:text-black transition-colors">Privacy Policy</Link>
            <span>|</span>
            <Link href="/terms-and-conditions" className="hover:text-black transition-colors">Terms & Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: {label: string, href: string}[] }) {
  return (
    <div>
      <h4 className="font-medium font-Gilroy text-xs text-[#6E6E6E] mb-3">
        {title}
      </h4>
      <ul className="space-y-2 text-sm font-Gilroy">
        {items.map((item) => (
          <li key={item.label}>
            <a 
              href={item.href} 
              className="cursor-pointer hover:text-primary-2 transition block w-full"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterServicesList() {
  const [services, setServices] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/public/services")
      .then((r) => r.json())
      .then((d) => setServices(Array.isArray(d) ? d : []))
      .catch(() => setServices([]));
  }, []);

  return (
    <div>
      <h4 className="font-medium font-Gilroy text-xs text-[#6E6E6E] mb-3">
        Services
      </h4>
      <ul className="space-y-2 text-sm font-Gilroy">
        {services.length > 0 ? (
          services.map((svc) => (
            <li key={svc._id}>
              <a href={`/services/${svc.slug}`} className="cursor-pointer hover:text-primary-2 transition">
                {svc.name}
              </a>
            </li>
          ))
        ) : (
          <>
            <li><a href="/services/smm" className="hover:text-primary-2 transition">Social Media Management</a></li>
            <li><a href="/services/ugc" className="hover:text-primary-2 transition">User-Generated Content</a></li>
          </>
        )}
      </ul>
    </div>
  );
}

function Social({ children }: { children: React.ReactNode }) {
  return (
    <div className="border border-primary-2 rounded-full p-1">
      <div className="w-8 h-8 bg-primary-2 flex items-center justify-center rounded-full">
        {children}
      </div>
    </div>
  );
}

/* ICONS */

const ArrowIcon = (
  <svg viewBox="0 0 37 36" className="w-6 h-6" fill="none">
    <path
      d="M15.312 11.4096L24.4421 11.4096L24.4421 20.3443"
      stroke="black"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.657 23.9193L24.3142 11.5328"
      stroke="black"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* reuse your original SVGs */
const XIcon =<svg
                  width="18"
                  height="16"
                  viewBox="0 0 18 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M13.861 0H16.5598L10.6638 6.52328L17.6 15.4H12.169L7.91523 10.0163L3.04796 15.4H0.347546L6.65395 8.42262L0 0H5.56889L9.41392 4.92089L13.861 0ZM12.9138 13.8363H14.4093L4.75632 1.48156H3.15157L12.9138 13.8363Z"
                    fill="white"
                  />
                </svg>
const InstagramIcon =<svg
                  width="21"
                  height="21"
                  viewBox="0 0 21 21"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M10.2848 1.85915C13.0289 1.85915 13.3573 1.87088 14.4362 1.91778C15.4448 1.96469 15.9842 2.12887 16.3477 2.2696C16.8286 2.46896 17.1687 2.68005 17.5322 3.0436C17.884 3.39541 18.1186 3.74723 18.2945 4.21632C18.4352 4.59159 18.6111 5.13104 18.6463 6.13958C18.7049 7.21849 18.7166 7.54685 18.7166 10.291C18.7166 13.0352 18.7049 13.3636 18.658 14.4425C18.6527 15.0952 18.5336 15.7421 18.3062 16.354C18.1068 16.8348 17.8957 17.1749 17.5322 17.5384C17.1804 17.8903 16.8286 18.1248 16.3477 18.3124C15.9842 18.4532 15.4448 18.6173 14.4362 18.6643C13.3573 18.7112 13.0289 18.7229 10.2848 18.7229C7.5406 18.7229 7.21224 18.7229 6.12161 18.6643C5.47277 18.6576 4.83 18.5386 4.2218 18.3124C3.72926 18.1248 3.40089 17.902 3.03735 17.5384C2.67381 17.1866 2.45099 16.8348 2.26335 16.3657C2.0364 15.7496 1.91739 15.099 1.91154 14.4425C1.86463 13.3636 1.8529 13.0352 1.8529 10.291C1.8529 7.54685 1.8529 7.21849 1.91154 6.13958C1.95845 5.13104 2.12263 4.59159 2.26335 4.22805C2.45099 3.74723 2.67381 3.40714 3.03735 3.0436C3.38917 2.69178 3.74098 2.45724 4.21007 2.28133C4.58534 2.1406 5.1248 1.96469 6.12161 1.92951C7.21224 1.87088 7.52888 1.85915 10.2848 1.85915ZM10.2848 0.00624712C7.49369 0.00624712 7.14188 0.0179743 6.03952 0.0648832C4.94889 0.111792 4.19835 0.299428 3.54162 0.533972C2.87317 0.803698 2.29854 1.16724 1.7239 1.73015C1.17272 2.30478 0.820905 2.87942 0.539452 3.54787C0.281453 4.20459 0.105545 4.95514 0.0703633 6.04577C0 7.15985 0 7.51167 0 10.291C0 13.0704 0.0117272 13.4339 0.0586361 14.5245C0.105545 15.6269 0.29318 16.3657 0.527725 17.0224C0.797451 17.7026 1.16099 18.2773 1.7239 18.8519C2.29854 19.4148 2.87317 19.7666 3.54162 20.0363C4.19835 20.2943 4.94889 20.4702 6.03952 20.5054C7.14188 20.5641 7.49369 20.5758 10.2848 20.5758C13.0876 20.5758 13.4277 20.5641 14.53 20.5172C15.6207 20.4702 16.3712 20.2826 17.0279 20.0363C17.7131 19.7791 18.3336 19.3748 18.8456 18.8519C19.4203 18.2773 19.7721 17.7026 20.0301 17.0224C20.2881 16.3774 20.464 15.6269 20.5109 14.5245C20.5578 13.4339 20.5695 13.0821 20.5695 10.291C20.5695 7.48822 20.5695 7.14813 20.5109 6.04577C20.4961 5.19268 20.3375 4.3482 20.0418 3.54787C19.7812 2.86161 19.3728 2.24105 18.8456 1.73015C18.3317 1.20956 17.7118 0.805614 17.0279 0.545699C16.2285 0.24513 15.3839 0.082545 14.53 0.0648832C13.1157 0.00821096 11.7001 -0.0113411 10.2848 0.00624712Z"
                    fill="white"
                  />
                  <path
                    d="M10.3197 4.69722C8.92012 4.69722 7.57783 5.25322 6.58815 6.24289C5.59847 7.23257 5.04248 8.57486 5.04248 9.97447C5.04248 11.3741 5.59847 12.7164 6.58815 13.706C7.57783 14.6957 8.92012 15.2517 10.3197 15.2517C11.7193 15.2517 13.0616 14.6957 14.0513 13.706C15.041 12.7164 15.597 11.3741 15.597 9.97447C15.597 8.57486 15.041 7.23257 14.0513 6.24289C13.0616 5.25322 11.7193 4.69722 10.3197 4.69722ZM10.3197 13.4105C9.86927 13.4105 9.42322 13.3218 9.00704 13.1494C8.59087 12.9771 8.21273 12.7244 7.8942 12.4059C7.57568 12.0873 7.32301 11.7092 7.15063 11.293C6.97824 10.8768 6.88952 10.4308 6.88952 9.98033C6.88952 9.52987 6.97824 9.08382 7.15063 8.66765C7.32301 8.25148 7.57568 7.87333 7.8942 7.55481C8.21273 7.23628 8.59087 6.98362 9.00704 6.81123C9.42322 6.63885 9.86927 6.55012 10.3197 6.55012C11.2295 6.55012 12.102 6.91152 12.7453 7.55481C13.3885 8.1981 13.7499 9.07059 13.7499 9.98033C13.7499 10.8901 13.3885 11.7626 12.7453 12.4059C12.102 13.0492 11.2295 13.4105 10.3197 13.4105ZM15.7494 5.86994C16.076 5.86994 16.3892 5.74021 16.6201 5.50929C16.8511 5.27836 16.9808 4.96516 16.9808 4.63858C16.9808 4.31201 16.8511 3.99881 16.6201 3.76788C16.3892 3.53696 16.076 3.40723 15.7494 3.40723C15.4229 3.40723 15.1097 3.53696 14.8787 3.76788C14.6478 3.99881 14.5181 4.31201 14.5181 4.63858C14.5181 4.96516 14.6478 5.27836 14.8787 5.50929C15.1097 5.74021 15.4229 5.86994 15.7494 5.86994Z"
                    fill="white"
                  />
                </svg>
const YoutubeIcon = <svg
                  width="22"
                  height="15"
                  viewBox="0 0 22 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M20.6724 2.31974C21.0943 3.94356 21.0943 7.381 21.0943 7.381C21.0943 7.381 21.0943 10.8184 20.6724 12.4423C20.555 12.8996 20.3169 13.317 19.9829 13.6509C19.6489 13.9848 19.2314 14.2228 18.7739 14.3402C17.1497 14.762 10.5472 14.762 10.5472 14.762C10.5472 14.762 3.94463 14.762 2.32037 14.3402C1.8629 14.2228 1.44537 13.9848 1.1114 13.6509C0.777436 13.317 0.539302 12.8996 0.421886 12.4423C0 10.8184 0 7.381 0 7.381C0 7.381 0 3.94356 0.421886 2.31974C0.675018 1.39185 1.39222 0.674834 2.32037 0.421771C3.94463 0 10.5472 0 10.5472 0C10.5472 0 17.1497 0 18.7739 0.421771C19.7021 0.674834 20.4193 1.39185 20.6724 2.31974ZM8.43772 10.5443L13.9222 7.381L8.43772 4.21771V10.5443Z"
                    fill="white"
                  />
                </svg>
const FacebookIcon =  <svg
                  width="10"
                  height="18"
                  viewBox="0 0 10 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M2.93836 9.89997V17.6H6.55479V9.89997H9.2513L9.76438 6.71476H6.55479V4.64868C6.55479 3.77641 7.00323 2.92695 8.44077 2.92695H9.9V0.215217C9.9 0.215217 8.57525 0 7.3095 0C4.66611 0 2.93836 1.52546 2.93836 4.28712V6.71476H0V9.89997H2.93836Z"
                    fill="white"
                  />
                </svg>