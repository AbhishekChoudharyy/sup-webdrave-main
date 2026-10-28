/**
 * Seed script — populates the database with all existing static content.
 * Run: npx tsx scripts/seed.ts
 */

import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI!;

// ---- Inline schemas (same as models, duplicated here to avoid ESM issues) ----
const HomepageContent = mongoose.model(
    "HomepageContent",
    new mongoose.Schema({}, { strict: false }),
    "homepagecontents"
);
const Service = mongoose.model("Service", new mongoose.Schema({}, { strict: false }), "services");
const CaseStudy = mongoose.model("CaseStudy", new mongoose.Schema({}, { strict: false }), "casestudies");
const Testimonial = mongoose.model("Testimonial", new mongoose.Schema({}, { strict: false }), "testimonials");
const MarqueeLogo = mongoose.model("MarqueeLogo", new mongoose.Schema({}, { strict: false }), "marqueologos");
const FAQ = mongoose.model("FAQ", new mongoose.Schema({}, { strict: false }), "faqs");
const ContactContent = mongoose.model("ContactContent", new mongoose.Schema({}, { strict: false }), "contactcontents");
const TeamMember = mongoose.model("TeamMember", new mongoose.Schema({}, { strict: false }), "teammembers");
const AboutContent = mongoose.model("AboutContent", new mongoose.Schema({}, { strict: false }), "aboutcontents");

