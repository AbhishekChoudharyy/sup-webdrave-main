"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { MoveRight } from "lucide-react";
import TextWithCross from "./small/TextWithCross";

// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

interface BlogCardProps {
  card: {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    coverImage: string;
    readTime: string;
    author: string;
    publishDate: string;
  };
}

const BlogCard = ({ card }: BlogCardProps) => {
  const {
    slug,
    title,
    excerpt,
    category,
    coverImage,
    readTime,
    author,
    publishDate,
  } = card;

  return (
    <Link
      href={`/blogs/${slug}`}
      className="group flex flex-col bg-[#F7F7F799] rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)] backdrop-blur-2xl transition-all duration-500 max-w-full h-full min-h-[400px] sm:min-h-[420px]"
    >
      {/* Image Container */}
      <div className="p-5 sm:p-6 pb-0 w-full overflow-hidden bg-transparent">
        <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-sm relative">
          {coverImage ? (
            <Image
              src={coverImage}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-secondary flex items-center justify-center text-center px-4">
              <span className="text-foreground/50 font-medium uppercase tracking-wide text-xs">No Image</span>
            </div>
          )}
        </div>
      </div>

      {/* Content Container */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow relative bg-transparent">
        <div className="flex items-center gap-3 mb-3 text-[11px] font-bold text-foreground/50 uppercase tracking-widest">
          {publishDate && <span>{new Date(publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>}
          {publishDate && <span className="w-1 h-1 rounded-full bg-foreground/20" />}
          <span>{readTime || "5 min read"}</span>
        </div>

        <h4 className="text-lg sm:text-xl font-bold text-foreground font-Gilroy leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {title}
        </h4>

        <p className="text-muted-foreground text-sm font-medium line-clamp-3 mb-4 flex-grow break-words">
          {excerpt}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-foreground/10 mt-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center text-[10px] font-bold text-background uppercase">
              {author ? author.charAt(0) : "S"}
            </div>
            <span className="text-xs font-bold text-foreground uppercase tracking-wide">{author || "SUP Team"}</span>
          </div>
          <div className="hidden sm:flex w-9 h-9 rounded-full bg-background group-hover:bg-primary group-hover:text-background text-foreground items-center justify-center transition-all -rotate-45 group-hover:rotate-0">
            <MoveRight size={16} strokeWidth={2.5} />
          </div>
        </div>
      </div>
    </Link>
  );
};

const BlogList = ({ blogs }: { blogs: any[] }) => {
  return (
    <section className="mt-28 sm:mt-44 px-3 sm:px-4 mx-auto w-full pb-24 overflow-x-hidden">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start w-full">
        {/* LEFT: Heading and description */}
        <div className="flex flex-col gap-4 lg:w-[40%] w-full mb-8 lg:mb-0">
          <span className="text-xs font-bold font-Gilroy uppercase tracking-widest text-primary">Social Up Marketing Blogs</span>
          <h1 className="font-Gilroy font-bold text-[1.75rem] xs:text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl leading-tight text-foreground">
            Thoughts That{" "}
            <TextWithCross
              text="Shape"
              top={16}
              left={-2}
              className="font-normal"
            />{' '}The <span className="text-background px-2 bg-primary">Future</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mt-4 text-sm sm:text-base font-medium text-left">
            Dive into our latest Social Up Marketing strategies, UGC playbooks, industry trends, and creative insights to help your brand grow authentically.
          </p>
        </div>

        {/* RIGHT: Swiper or grid */}
        <div className="w-full lg:w-[60%] overflow-hidden">
          {blogs && blogs.length > 0 ? (
            <div className="w-full relative">
              {/* Swiper for all screens, grid fallback for large screens if needed */}
              <div className="block [&_.swiper-button-next]:hidden sm:[&_.swiper-button-next]:flex [&_.swiper-button-prev]:hidden sm:[&_.swiper-button-prev]:flex [&_.swiper-button-next]:text-primary [&_.swiper-button-prev]:text-primary [&_.swiper-pagination-bullet]:bg-foreground/20 [&_.swiper-pagination-bullet-active]:bg-primary [&_.swiper-pagination-bullet-active]:w-6 [&_.swiper-pagination-bullet-active]:rounded-full transition-all">
                <Swiper
                  modules={[Navigation, Pagination]}
                  spaceBetween={16}
                  slidesPerView={1}
                  slidesPerGroup={1}
                  breakpoints={{
                    640: { slidesPerView: 1.2, slidesPerGroup: 1, spaceBetween: 20 },
                    768: { slidesPerView: 2, slidesPerGroup: 1, spaceBetween: 24 },
                    1200: { slidesPerView: 2, slidesPerGroup: 1, spaceBetween: 24 },
                  }}
                  pagination={{ clickable: true }}
                  navigation
                  style={{ paddingBottom: 48 }}
                >
                  {blogs.map((blog, index) => (
                    <SwiperSlide key={blog._id}>
                      <div className="h-full w-full mx-auto flex">
                        <BlogCard card={blog} />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          ) : (
            <div className="py-32 flex flex-col items-center justify-center text-center max-w-md mx-auto border border-gray-100 rounded-[3rem] bg-gray-50/50">
              <div className="w-16 h-16 rounded-3xl bg-gray-100 flex items-center justify-center text-gray-300 mb-6">
                <MoveRight size={24} className="rotate-45" />
              </div>
              <p className="text-xl font-bold font-Gilroy text-black">No Insights Published</p>
              <p className="text-muted-foreground text-sm mt-2">We are currently crafting our first insights. Check back soon for industry trends and strategies.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogList;
