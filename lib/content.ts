import { unstable_cache } from "next/cache";
import { connectDB } from "./mongodb";
import { HomepageContent } from "@/models/HomepageContent";
import { AboutContent } from "@/models/AboutContent";
import { ContactContent } from "@/models/ContactContent";
import { Service } from "@/models/Service";
import { CaseStudy } from "@/models/CaseStudy";
import { Testimonial } from "@/models/Testimonial";
import { FAQ } from "@/models/FAQ";
import { MarqueeLogo } from "@/models/MarqueeLogo";
import { TeamMember } from "@/models/TeamMember";
import { Blog } from "@/models/Blog";
import HowWeWork from "@/models/HowWeWork";
import { Showcase } from "@/models/Showcase";
import { LandingPage } from "@/models/LandingPage";

const CACHE_TIME: false | number = false; // Disable time-based revalidation, use on-demand revalidation (revalidateTag)

const DEFAULT_HOMEPAGE = {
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
    blogsSeo: {
        metaTitle: "Insights & Updates | SUP",
        metaDescription: "Dive into our latest strategies, industry trends, and creative insights to help your brand grow authentically.",
    },
    caseStudiesSeo: {
        metaTitle: "Success Stories & Case Studies | SUP",
        metaDescription: "Read how we partner with brands to scale their social presence and deliver high-performance UGC.",
    },
    footer: {
        instagram: "https://instagram.com",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        facebook: "https://facebook.com",
        youtube: "https://youtube.com",
        followUsText: "Follow Us On",
    },
    contactUs: {
        headingLine1: "Start",
        headingItalicWord: "the",
        headingLine2: "Conversation",
        description: "Ready to grow your brand with content that performs? Share your details and tell us about your goals.",
        ctaText: "Schedule a Call on Calendly",
        ctaLink: "/contact-us",
    },
    ctaSection: {
        media1: {
            src: "/images/khushi.png",
            type: "image",
        },
        media2: {
            src: "/images/aman.png",
            type: "image",
        },
        headingLine1: "READY TO",
        headingLine2: "GROW YOUR",
        headingLine3: "BRAND?",
        ctaText: "Book a Call on Topmate",
        ctaLink: "/contact",
    },
};

