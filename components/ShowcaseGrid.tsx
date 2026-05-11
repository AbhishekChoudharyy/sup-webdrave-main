'use client';

import React, { useState, useEffect } from 'react'
import BentoFlipCard from './small/BentoFlipCard';

interface ShowcaseItem {
  _id?: string;
  title: string;
  category: string;
  badge: string;
  description: string;
  accentColor: string;
  sticker1?: string;
  sticker2?: string;
  frontImages: Array<{ src: string; alt: string; className: string }>;
  backImages: string[];
}

// Fallback data in case API is unavailable
const FALLBACK_DATA: ShowcaseItem[] = [
  {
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
    ]
  },
  {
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
    ]
  },
  {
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
    ]
  },
  {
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
    ]
  }
];

const ShowcaseGrid = () => {
  const [showcaseData, setShowcaseData] = useState<ShowcaseItem[]>(FALLBACK_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShowcase = async () => {
      try {
        const res = await fetch('/api/public/showcase');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            const processedData = data.map((item, index) => {
              const fallbackItem = FALLBACK_DATA[index % FALLBACK_DATA.length];
              const processedFrontImages = (item.frontImages || []).map((img: any, imgIndex: number) => {
                const fallbackClassName = fallbackItem.frontImages[imgIndex % fallbackItem.frontImages.length].className;
                return {
                  ...img,
                  className: fallbackClassName
                };
              });
              return {
                ...item,
                frontImages: processedFrontImages
              };
            });
            setShowcaseData(processedData);
          }
        }
      } catch {
        // Use fallback data if API fails
        console.warn('Failed to fetch showcase data, using fallback');
      } finally {
        setLoading(false);
      }
    };

    fetchShowcase();
  }, []);

  if (loading) {
    return (
      <div className="pt-12 pb-20 px-4 sm:px-12 lg:px-20 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8 md:gap-10 lg:gap-12 items-start">
          {[...Array(4)].map((_, idx) => (
            <div key={idx} className="w-full aspect-square bg-gray-200 rounded-[20px] sm:rounded-[32px] animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="pt-12 pb-20 px-4 sm:px-12 lg:px-20 max-w-[1600px] mx-auto">
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8 md:gap-10 lg:gap-12 items-start">
        {showcaseData.map((data, idx) => (
          <div key={idx} className="flex justify-center w-full">
            <BentoFlipCard 
              {...data} 
              accentColor={idx % 2 === 0 ? "#985AFF" : "#B6F65B"} 
            />
          </div>
        ))}

      </div>
    </div>
  )
}

export default ShowcaseGrid