async function main() {
    console.log("🔌 Connecting to MongoDB…");
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected");

    // ---- Homepage ----
    const existingHome = await HomepageContent.findOne();
    if (!existingHome) {
        await HomepageContent.create({
            hero: {
                badge: "Experts in",
                badgeImageSrc: "/images/metaLogo.png",
                badgeImageAlt: "Meta",
                titleLine1: "We Build",
                titleCrossWord: "brands",
                titleLine2Parts: ["Through", "real", "experiences"],
                subtitle: "We help brands grow by creating authentic content and managing their social presence in a way that feels natural, builds trust, and drives meaningful long-term growth.",
                ctaText: "Schedule a call",
                ctaLink: "/contact-us",
            },
            stats: {
                sectionNumber: "01",
                sectionLabel: "Stats",
                bodyText: "We design systems that allow brands to scale without losing authenticity. By combining a strong creator network, streamlined workflows, and proven distribution frameworks, we help brands expand their reach from thousands to millions while maintaining consistency, quality, and brand voice.",
                ctaText: "Let's talk",
                ctaLink: "/contact-us",
                items: [
                    { value: "100+", label: "Brands Partnered", desc: "Trusted by fast-growing and established brands across industries" },
                    { value: "1B+", label: "Organic Views Generated", desc: "Content that consistently reaches massive audiences without paid push" },
                    { value: "800+", label: "UGC Delivered", desc: "Scroll-stopping videos crafted to convert and perform" },
                    { value: "3K+", label: "Active Creators Network", desc: "A diverse creator pool matched perfectly to each brand's voice" },
                ],
            },
            services: {
                sectionNumber: "02",
                sectionLabel: "Our Services",
                heading: "Services That Drive Real Growth",
                highlightWord: "Real",
                accentWord: "Growth",
                description: "We help brands capture attention, build genuine trust, and convert that trust into consistent sales by crafting content and social strategies designed for how today's digital audiences think, scroll, and engage.",
            },
            caseStudies: {
                sectionNumber: "03",
                sectionLabel: "Case Studies",
                headingPart1: "Success",
                headingItalicWord: "Stories",
                headingPart2: "That",
                headingAccentWord: "Speak",
            },
            testimonials: {
                sectionNumber: "04",
                sectionLabel: "Testimonials",
                headingLine1: "Worked with",
                headingCount: "300+",
                headingLine2: "Clients",
            },
            seo: {
                metaTitle: "SUP | Social Media Marketing Agency",
                metaDescription: "We help brands grow through authentic UGC and social media strategies.",
            },
        });
        console.log("✅ Homepage content seeded");
    } else {
        console.log("⏩ Homepage already exists, skipping");
    }

    // ---- Services ----
    const svcCount = await Service.countDocuments();
    if (svcCount === 0) {
        const services = [
            { slug: "ugc", name: "UGC", count: "01", shortDescription: "User Generated Content", order: 0, status: "published", link: "/services/ugc", items: ["Creator sourcing & management", "Script & brief writing", "Content review & approval", "Usage rights management", "Performance tracking"] },
            { slug: "social-media-marketing", name: "Social Media Marketing", count: "02", shortDescription: "Social Media Marketing", order: 1, status: "published", link: "/services/social-media-marketing", items: ["Platform strategy", "Content calendar", "Community management", "Paid social integration", "Analytics & reporting"] },
            { slug: "performance-marketing", name: "Performance Marketing", count: "03", shortDescription: "Paid Social & Search Ads", order: 2, status: "published", link: "/services/performance-marketing", items: ["Creative testing framework", "Meta & Google Ads architecture", "Audience segmentation", "Continuous ROAS & CPA optimization"] },
            { slug: "personal-branding", name: "Personal Branding", count: "04", shortDescription: "Executive & Founder Branding", order: 3, status: "published", link: "/services/personal-branding", items: ["Founder positioning strategy", "Ghostwriting for LinkedIn & X", "Keynote excerpts & clips", "Authority network building"] },
        ];
        await Service.insertMany(services);
        console.log("✅ Services seeded");
    } else {
        console.log("⏩ Services already exist, skipping");
    }

    // ---- Case Studies ----
    const csCount = await CaseStudy.countDocuments();
    if (csCount === 0) {
        const caseStudies = [
            { slug: "sunday-4-paws", brandName: "Sunday 4 Paws", title: "Pet Brand", serviceName: "SMM", description: "We partnered with a growing pet brand to strengthen their social presence and expand organic reach through relatable, creator-style short-form content.", imageSrc: "/images/caseStudies/pet.png", imageCaption: "Pet Brand", card1: "Short Form Reel Created", card1Number: "10+", card2: "Increase in reach compared to previous performance", card2Number: "90%", status: "published", order: 0, link: "/case-studies/sunday-4-paws" },
            { slug: "giva", brandName: "Giva", title: "Jewellery Brand", serviceName: "UGC", description: "Premium jewellery brand needing authentic UGC to reach new audiences.", imageSrc: "/images/caseStudies/giva.png", imageCaption: "Giva", card1: "UGC Videos Created", card1Number: "25+", card2: "Increase in engagement rate", card2Number: "75%", status: "published", order: 1, link: "/case-studies/giva" },
        ];
        await CaseStudy.insertMany(caseStudies);
        console.log("✅ Case studies seeded");
    } else {
        console.log("⏩ Case studies already exist, skipping");
    }

    // ---- Testimonials ----
    const tCount = await Testimonial.countDocuments();
    if (tCount === 0) {
        const testimonials = [
            { name: "Sarah M.", role: "Marketing Director", content: "The UGC content they created for us drove a 90% increase in reach. Absolutely game-changing.", gradient: "purple", rating: 5, order: 0, orbitSrc: "/images/testimonial/swiggy.png", orbitAlt: "Swiggy", orbitRing: "inner", orbitAngle: 45 },
            { name: "James T.", role: "E-commerce Founder", content: "Our social media went from stagnant to explosive growth in just 3 months. Incredible results.", gradient: "green", rating: 5, order: 1, orbitSrc: "/images/testimonial/boat.png", orbitAlt: "boAt", orbitRing: "outer", orbitAngle: 180 },
            { name: "Priya K.", role: "Brand Manager", content: "Professional, creative, and results-driven. They understood our brand voice perfectly.", gradient: "purple", rating: 5, order: 2, orbitSrc: "/images/testimonial/myntra.png", orbitAlt: "Myntra", orbitRing: "inner", orbitAngle: 270 },
        ];
        await Testimonial.insertMany(testimonials);
        console.log("✅ Testimonials seeded");
    } else {
        console.log("⏩ Testimonials already exist, skipping");
    }

    // ---- Marquee Logos ----
    const mCount = await MarqueeLogo.countDocuments();
    if (mCount === 0) {
        const logos = [
            { src: "/images/logos/swiggy.png", alt: "Swiggy", order: 0 },
            { src: "/images/logos/boat.png", alt: "boAt", order: 1 },
            { src: "/images/logos/myntra.png", alt: "Myntra", order: 2 },
            { src: "/images/logos/meta.png", alt: "Meta", order: 3 },
            { src: "/images/logos/amazon.png", alt: "Amazon", order: 4 },
        ];
        await MarqueeLogo.insertMany(logos);
        console.log("✅ Marquee logos seeded");
    } else {
        console.log("⏩ Marquee logos already exist, skipping");
    }

    // ---- FAQs ----
    const fCount = await FAQ.countDocuments();
    if (fCount === 0) {
        const faqs = [
            { question: "What services do you offer?", answer: "We specialize in UGC content creation and social media marketing, helping brands grow through authentic content and performance-driven social strategies.", pages: ["homepage", "contact"], order: 0 },
            { question: "How long does it take to see results?", answer: "Most clients start seeing measurable improvements in reach and engagement within 30–60 days, with significant results typically appearing within 90 days.", pages: ["contact"], order: 1 },
            { question: "Do you work with small businesses?", answer: "Absolutely. We work with brands of all sizes, from early-stage startups to established enterprises, tailoring our strategies to your budget and goals.", pages: ["contact"], order: 2 },
            { question: "What platforms do you manage?", answer: "We manage Instagram, YouTube Shorts, TikTok, Facebook, and LinkedIn, with expertise in short-form video and creator-led content.", pages: ["contact", "services"], order: 3 },
            { question: "How do you measure success?", answer: "We track reach, engagement rate, UGC volume, follower growth, and conversion metrics, delivering monthly performance reports.", pages: ["contact"], order: 4 },
        ];
        await FAQ.insertMany(faqs);
        console.log("✅ FAQs seeded");
    } else {
        console.log("⏩ FAQs already exist, skipping");
    }

    // ---- Contact ----
    const cContact = await ContactContent.findOne();
    if (!cContact) {
        await ContactContent.create({
            headingLine1: "Let's",
            headingCrossWord: "Build",
            headingLine2: "Something",
            headingLine3: "That Performs",
            description: "Have a project in mind or want to grow your brand on social? We'd love to hear from you. Tell us about your goals, and we'll help you turn them into high-performing content and strategies that deliver real results.",
            ctaText: "Get in Touch",
            brandsPartneredLabel: "Brands Partnered",
            brandsPartneredSubtext: "Trusted by fast-growing and established brands",
            ugcDeliveredLabel: "UGC Delivered",
            ugcDeliveredSubtext: "Scroll-stopping videos crafted to convert and perform",
            seo: { metaTitle: "Contact Us | SUP", metaDescription: "Get in touch with our team." },
        });
        console.log("✅ Contact content seeded");
    } else {
        console.log("⏩ Contact already exists, skipping");
    }

    // ---- Team ----
    const teamCount = await TeamMember.countDocuments();
    if (teamCount === 0) {
        await TeamMember.insertMany([
            {
                name: "Khushi",
                role: "Founder & CEO",
                subtitle: "Content Creator",
                description: "Khushi brings the creative vision behind Social Up Marketing. With a strong understanding of content, branding, and audience behavior, she focuses on crafting authentic narratives that connect brands with people.",
                image: "/images/khushi.png",
                socials: [{ platform: "instagram", href: "https://www.instagram.com/" }],
                order: 0,
            },
            {
                name: "Aditya",
                role: "Co-Founder & COO",
                subtitle: "Business & Strategy",
                description: "Aditya drives the strategic and operational backbone of Social Up Marketing. He focuses on scaling client results through data-driven decision-making and systematic processes.",
                image: "/images/aditya.png",
                socials: [{ platform: "linkedin", href: "https://www.linkedin.com/" }],
                order: 1,
            },
        ]);
        console.log("✅ Team seeded");
    } else {
        console.log("⏩ Team already exists, skipping");
    }

    // ---- About ----
    const aboutDoc = await AboutContent.findOne();
    if (!aboutDoc) {
        await AboutContent.create({
            hero: { headingLine1: "About", headingAccentWord: "Us", subtitle: "We're a team of storytellers, strategists, and creators passionate about building brands that resonate." },
            foundersSection: { sectionLabel: "Founders", headingLine1: "The", headingCrossWord: "People", headingLine2: "Behind", headingAccentWord: "Brand", headingLine3: "the" },
            journey: {
                sectionLabel: "Our Journey",
                headingLine1: "How It", headingItalicWord: "All", headingLine2: "Started",
                items: [
                    { date: "Aug, 2024", title: "Started Content Creating", image: "/images/journey/journey1.png", rotate: -3.85, translate: "0px" },
                    { date: "Dec, 2024", title: "Reel Got Viral", image: "/images/journey/journey2.png", rotate: 2.28, translate: "0px" },
                    { date: "March, 2025", title: "Started Our Agency!", image: "/images/journey/journey3.png", rotate: -3.29, translate: "50px" },
                    { date: "Nov, 2025", title: "Reached 1B Organic Views", image: "/images/journey/journey4.png", rotate: 3.43, translate: "0px" },
                    { date: "Jan, 2026", title: "Served 100+ Brands", image: "/images/journey/journey5.png", rotate: -4.17, translate: "30px" },
                ],
            },
            vision: { headingLine1: "Our", headingAccentWord: "Vision", body: "" },
            seo: { metaTitle: "About Us | SUP", metaDescription: "Learn about the team behind SUP." },
        });
        console.log("✅ About content seeded");
    } else {
        console.log("⏩ About already exists, skipping");
    }

    await mongoose.disconnect();
    console.log("🎉 Seeding complete!");
}

main().catch((err) => { console.error(err); process.exit(1); });