const DEFAULT_ABOUT = {
    hero: { 
        headingLine1: "About", 
        headingAccentWord: "Us", 
        subtitle: "We're a team of storytellers, strategists, and creators passionate about building brands that resonate.",
        media1Type: "image",
        media2Type: "image",
        media3Type: "image",
        media4Type: "image"
    },
    foundersSection: { sectionNumber: "01", sectionLabel: "Founders", headingLine1: "The", headingCrossWord: "People", headingLine2: "Behind", headingAccentWord: "Brand", headingLine3: "the" },
    journey: {
        sectionNumber: "02",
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
};

const DEFAULT_CONTACT = {
    headingLine1: "Ready to",
    headingCrossWord: "Elevate",
    headingLine2: "Your Brand?",
    headingLine3: "",
    description: "Have a project in mind or want to grow your brand on social? We'd love to hear from you. Tell us about your goals, and we'll help you turn them into high-performing content and strategies that deliver real results.",
    ctaText: "Get in Touch",
    ctaLink: "/contact-us",
    brandsPartneredLabel: "Brands Partnered",
    brandsPartneredSubtext: "Trusted by fast-growing and established brands",
    ugcDeliveredLabel: "UGC Delivered",
    ugcDeliveredSubtext: "Scroll-stopping videos crafted to convert and perform",
    contactInfo: { email: "", phone: "", address: "" },
    mapEmbedUrl: "",
    seo: { metaTitle: "Contact Us | SUP", metaDescription: "Get in touch with our team." },
};

const DEFAULT_SERVICES = [
    { _id: "default-1", slug: "ugc", name: "UGC", count: "01", shortDescription: "User Generated Content", order: 0, status: "published", link: "/services/ugc", iconOrImage: "", fullContent: null, items: ["Creator sourcing & management", "Script & brief writing", "Content review & approval", "Usage rights management", "Performance tracking"] },
    { _id: "default-2", slug: "social-media-marketing", name: "Social Media Marketing", count: "02", shortDescription: "Social Media Marketing", order: 1, status: "published", link: "/services/social-media-marketing", iconOrImage: "", fullContent: null, items: ["Platform strategy", "Content calendar", "Community management", "Paid social integration", "Analytics & reporting"] },
    { _id: "default-3", slug: "performance-marketing", name: "Performance Marketing", count: "03", shortDescription: "Paid Social & Search Ads", order: 2, status: "published", link: "/services/performance-marketing", iconOrImage: "", fullContent: null, items: ["Creative testing framework", "Meta & Google Ads architecture", "Audience segmentation", "Continuous ROAS & CPA optimization"] },
    { _id: "default-4", slug: "personal-branding", name: "Personal Branding", count: "04", shortDescription: "Executive & Founder Branding", order: 3, status: "published", link: "/services/personal-branding", iconOrImage: "", fullContent: null, items: ["Founder positioning strategy", "Ghostwriting for LinkedIn & X", "Keynote excerpts & clips", "Authority network building"] },
];

const DEFAULT_CASE_STUDIES = [
    { _id: "default-1", slug: "sunday-4-paws", brandName: "Sunday 4 Paws", title: "Pet Brand", serviceName: "SMM", description: "We partnered with a growing pet brand to strengthen their social presence and expand organic reach through relatable, creator-style short-form content.", imageSrc: "/images/caseStudies/pet.png", imageCaption: "Pet Brand", card1: "Short Form Reel Created", card1Number: "10+", card2: "Increase in reach compared to previous performance", card2Number: "90%", status: "published", order: 0, showOnHomepage: true, link: "/case-studies/sunday-4-paws", highlights: [] },
    { _id: "default-2", slug: "giva", brandName: "Giva", title: "Jewellery Brand", serviceName: "UGC", description: "Premium jewellery brand needing authentic UGC to reach new audiences.", imageSrc: "/images/caseStudies/giva.png", imageCaption: "Giva", card1: "UGC Videos Created", card1Number: "25+", card2: "Increase in engagement rate", card2Number: "75%", status: "published", order: 1, showOnHomepage: true, link: "/case-studies/giva", highlights: [], fullContent: null },
];

const DEFAULT_TESTIMONIALS = [
    { _id: "default-1", name: "Sarah M.", role: "Marketing Director", image: "/images/testimonial/person.png", content: "The UGC content they created for us drove a 90% increase in reach. Absolutely game-changing.", gradient: "purple", rating: 5, order: 0, orbitSrc: "/images/testimonial/swiggy.png", orbitAlt: "Swiggy", orbitRing: "inner", orbitAngle: 45, featured: false },
    { _id: "default-2", name: "James T.", role: "E-commerce Founder", image: "/images/testimonial/person.png", content: "Our social media went from stagnant to explosive growth in just 3 months. Incredible results.", gradient: "green", rating: 5, order: 1, orbitSrc: "/images/testimonial/boat.png", orbitAlt: "boAt", orbitRing: "outer", orbitAngle: 180, featured: false },
    { _id: "default-3", name: "Priya K.", role: "Brand Manager", image: "/images/testimonial/person.png", content: "Professional, creative, and results-driven. They understood our brand voice perfectly.", gradient: "purple", rating: 5, order: 2, orbitSrc: "/images/testimonial/myntra.png", orbitAlt: "Myntra", orbitRing: "inner", orbitAngle: 270, featured: false },
];

const DEFAULT_MARQUEE = [
    { _id: "default-1", src: "/images/logos/swiggy.png", alt: "Swiggy", order: 0 },
    { _id: "default-2", src: "/images/logos/boat.png", alt: "boAt", order: 1 },
    { _id: "default-3", src: "/images/logos/myntra.png", alt: "Myntra", order: 2 },
    { _id: "default-4", src: "/images/logos/meta.png", alt: "Meta", order: 3 },
    { _id: "default-5", src: "/images/logos/amazon.png", alt: "Amazon", order: 4 },
];

const DEFAULT_FAQS = [
    { _id: "default-1", question: "What services do you offer?", answer: "We specialize in UGC content creation and social media marketing, helping brands grow through authentic content and performance-driven social strategies.", pages: ["homepage", "contact", "about", "services"], order: 0 },
    { _id: "default-2", question: "How long does it take to see results?", answer: "Most clients start seeing measurable improvements in reach and engagement within 30–60 days, with significant results typically appearing within 90 days.", pages: ["homepage", "contact", "about", "services"], order: 1 },
    { _id: "default-3", question: "Do you work with small businesses?", answer: "Absolutely. We work with brands of all sizes, from early-stage startups to established enterprises, tailoring our strategies to your budget and goals.", pages: ["homepage", "contact", "about", "services"], order: 2 },
];

const DEFAULT_TEAM = [
    { _id: "default-1", name: "Khushi", role: "Founder & CEO", subtitle: "Content Creator", description: "Khushi brings the creative vision behind Social Up Marketing.", image: "/images/khushi.png", socials: [{ platform: "instagram", href: "https://www.instagram.com/" }], order: 0 },
    { _id: "default-2", name: "Aditya", role: "Co-Founder & COO", subtitle: "Business & Strategy", description: "Aditya drives the strategic and operational backbone of Social Up Marketing.", image: "/images/aditya.png", socials: [{ platform: "linkedin", href: "https://www.linkedin.com/" }], order: 1 },
];

const DEFAULT_SHOWCASE = [
    {
        _id: "default-1",
        title: "Design",
        category: "Branding",
        badge: "PACKAGING",
        description: "Logos, graphics, and more to capture your brand's story, attract attention, and connect with your audience.",
        accentColor: "#7E3BED",
        frontImages: [
            { src: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop", alt: "Design 1", className: "top-0 left-4 w-48 h-64 z-10" },
            { src: "https://images.unsplash.com/photo-1561070791-26c11d204a3d?q=80&w=800&auto=format&fit=crop", alt: "Design 2", className: "bottom-4 right-2 w-32 h-24 z-20" }
        ],
        backImages: [
            "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1634942537034-2feb10034a1a?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop"
        ],
        order: 0,
        status: "published"
    },
    {
        _id: "default-2",
        title: "Content",
        category: "Strategy",
        badge: "STRATEGY",
        description: "Engaging, impactful writing that captures attention, tells your story, and drives results",
        accentColor: "#FF6B6B",
        frontImages: [
            { src: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?q=80&w=800&auto=format&fit=crop", alt: "Content 1", className: "top-4 left-4 w-48 h-40 z-10" },
            { src: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop", alt: "Content 2", className: "bottom-8 right-4 w-40 h-32 z-20" }
        ],
        backImages: [
            "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1542435503-956c469947f6?q=80&w=400&auto=format&fit=crop"
        ],
        order: 1,
        status: "published"
    },
    {
        _id: "default-3",
        title: "Social Media",
        category: "Growth",
        badge: "SOCIAL",
        description: "We handle your social media, so you can focus on growing your community effectively.",
        accentColor: "#B6F65B",
        frontImages: [
            { src: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop", alt: "Social 1", className: "top-2 left-2 w-40 h-40 z-10" },
            { src: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=800&auto=format&fit=crop", alt: "Social 2", className: "top-12 right-2 w-44 h-56 z-20" }
        ],
        backImages: [
            "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611162618071-b39a2dd7f5df?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c20e?q=80&w=400&auto=format&fit=crop"
        ],
        order: 2,
        status: "published"
    },
    {
        _id: "default-4",
        title: "Performance",
        category: "Ads",
        badge: "MARKETING",
        description: "Target your ideal audience and boost conversions with expertly crafted and managed ads.",
        accentColor: "#4834d4",
        frontImages: [
            { src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop", alt: "Ads 1", className: "top-4 left-4 w-40 h-40 z-10" },
            { src: "https://images.unsplash.com/photo-1551288049-bbbda536639a?q=80&w=800&auto=format&fit=crop", alt: "Ads 2", className: "bottom-4 right-4 w-44 h-44 z-20" }
        ],
        backImages: [
            "https://images.unsplash.com/photo-1551288049-bbbda536639a?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=400&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1535148636454-a1705c5d644d?q=80&w=400&auto=format&fit=crop"
        ],
        order: 3,
        status: "published"
    }
];

// Reusable serialize safely
const serialize = (obj: any) => JSON.parse(JSON.stringify(obj));

const DEFAULT_BLOGS = [
    {
        _id: "default-1",
        slug: "future-of-ugc-marketing",
        title: "The Future of UGC Marketing in 2026",
        category: "Marketing",
        author: "SUP Team",
        readTime: "6 min read",
        publishDate: new Date().toISOString(),
        excerpt: "Discover how User Generated Content is evolving and why authenticity is becoming the most valuable currency in digital marketing.",
        coverImage: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1074&auto=format&fit=crop",
        coverImageAlt: "Digital Marketing Analytics",
        titleLine1: "The Future",
        titleCrossWord: "of UGC",
        titleLine2: "Marketing",
        introHeading: "Why Authenticity Matters",
        introText: "In an era of AI-generated content, real human stories are more important than ever. Users can sense when content is forced or artificial. UGC provides the raw, unpolished, and genuine perspective that modern consumers crave.",
        section1Heading: "The Shift to Community-Led Growth",
        section1Text: "Brands are no longer just talking to audiences; they are building communities. By leveraging the voices of their existing customers, companies can create a self-sustaining cycle of trust and brand loyalty that traditional advertising simply cannot match.",
        quoteText: "Authenticity is the soul of modern content strategy. It's not about being perfect; it's about being real.",
        quoteAuthor: "SUP",
        section2Heading: "Metrics That Actually Matter",
        section2Text: "Forget vanity metrics like likes and followers. Engagement and conversion are driven by deep brand connection. We analyze how high-quality UGC translates directly into customer acquisition costs and long-term lifetime value.",
        conclusionHeading: "Stay Ahead of the Curve",
        conclusionText: "The brands that win in 2026 will be those that embrace raw, unpolished, and real content. Start building your creator network today to secure your place in the next evolution of digital commerce.",
        status: "published"
    },
    {
        _id: "default-2",
        slug: "branding-for-gen-z",
        title: "Branding for Gen Z: Rules You Need to Break",
        category: "Branding",
        author: "Agency Lead",
        readTime: "4 min read",
        publishDate: new Date().toISOString(),
        excerpt: "Traditional branding playbooks are failing with the next generation. Learn the new variables of Gen Z loyalty and engagement.",
        coverImage: "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=1031&auto=format&fit=crop",
        coverImageAlt: "Creative Branding",
        titleLine1: "Branding",
        titleCrossWord: "for Gen Z",
        titleLine2: "Strategies",
        introHeading: "The New Rules of Engagement",
        introText: "Gen Z values transparency over perfection. Research shows that 82% of Gen Z consumers trust a brand more if it uses real customers in its advertising. If your brand looks too polished, you've already lost the attention of the world's most influential cohort.",
        section1Heading: "Micro-Influencers vs Mega-Stars",
        section1Text: "Relatability is trending higher than aspiration. We explore why 'mid-tier' creators often drive up to 60% higher engagement rates than celebrities, and how their niche communities provide a direct line to targeted consumer segments.",
        quoteText: "If it looks like an ad, they'll skip it in 0.5 seconds. If it looks like a friend's recommendation, they'll watch to the end.",
        quoteAuthor: "Gen Z Research",
        section2Heading: "Visual Language of the Future",
        section2Text: "Bold colors, kinetic typography, and fast-paced editing define the current aesthetic. Brands need to adapt their visual identity to feel native to platforms like TikTok and Reels while maintaining a cohesive core message.",
        conclusionHeading: "Evolution is Constant",
        conclusionText: "Don't build a static brand. Build an evolving identity that can adapt to changing trends while staying true to its values. Gen Z doesn't want a corporate entity; they want a brand with a personality.",
        status: "published"
    }
];

export const getHomepageContent = unstable_cache(
    async () => {
        const conn = await connectDB();
        if (!conn) return DEFAULT_HOMEPAGE;
        try {
            const doc = await HomepageContent.findOne().lean();
            if (!doc) {
                console.warn("⚠️ [CMS] Homepage content missing in MongoDB. Returning defaults.");
                return DEFAULT_HOMEPAGE;
            }
            return serialize(doc);
        } catch {
            return DEFAULT_HOMEPAGE;
        }
    },
    ["content_homepage"],
    { tags: ["homepage"], revalidate: CACHE_TIME }
);

export const getAboutContent = unstable_cache(
    async () => {
        const conn = await connectDB();
        if (!conn) return DEFAULT_ABOUT;
        try {
            const doc = await AboutContent.findOne().lean();
            if (!doc) {
                console.warn("⚠️ [CMS] About content missing in MongoDB. Returning defaults.");
                return DEFAULT_ABOUT;
            }
            return serialize(doc);
        } catch {
            return DEFAULT_ABOUT;
        }
    },
    ["content_about"],
    { tags: ["about"], revalidate: CACHE_TIME }
);

export const getContactContent = unstable_cache(
    async () => {
        const conn = await connectDB();
        if (!conn) return DEFAULT_CONTACT;
        try {
            const doc = await ContactContent.findOne().lean();
            if (!doc) {
                console.warn("⚠️ [CMS] Contact content missing in MongoDB. Returning defaults.");
                return DEFAULT_CONTACT;
            }
            return serialize(doc);
        } catch {
            return DEFAULT_CONTACT;
        }
    },
    ["content_contact"],
    { tags: ["contact"], revalidate: CACHE_TIME }
);

export const getServices = unstable_cache(
    async () => {
        const conn = await connectDB();
        if (!conn) return DEFAULT_SERVICES;
        try {
            const docs = await Service.find({ status: "published" }).sort({ order: 1 }).lean();
            if (!docs || docs.length === 0) {
                console.warn("⚠️ [CMS] Services missing in MongoDB. Returning defaults.");
                return DEFAULT_SERVICES;
            }
            const normalized = docs.map((doc: any) => {
                const s = { ...doc };
                if (s.slug === "smm") {
                    s.slug = "social-media-marketing";
                    s.link = "/services/social-media-marketing";
                }
                return s;
            });
            return serialize(normalized);
        } catch {
            return DEFAULT_SERVICES;
        }
    },
    ["content_services"],
    { tags: ["services"], revalidate: CACHE_TIME }
);

export const getServiceBySlug = (slug: string) => unstable_cache(
    async () => {
        const canonicalSlug = slug === "smm" ? "social-media-marketing" : slug;
        const conn = await connectDB();
        if (!conn) {
            const fallback = DEFAULT_SERVICES.find(s => s.slug === canonicalSlug || s.slug === slug);
            return fallback ? serialize(fallback) : null;
        }
        try {
            const doc = await Service.findOne({ 
                slug: { $in: [canonicalSlug, slug] }, 
                status: "published" 
            }).lean();
            if (!doc) {
                console.warn(`⚠️ [CMS] Service '${slug}' missing in MongoDB.`);
                const fallback = DEFAULT_SERVICES.find(s => s.slug === canonicalSlug || s.slug === slug);
                return fallback ? serialize(fallback) : null;
            }
            const res = serialize(doc);
            if (res.slug === "smm") {
                res.slug = "social-media-marketing";
                res.link = "/services/social-media-marketing";
            }
            return res;
        } catch {
            const fallback = DEFAULT_SERVICES.find(s => s.slug === canonicalSlug || s.slug === slug);
            return fallback ? serialize(fallback) : null;
        }
    },
    ["content_service_slug", slug],
    { tags: ["services"], revalidate: CACHE_TIME }
)();

export const getCaseStudies = (onlyFeatured = false) => unstable_cache(
    async () => {
        const conn = await connectDB();
        if (!conn) {
            if (onlyFeatured) return serialize(DEFAULT_CASE_STUDIES.filter((c: any) => c.showOnHomepage !== false));
            return serialize(DEFAULT_CASE_STUDIES);
        }
        try {
            const query: any = { status: "published" };
            if (onlyFeatured) query.showOnHomepage = true;
            const docs = await CaseStudy.find(query).sort({ order: 1 }).lean();
            if (!docs || docs.length === 0) {
                console.warn("⚠️ [CMS] Case Studies missing in MongoDB. Returning defaults.");
                if (onlyFeatured) return serialize(DEFAULT_CASE_STUDIES.filter((c: any) => c.showOnHomepage !== false));
                return serialize(DEFAULT_CASE_STUDIES);
            }
            return serialize(docs);
        } catch {
            if (onlyFeatured) return serialize(DEFAULT_CASE_STUDIES.filter((c: any) => c.showOnHomepage !== false));
            return serialize(DEFAULT_CASE_STUDIES);
        }
    },
    ["content_case_studies", onlyFeatured.toString()],
    { tags: ["case-studies"], revalidate: CACHE_TIME }
)();

export const getCaseStudyBySlug = (slug: string) => unstable_cache(
    async () => {
        const clean = slug.replace(/^-+|-+$/g, "");
        const possibleSlugs = Array.from(new Set([
            slug,
            clean,
            `-${clean}`,
            `-${clean}-`,
            `${clean}-`,
            ...(clean === "jimmys-beverages" || slug === "jimmys-beverages" ? ["jimmybeverage", "jimmys-beverages"] : [])
        ]));
        const conn = await connectDB();
        if (!conn) {
            const fallback = DEFAULT_CASE_STUDIES.find(c => possibleSlugs.includes(c.slug));
            return fallback ? serialize(fallback) : null;
        }
        try {
            const doc = await CaseStudy.findOne({ slug: { $in: possibleSlugs }, status: "published" }).lean();
            if (!doc) {
                console.warn(`⚠️ [CMS] Case Study '${slug}' missing in MongoDB.`);
                const fallback = DEFAULT_CASE_STUDIES.find(c => possibleSlugs.includes(c.slug));
                return fallback ? serialize(fallback) : null;
            }
            const res = serialize(doc);
            res.slug = (res.slug || "").replace(/^-+|-+$/g, "");
            if (res.slug === "jimmybeverage") {
                res.slug = "jimmys-beverages";
            }
            return res;
        } catch {
            const fallback = DEFAULT_CASE_STUDIES.find(c => possibleSlugs.includes(c.slug));
            return fallback ? serialize(fallback) : null;
        }
    },
    ["content_casestudy_slug", slug],
    { tags: ["case-studies"], revalidate: CACHE_TIME }
)();

export const getTestimonials = unstable_cache(
    async () => {
        const conn = await connectDB();
        if (!conn) return DEFAULT_TESTIMONIALS;
        try {
            const docs = await Testimonial.find().sort({ order: 1 }).lean();
            if (!docs || docs.length === 0) {
                console.warn("⚠️ [CMS] Testimonials missing in MongoDB. Returning defaults.");
                return DEFAULT_TESTIMONIALS;
            }
            return serialize(docs);
        } catch {
            return DEFAULT_TESTIMONIALS;
        }
    },
    ["content_testimonials"],
    { tags: ["testimonials"], revalidate: CACHE_TIME }
);

export const getFAQs = (pageFilter?: string) => unstable_cache(
    async () => {
        const conn = await connectDB();
        if (!conn) {
            if (pageFilter) return serialize(DEFAULT_FAQS.filter(f => f.pages.includes(pageFilter)));
            return DEFAULT_FAQS;
        }
        try {
            const query = pageFilter ? { pages: pageFilter } : {};
            const docs = await FAQ.find(query).sort({ order: 1 }).lean();
            if (!docs || docs.length === 0) {
                console.warn(`⚠️ [CMS] FAQs missing in MongoDB for page '${pageFilter || "all"}'. Returning defaults.`);
                if (pageFilter) return serialize(DEFAULT_FAQS.filter(f => f.pages.includes(pageFilter)));
                return DEFAULT_FAQS;
            }
            return serialize(docs);
        } catch {
            if (pageFilter) return serialize(DEFAULT_FAQS.filter(f => f.pages.includes(pageFilter)));
            return DEFAULT_FAQS;
        }
    },
    ["content_faqs", pageFilter || "all"],
    { tags: ["faqs"], revalidate: CACHE_TIME }
)();

export const getMarqueeLogos = unstable_cache(
    async () => {
        const conn = await connectDB();
        if (!conn) return DEFAULT_MARQUEE;
        try {
            const docs = await MarqueeLogo.find().sort({ order: 1 }).lean();
            if (!docs || docs.length === 0) {
                console.warn("⚠️ [CMS] Marquee Logos missing in MongoDB. Returning defaults.");
                return DEFAULT_MARQUEE;
            }
            return serialize(docs);
        } catch {
            return DEFAULT_MARQUEE;
        }
    },
    ["content_marquee"],
    { tags: ["marquee"], revalidate: CACHE_TIME }
);

export const getTeamMembers = unstable_cache(
    async () => {
        const conn = await connectDB();
        if (!conn) return DEFAULT_TEAM;
        try {
            const docs = await TeamMember.find().sort({ order: 1 }).lean();
            if (!docs || docs.length === 0) {
                console.warn("⚠️ [CMS] Team Members missing in MongoDB. Returning defaults.");
                return DEFAULT_TEAM;
            }
            return serialize(docs);
        } catch {
            return DEFAULT_TEAM;
        }
    },
    ["content_team"],
    { tags: ["team"], revalidate: CACHE_TIME }
);

export const PURGED_BLOG_SLUGS = new Set([
    "marketing",
    "marketing-",
    "marketing-insights",
    "marketing-insights-",
    "marketing-founder-insights",
    "founder-marketing-insight",
    "founder-marketing-insights",
    "insights-marketing-trends",
    "marketing-insights-trends",
    "marketing-trends",
    "ads-marketing"
]);

export const getBlogs = unstable_cache(
    async () => {
        const conn = await connectDB();
        if (!conn) return DEFAULT_BLOGS;
        try {
            const docs = await Blog.find({ status: "published" })
                .select("slug title category author readTime publishDate excerpt coverImage coverImageAlt createdAt updatedAt status seo introText section1Text")
                .sort({ createdAt: -1 })
                .lean();
            if (!docs || docs.length === 0) {
                console.warn("⚠️ [CMS] Blogs missing in MongoDB. Returning defaults.");
                return DEFAULT_BLOGS;
            }
            const filteredDocs = (docs || []).filter((b: any) => {
                const s = (b.slug || "").toLowerCase().trim();
                const cleanS = s.replace(/^-+|-+$/g, "");
                return !PURGED_BLOG_SLUGS.has(s) && !PURGED_BLOG_SLUGS.has(cleanS);
            });
            return serialize(filteredDocs);
        } catch {
            return DEFAULT_BLOGS;
        }
    },
    ["content_blogs"],
    { tags: ["blogs"], revalidate: CACHE_TIME }
);

export const getBlogBySlug = (slug: string) => unstable_cache(
    async () => {
        const clean = slug.replace(/^-+|-+$/g, "");
        if (PURGED_BLOG_SLUGS.has(slug) || PURGED_BLOG_SLUGS.has(clean)) {
            return null;
        }
        const possibleSlugs = Array.from(new Set([
            slug,
            clean,
            `-${clean}`,
            `-${clean}-`,
            `${clean}-`
        ]));
        const conn = await connectDB();
        if (!conn) {
            const defaultBlog = DEFAULT_BLOGS.find(b => possibleSlugs.includes(b.slug));
            return defaultBlog ? defaultBlog : null;
        }
        try {
            const doc = await Blog.findOne({ slug: { $in: possibleSlugs }, status: "published" }).lean();
            if (!doc) {
                console.warn(`⚠️ [CMS] Blog '${slug}' missing in MongoDB. Checking defaults.`);
                const defaultBlog = DEFAULT_BLOGS.find(b => possibleSlugs.includes(b.slug));
                if (defaultBlog) return defaultBlog;
                return null;
            }
            const res = serialize(doc);
            res.slug = (res.slug || "").replace(/^-+|-+$/g, "");
            return res;
        } catch {
            const defaultBlog = DEFAULT_BLOGS.find(b => possibleSlugs.includes(b.slug));
            return defaultBlog ? defaultBlog : null;
        }
    },
    ["content_blog_slug", slug],
    { tags: ["blogs"], revalidate: CACHE_TIME }
)();

export const getHowWeWork = unstable_cache(
    async () => {
        const conn = await connectDB();
        if (!conn) return [];
        try {
            const docs = await HowWeWork.find({ status: "published" }).sort({ order: 1 }).lean();
            if (!docs || docs.length === 0) {
                console.warn("⚠️ [CMS] How We Work steps missing in MongoDB.");
                return [];
            }
            return serialize(docs);
        } catch {
            return [];
        }
    },
    ["content_how_we_work"],
    { tags: ["how-we-work"], revalidate: CACHE_TIME }
);

export const getShowcase = unstable_cache(
    async () => {
        const conn = await connectDB();
        if (!conn) return DEFAULT_SHOWCASE;
        try {
            const docs = await Showcase.find({ status: "published" }).sort({ order: 1 }).lean();
            if (!docs || docs.length === 0) {
                console.warn("⚠️ [CMS] Showcase items missing in MongoDB. Returning defaults.");
                return DEFAULT_SHOWCASE;
            }
            return serialize(docs);
        } catch {
            return DEFAULT_SHOWCASE;
        }
    },
    ["content_showcase"],
    { tags: ["showcase"], revalidate: CACHE_TIME }
);

export const getLandingPage = (slug: string) => unstable_cache(
    async () => {
        const conn = await connectDB();
        if (!conn) return null;
        try {
            const doc = await LandingPage.findOne({ slug }).lean();
            if (!doc) {
                console.warn(`⚠️ [CMS] Landing page '${slug}' missing in MongoDB.`);
                return null;
            }
            return serialize(doc);
        } catch {
            return null;
        }
    },
    ["content_landing_page", slug],
    { tags: ["landing-pages"], revalidate: CACHE_TIME }
)();
