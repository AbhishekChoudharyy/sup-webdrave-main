"use client";

import Image from "next/image";
import TextWithCross from "../small/TextWithCross";
import { motion } from "framer-motion";

interface BlogHeroProps {
  titleLine1: string;
  titleCrossWord: string;
  titleLine2: string;
  title: string;
  category: string;
  author: string;
  readTime: string;
  publishDate: string;
  coverImage: string;
  coverImageAlt?: string;
}

const BlogHero = ({
  titleLine1,
  titleCrossWord,
  titleLine2,
  title,
  category,
  author,
  readTime,
  publishDate,
  coverImage,
  coverImageAlt,
}: BlogHeroProps) => {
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
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-[60vh] lg:min-h-[70vh] flex flex-col lg:flex-row items-center justify-center pt-32 pb-10 w-full relative max-w-7xl mx-auto px-5 sm:px-8 gap-10 lg:gap-16"
    >
      {/* LEFT: Meta, Title, Author */}
      <motion.div 
        variants={itemVariants}
        className="flex flex-col items-start justify-center w-full lg:w-[50%] z-10 order-2 lg:order-1">
        {/* Meta info above title */}
        <div className="flex flex-wrap items-center gap-3 mb-6 text-[10px] md:text-sm font-bold text-gray-500 uppercase tracking-widest">
          <span className="text-primary-2 px-3 py-1 bg-primary-2/10 rounded-full">{category || "Insights"}</span>
          {publishDate && <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />}
          {publishDate && <span>{new Date(publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>}
          <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
          <span>{readTime || "5 MIN READ"}</span>
        </div>

        {/* Dynamic Title if provided, else fallback to standard title */}
        {titleLine1 || titleCrossWord || titleLine2 ? (
          <h1 className="font-Gilroy font-bold text-3xl sm:text-5xl md:text-6xl xl:text-7xl leading-tight tracking-tight text-foreground max-w-3xl mb-8 text-left">
            {titleLine1}{" "}
            {titleCrossWord && (
              <TextWithCross
                text={titleCrossWord}
                top={12}
                left={-2}
                className="font-normal"
              />
            )}{" "}
            {titleLine2}
          </h1>
        ) : (
          <h1 className="font-Gilroy font-bold text-3xl sm:text-5xl md:text-6xl xl:text-7xl leading-tight tracking-tight text-foreground max-w-3xl mb-8 break-words text-left">
            {title}
          </h1>
        )}

        <div className="flex items-center gap-4 mb-4 lg:mb-10">
          <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-foreground flex items-center justify-center text-base lg:text-lg font-bold text-background uppercase shadow-md">
            {author ? author.charAt(0) : "S"}
          </div>
          <div className="flex flex-col items-start">
            <span className="text-sm lg:text-base font-bold text-foreground uppercase tracking-wide">Written by</span>
            <span className="text-sm lg:text-base text-foreground/70 font-medium">{author || "SUP Team"}</span>
          </div>
        </div>
      </motion.div>

      <motion.div 
        variants={itemVariants}
        className="w-full lg:w-[50%] flex items-center justify-center order-1 lg:order-2">
        <div className="relative w-full aspect-[4/3] max-h-[50vh] md:max-h-[60vh] lg:max-h-[80vh] max-w-2xl rounded-[1.5rem] md:rounded-[3rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.10)] bg-background group border-none">
          {coverImage ? (
            <Image
              src={coverImage}
              alt={coverImageAlt || title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-secondary flex items-center justify-center text-foreground/50">
              <span className="font-bold tracking-widest uppercase">No Cover Image</span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>
      </motion.div>
    </motion.section>
  );
};


export default BlogHero;
