"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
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

  const [formData, setFormData] = useState({
    name: "",
    brandName: "",
    email: "",
    phone: "",
    instagram: "",
    requirement: "",
  });
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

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

  if (status === "success") {
    return (
      <section id="contact-section" className="relative px-6 lg:px-12 py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center text-center py-20 gap-6"
        >
          <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 13l4 4L19 7" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 className="text-foreground font-Gilroy font-bold text-3xl sm:text-4xl">
            We&apos;ve Got Your Request!
          </h3>
          <p className="font-Gilroy text-sm max-w-md text-muted-foreground">
            Our team will reach out within 24 hours. Meanwhile, follow us on Instagram for the latest.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
            <Button text="Schedule a Call on Calendly" href={calendlyLink} />
            <button 
              onClick={() => setStatus("idle")}
              className="text-xs font-Gilroy underline"
            >
              Send another message
            </button>
          </div>
        </motion.div>
      </section>
    );
  }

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
            {/* Hidden fields */}
            <input type="hidden" name="source" value={source} />
            <input type="hidden" name="service" value={service} />
            {Object.entries(utmParams).map(([key, value]) => (
              <input key={key} type="hidden" name={key} value={value} />
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Input label="Name" name="name" value={formData.name} onChange={handleChange} required />
              <Input label="Brand Name" name="brandName" value={formData.brandName} onChange={handleChange} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
              <Input label="Contact No." name="phone" type="tel" value={formData.phone} onChange={handleChange} required />
            </div>
            <Input label="Instagram Handle" name="instagram" value={formData.instagram} onChange={handleChange} />
            <Input label="Requirement" name="requirement" value={formData.requirement} onChange={handleChange} />

            <div className="flex flex-col gap-2">
              <Buttondot
                text={status === "sending" ? "Sending..." : buttonText}
                type="submit"
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => { e.preventDefault(); handleSubmit(e); }}
                className="bg-white border border-black rounded-none"
                textblack
              />
              {status === "error" && (
                <p className="text-red-500 text-xs font-Gilroy">Something went wrong. Please try again.</p>
              )}
            </div>
          </form>
        </FadeUp>
      </div>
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
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}) {
  return (
    <div className="relative font-Gilroy w-full">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder=" "
        className="peer w-full bg-transparent border-b border-[#595959] py-2 text-sm outline-none text-foreground"
      />
      <label
        className="absolute left-0 top-2 text-sm text-[#595959] transition-all duration-200 pointer-events-none
          peer-placeholder-shown:top-2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#595959]
          peer-focus:-top-3 peer-focus:text-xs peer-focus:text-foreground
          peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-foreground"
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
