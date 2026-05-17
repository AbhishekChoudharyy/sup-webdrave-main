"use client";

import React, { useState } from "react";
import TextWithCross from "./small/TextWithCross";
import Button from "./Animation/Button";
import Buttondot from "./Animation/ButtonDot";
import SwipeUp from "./Animation/SwipeUp";
import WipeLeft from "./Animation/WipeLeft";
import { motion } from "framer-motion";

export function ContactUs({sectionNumber = "05", data}: {sectionNumber?: string, data?: any}) {
  const [formData, setFormData] = useState({
    name: "",
    brandName: "",
    email: "",
    phone: "",
    instagram: "",
    requirement: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/public/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          source: "contact_page",
          service: "general",
        }),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", brandName: "", email: "", phone: "", instagram: "", requirement: "" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <section id="contact-section" className="relative px-4 sm:px-8 lg:px-16 py-20 lg:py-24">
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
            We&apos;ve Got Your Message!
          </h3>
          <p className="font-Gilroy text-sm max-w-md text-muted-foreground">
            Thank you for reaching out. Our team will get back to you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
            <Button text={data?.ctaText || "Schedule a Call on Calendly"} href={data?.ctaLink || "https://calendly.com/amantyagi/sup-agency-hiring-call"} />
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1] as const
      }
    }
  };

  return (
    <motion.section 
      id="contact-section" 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative px-4 sm:px-8 lg:px-16 pt-8 pb-20 sm:pt-20 lg:py-24"
    >
      {/* Section Label */}
      <motion.div variants={itemVariants} className="flex gap-1 items-center">
        <SwipeUp delay={0.2}>
          <span className="font-HelveticaNowText text-xs text-number">{sectionNumber}</span>
        </SwipeUp>

        <SwipeUp delay={0.2}>
          <p className="text-foreground font-Gilroy font-medium text-lg sm:text-2xl">
            Contact Us
          </p>
        </SwipeUp>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20">
        {/* LEFT SIDE */}
        <motion.div variants={itemVariants}>
          <div className="flex flex-col">
            <SwipeUp delay={0.3}>
              <h3 className="text-foreground font-Gilroy font-bold text-4xl sm:text-5xl lg:text-7xl leading-tight mt-2">
                {data?.headingLine1 || "Let's"}{" "}
                <TextWithCross
                  text={data?.headingCrossWord || data?.headingItalicWord || "Build"}
                  top={24}
                  left={-10}
                  className="font-normal"
                />{" "}
                <br />
                {data?.headingLine2 || "Something"}
                {data?.headingLine3 && (
                  <>
                    <br />
                    {data.headingLine3}
                  </>
                )}
              </h3>
            </SwipeUp>
          </div>

          <SwipeUp delay={0.4}>
            <p className="text-sm sm:text-base font-Gilroy mt-4 mb-6 max-w-md">
              {data?.description || "Ready to grow your brand with content that performs? Share your details and tell us about your goals."}
            </p>
          </SwipeUp>

          <WipeLeft delay={0.2}>
            <Button text={data?.ctaText || "Schedule a Call on Calendly"} href={data?.ctaLink || "/contact-us"} />
          </WipeLeft>
        </motion.div>

        {/* RIGHT FORM */}
        <FadeUp delay={0.3}>
          <form onSubmit={handleSubmit} className="space-y-8 w-full">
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
                text={status === "sending" ? "Sending..." : "Send Message"}
                type="submit"
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => { e.preventDefault(); handleSubmit(e); }}
                className="bg-white border! border-black rounded-none!"
                textblack
              />
              {status === "error" && (
                <p className="text-red-500 text-xs font-Gilroy">Something went wrong. Please try again.</p>
              )}
            </div>
          </form>
        </FadeUp>
      </div>
    </motion.section>
  );
}

function Input({ 
  label, 
  name, 
  type = "text", 
  value, 
  onChange, 
  required = false 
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
        className="
          peer
          w-full
          bg-transparent
          border-b border-[#595959]
          py-2
          text-sm
          outline-none
          text-foreground
        "
      />

      <label
        className="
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
        ">
        {label}
      </label>
    </div>
  );
}

/* Simple form animation */
function FadeUp({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1] as const,
      }}>
      {children}
    </motion.div>
  );
}
