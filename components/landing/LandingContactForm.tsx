"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import SwipeUp from "@/components/Animation/SwipeUp";
import TextWithCross from "@/components/small/TextWithCross";
import Button from "@/components/Animation/Button";
import Buttondot from "@/components/Animation/ButtonDot";
import WipeLeft from "@/components/Animation/WipeLeft";

interface LandingContactFormProps {
  source?: string;
  service?: string;
  sectionNumber?: string;
  heading?: string;
  subtext?: string;
  buttonText?: string;
}

export default function LandingContactForm({
  source = "meta_ads",
  service = "smm",
  sectionNumber = "05",
  headingLine1 = "Start",
  headingAccent = "the",
  headingLine2 = "Conversation",
  subtext = "Ready to grow your brand with content that performs? Share your details and tell us about your goals.",
  buttonText = "Send Message",
  calendlyLink = "https://calendly.com/amantyagi/sup-agency-hiring-call",
}: {
  source?: string;
  service?: string;
  sectionNumber?: string;
  headingLine1?: string;
  headingAccent?: string;
  headingLine2?: string;
  subtext?: string;
  buttonText?: string;
  calendlyLink?: string;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    brandName: "",
    email: "",
    phone: "",
    instagram: "",
    requirement: "",
  });
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "validation_error">("idle");

  const handleClose = () => {
    setStatus("idle");
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", window.location.pathname.replace("/thank-you", "") || "/");
    }
  };

  useEffect(() => {
    const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
    const params: Record<string, string> = {};
    utmKeys.forEach((key) => {
      const value = searchParams.get(key);
      if (value) params[key] = value;
    });
    setUtmParams(params);
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation: all fields mandatory except requirement
    if (!formData.name || !formData.brandName || !formData.email || !formData.phone || !formData.instagram) {
      setStatus("validation_error");
      return;
    }

    setStatus("sending");

    try {
      const payload = {
        ...formData,
        source,
        service,
        ...utmParams,
      };

      const res = await fetch("/api/public/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", brandName: "", email: "", phone: "", instagram: "", requirement: "" });
        if (typeof window !== "undefined") {
          window.history.pushState(null, "", "/thank-you");
        }
      } else {
        const errorData = await res.json();
        console.error("Lead API error:", errorData);
        setStatus("error");
      }
    } catch (err) {
      console.error("Submission catch error:", err);
      setStatus("error");
    }
  };



  return (
    <section id="contact-section" className="relative px-6 lg:px-20 pt-12 pb-24 sm:pt-16 sm:pb-32 overflow-hidden w-full">
      {/* Section Label */}
      <div className="flex gap-1 items-center mb-12">
        <SwipeUp delay={0.2}>
          <span className="font-HelveticaNowText text-xs text-number">{sectionNumber}</span>
        </SwipeUp>

        <SwipeUp delay={0.2}>
          <p className="text-foreground font-Gilroy font-medium text-lg sm:text-2xl">
            Contact Us
          </p>
        </SwipeUp>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20">
        {/* LEFT SIDE */}
        <div>
          <div className="flex flex-col">
            <SwipeUp delay={0.3}>
              <h3 className="text-foreground font-Gilroy font-bold text-4xl sm:text-5xl lg:text-7xl leading-tight mt-2">
                {headingLine1}{" "}
                <TextWithCross
                  text={headingAccent}
                  top={24}
                  left={-10}
                  className="font-normal"
                />{" "}
                <br />
                {headingLine2}
              </h3>
            </SwipeUp>
          </div>

          <SwipeUp delay={0.4}>
            <p className="text-sm sm:text-base font-Gilroy mt-4 mb-6 max-w-md opacity-80">
              {subtext}
            </p>
          </SwipeUp>

          <WipeLeft delay={0.2}>
            <Button text="Schedule a Call on Calendly" href={calendlyLink} />
          </WipeLeft>
        </div>

        {/* RIGHT FORM */}
        <FadeUp delay={0.3}>
          <form onSubmit={handleSubmit} className="space-y-8 w-full">
            {/* Shield real fields from Chrome's credentials autofill manager */}
            <input type="text" name="chrome-autofill-dummy-username" style={{ display: "none" }} autoComplete="username" />
            <input type="password" name="chrome-autofill-dummy-password" style={{ display: "none" }} autoComplete="new-password" />

            {/* Hidden fields */}
            <input type="hidden" name="source" value={source} />
            <input type="hidden" name="service" value={service} />
            {Object.entries(utmParams).map(([key, value]) => (
              <input key={key} type="hidden" name={key} value={value} />
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Input label="Name" name="name" value={formData.name} onChange={handleChange} required autoComplete="name" />
              <Input label="Brand Name" name="brandName" value={formData.brandName} onChange={handleChange} required autoComplete="organization" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required autoComplete="email" />
              <Input label="Contact No." name="phone" type="tel" value={formData.phone} onChange={handleChange} required autoComplete="tel" />
            </div>
            <Input label="Instagram Handle" name="instagram" value={formData.instagram} onChange={handleChange} required />
            <Input label="Requirement" name="requirement" value={formData.requirement} onChange={handleChange} />

            <div className="flex flex-col gap-2">
              <Buttondot
                text={status === "sending" ? "Sending..." : buttonText}
                type="submit"
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => { e.preventDefault(); handleSubmit(e); }}
                className="bg-white border border-black rounded-none"
                textblack
              />
               {status === "validation_error" && (
                <p className="text-red-500 text-xs font-Gilroy">Please fill all details.</p>
              )}
              {status === "error" && (
                <p className="text-red-500 text-xs font-Gilroy">Something went wrong. Please try again.</p>
              )}
            </div>
          </form>
        </FadeUp>
      </div>

      <AnimatePresence>
        {status === "success" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-md"
            onClick={handleClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-black/10 rounded-3xl p-8 sm:p-10 max-w-lg w-full mx-4 shadow-2xl relative text-center flex flex-col items-center gap-6"
            >
              {/* Close Button X */}
              <button 
                onClick={handleClose}
                className="absolute top-6 right-6 text-neutral-400 hover:text-neutral-900 transition-colors p-1"
                aria-label="Close dialog"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {/* Glowing check icon */}
              <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center animate-pulse">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center z-10">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 13l4 4L19 7" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-neutral-900 font-Gilroy font-bold text-3xl sm:text-4xl">
                  We&apos;ve Got Your Message!
                </h3>
                <p className="font-Gilroy text-sm text-neutral-600 max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out to SUP Webdrave. Our growth team will connect with you within 24 hours.
                </p>
              </div>

              {/* Action Buttons matching design system */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full mt-4">
                <Button 
                  text="Schedule Call on Calendly" 
                  href={calendlyLink} 
                  className="w-full sm:w-auto bg-black text-white hover:bg-neutral-900 border-black"
                />
                
                <Button 
                  text="See More" 
                  href="/case-studies"
                  className="w-full sm:w-auto bg-transparent! text-black! border-black/20! hover:border-black/50!"
                  onClick={handleClose}
                />
              </div>

              <button 
                onClick={handleClose}
                className="text-xs font-Gilroy text-neutral-500 hover:text-neutral-955 underline transition-all duration-300"
              >
                Send another message / Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Input({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="relative font-Gilroy w-full flex flex-col gap-1">
      {/* Mobile: clean heading style above the input */}
      <span className="block sm:hidden text-xs text-[#8c8c8c] font-medium tracking-wide">
        {label}
      </span>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder=" "
        autoComplete={autoComplete}
        className="
          peer
          w-full
          bg-transparent
          border-b border-[#595959]
          py-2
          text-base sm:text-sm
          outline-none
          text-foreground
        "
      />

      {/* Desktop: standard premium floating label animation */}
      <label
        className="
          hidden
          sm:block
          absolute
          left-0
          top-2
          text-sm
          text-[#595959]
          transition-all
          duration-200
          pointer-events-none
          peer-placeholder-shown:top-2
          peer-placeholder-shown:text-sm
          peer-placeholder-shown:text-[#595959]
          peer-focus:-top-3
          peer-focus:text-xs
          peer-focus:text-foreground
          peer-[:not(:placeholder-shown)]:-top-3
          peer-[:not(:placeholder-shown)]:text-xs
          peer-[:not(:placeholder-shown)]:text-foreground
          peer-autofill:-top-3
          peer-autofill:text-xs
          peer-autofill:text-foreground
        "
      >
        {label}
      </label>
    </div>
  );
}

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const }}
    >
      {children}
    </motion.div>
  );
}
