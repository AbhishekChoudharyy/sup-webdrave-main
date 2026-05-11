"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SwipeUp from "./SwipeUp";
import TextWithCross from "../small/TextWithCross";

gsap.registerPlugin(ScrollTrigger);

/* ─── Types ─────────────────────────────────────────────────── */
export interface TimelineStep {
    step: string;
    title: string;
    description: string;
}

export interface ZigZagTimelineProps {
    steps: TimelineStep[];
    sectionTitle?: string;
    sectionSubtitle?: string;
    sectionLabel?: string;
    sectionNumber?: string;
}

/* ─── Constants ─────────────────────────────────────────────── */
const NODE_RADIUS = 10;

/* ─── Component ─────────────────────────────────────────────── */
export default function ZigZagTimeline({
    steps,
    sectionTitle = "Our Process",
    sectionSubtitle = "How We Work",
    sectionLabel = "Process",
    sectionNumber = "02",
}: ZigZagTimelineProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const svgContainerRef = useRef<HTMLDivElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const glowPathRef = useRef<SVGPathElement>(null);
    const nodesRef = useRef<(SVGGElement | null)[]>([]);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    const [isMobile, setIsMobile] = useState(false);
    const [pathData, setPathData] = useState("");
    const [nodePositions, setNodePositions] = useState<
        { x: number; y: number }[]
    >([]);
    const [svgDims, setSvgDims] = useState({ width: 1200, height: 1200 });

    /* ── Responsive check ─── */
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    /* ── Compute path from card positions ──────────────────── */
    const computePath = useCallback(() => {
        const container = svgContainerRef.current;
        if (!container || cardsRef.current.length === 0) return;

        const containerRect = container.getBoundingClientRect();
        const w = containerRect.width;
        const nodes: { x: number; y: number }[] = [];

        cardsRef.current.forEach((card, i) => {
            if (!card) return;
            const cardRect = card.getBoundingClientRect();
            const isLeft = i % 2 === 0;

            // Node attachment point
            const nodeX = isMobile
                ? 24 // left-side track on mobile
                : isLeft
                    ? cardRect.right - containerRect.left + 24
                    : cardRect.left - containerRect.left - 24;
            const nodeY =
                cardRect.top - containerRect.top + cardRect.height / 2;

            nodes.push({ x: nodeX, y: nodeY });
        });

        if (nodes.length === 0) return;

        // Build SVG path
        const centerX = w / 2;
        let d = `M ${centerX} 0 `;

        nodes.forEach((node, i) => {
            if (i === 0) {
                const cp1y = node.y * 0.25;
                const cp2y = node.y * 0.65;
                d += `C ${centerX} ${cp1y}, ${node.x} ${cp2y}, ${node.x} ${node.y} `;
            } else {
                const prev = nodes[i - 1];
                const midY = (prev.y + node.y) / 2;
                d += `C ${prev.x} ${midY}, ${node.x} ${midY}, ${node.x} ${node.y} `;
            }
        });

        // Tail after last node
        const last = nodes[nodes.length - 1];
        d += `C ${last.x} ${last.y + 60}, ${centerX} ${last.y + 80}, ${centerX} ${last.y + 140}`;

        const totalHeight = last.y + 160;

        setPathData(d);
        setNodePositions(nodes);
        setSvgDims({ width: w, height: totalHeight });
    }, [isMobile]);

    useEffect(() => {
        // Wait for layout to settle, then compute
        const rafId = requestAnimationFrame(() => {
            computePath();
        });
        window.addEventListener("resize", computePath);
        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("resize", computePath);
        };
    }, [computePath, isMobile]);

    /* ── GSAP Animation ──────────────────────────────────────── */
    useEffect(() => {
        if (
            !pathRef.current ||
            !sectionRef.current ||
            nodePositions.length === 0
        )
            return;

        const ctx = gsap.context(() => {
            const path = pathRef.current!;
            const glowPath = glowPathRef.current;
            const totalLength = path.getTotalLength();

            // Initial states
            gsap.set(path, {
                strokeDasharray: totalLength,
                strokeDashoffset: totalLength,
            });
            if (glowPath) {
                gsap.set(glowPath, {
                    strokeDasharray: totalLength,
                    strokeDashoffset: totalLength,
                });
            }

            nodesRef.current.forEach((node) => {
                if (node)
                    gsap.set(node, {
                        scale: 0,
                        opacity: 0,
                        transformOrigin: "center center",
                    });
            });

            cardsRef.current.forEach((card, i) => {
                if (!card) return;
                const isLeft = i % 2 === 0;
                gsap.set(card, {
                    opacity: 0,
                    y: 50,
                    x: isMobile ? 0 : isLeft ? -40 : 40,
                });
            });

            // Master timeline
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 50%",
                    end: "bottom 50%",
                    scrub: 1.5,
                },
            });

            // Draw line
            tl.to(path, { strokeDashoffset: 0, duration: 1, ease: "none" }, 0);
            if (glowPath) {
                tl.to(
                    glowPath,
                    { strokeDashoffset: 0, duration: 1, ease: "none" },
                    0
                );
            }

            // Stagger card + node reveals
            const progressPerStep = 1 / steps.length;

            steps.forEach((_, i) => {
                const cardStart = i * progressPerStep + progressPerStep * 0.2;
                const nodeStart = i * progressPerStep + progressPerStep * 0.40;

                if (cardsRef.current[i]) {
                    tl.to(
                        cardsRef.current[i]!,
                        {
                            opacity: 1,
                            y: 0,
                            x: 0,
                            duration: progressPerStep * 0.5,
                            ease: "power3.out",
                        },
                        cardStart
                    );
                }

                if (nodesRef.current[i]) {
                    tl.to(
                        nodesRef.current[i]!,
                        {
                            scale: 1,
                            opacity: 1,
                            duration: progressPerStep * 0.3,
                            ease: "back.out(2.5)",
                        },
                        nodeStart
                    );
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, [pathData, nodePositions, isMobile, steps]);

    /* ── Render ──────────────────────────────────────────────── */
    return (
        <section
            ref={sectionRef}
            className="relative w-full overflow-hidden py-24 md:py-32"
        >
            {/* Background blurs */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-[#7E3BED]/[0.03] blur-[100px]" />
                <div className="absolute -right-40 top-[40%] h-[400px] w-[400px] rounded-full bg-[#AEFF00]/[0.05] blur-[100px]" />
                <div className="absolute bottom-20 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-[#7E3BED]/[0.02] blur-[80px]" />
            </div>

            {/* Section header */}
            <div className="relative mx-auto max-w-7xl px-6 justify-center flex flex-col items-center text-center mb-4">
                <div className="flex gap-1 items-center">
                        <SwipeUp delay={0.2}>
                          <span className="font-HelveticaNowText text-xs text-number">{sectionNumber}</span>
                        </SwipeUp>
                
                        <SwipeUp delay={0.2}>
                          <p className="text-foreground font-Gilroy font-medium text-lg sm:text-2xl">
                            {sectionLabel}
                          </p>
                        </SwipeUp>
                      </div>
                <SwipeUp delay={0.3}>
              <h3 className="text-foreground font-Gilroy font-bold text-4xl sm:text-5xl lg:text-7xl leading-tight mt-2">
                {sectionTitle.split(" ")[0]}{" "}
                <TextWithCross
                  text={sectionTitle.split(" ")[1]}
                  top={32}
                  left={-4}
                  className="font-normal"
                />
              </h3>
            </SwipeUp>
                 <SwipeUp delay={0.4}>
                            <p className="text-sm sm:text-base font-Gilroy mt-4 mb-6 max-w-md">
                              {sectionSubtitle}
                            </p>
                          </SwipeUp>
            </div>

            {/* Timeline area */}
            <div
                ref={svgContainerRef}
                className="relative mx-auto max-w-6xl px-4 md:px-8"
            >
                {/* Cards laid out using CSS grid / flex — source of truth for positions */}
                <div className="relative z-10 flex flex-col gap-16 md:gap-28" style={{ paddingLeft: isMobile ? 40 : 0 }}>
                    {steps.map((stepData, i) => {
                        const isLeft = i % 2 === 0;

                        return (
                            <div
                                key={i}
                                className={`flex w-full ${isMobile
                                    ? "justify-center"
                                    : isLeft
                                        ? "justify-start"
                                        : "justify-end"
                                    }`}
                            >
                                <div
                                    ref={(el) => {
                                        cardsRef.current[i] = el;
                                    }}
                                    className="group w-full max-w-sm md:max-w-md"
                                >
                                    <div
                                        className={`
                      relative overflow-hidden rounded-2xl border border-white/60
                      bg-white/80 p-6 shadow-[0_4px_40px_rgba(0,0,0,0.06)]
                      backdrop-blur-xl transition-all duration-500
                      hover:shadow-[0_8px_60px_rgba(126,59,237,0.12)]
                      hover:border-[#7E3BED]/20
                      md:rounded-3xl md:p-8
                    `}
                                    >
                                        {/* Hover gradient overlay */}
                                        <div
                                            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:rounded-3xl"
                                            style={{
                                                background: `radial-gradient(ellipse at ${isLeft ? "right" : "left"
                                                    } top, ${i % 2 === 0
                                                        ? "rgba(126,59,237,0.04)"
                                                        : "rgba(174,255,0,0.06)"
                                                    }, transparent 70%)`,
                                            }}
                                        />

                                        {/* Step number */}
                                        <div className="relative mb-3 flex items-center gap-3">
                                            <span
                                                className="font-heading opacity-40 text-5xl leading-5 md:text-7xl"
                                                style={{
                                                    WebkitTextStroke: "1.5px",
                                                    WebkitTextStrokeColor:
                                                        i % 2 === 0 ? "#7E3BED" : "#AEFF00",
                                                    color: "transparent",
                                                }}
                                            >
                                                {stepData.step}
                                            </span>
                                            <div
                                                className="h-px flex-1"
                                                style={{
                                                    background: `linear-gradient(to right, ${i % 2 === 0
                                                        ? "rgba(126,59,237,0.3)"
                                                        : "rgba(174,255,0,0.5)"
                                                        }, transparent)`,
                                                }}
                                            />
                                        </div>

                                        {/* Title */}
                                        <h3 className="relative font-Gilroy -mt-5 text-xl font-bold tracking-tight text-[#0D0D0D] md:text-4xl">
                                            {stepData.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="relative text-sm font-Gilroy leading-relaxed text-[#666] md:text-base">
                                            {stepData.description}
                                        </p>

                                        {/* Accent line */}
                                        <div
                                            className="mt-5 h-[2px] w-12 rounded-full transition-all duration-500 group-hover:w-20"
                                            style={{
                                                background:
                                                    i % 2 === 0
                                                        ? "linear-gradient(to right, #7E3BED, transparent)"
                                                        : "linear-gradient(to right, #AEFF00, transparent)",
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* SVG overlay — positioned absolute, computed from card DOM positions */}
                {pathData && (
                    <svg
                        className="pointer-events-none absolute left-0 top-0"
                        width={svgDims.width}
                        height={svgDims.height}
                        viewBox={`0 0 ${svgDims.width} ${svgDims.height}`}
                        fill="none"
                        style={{ zIndex: isMobile ? 0 : 1 }}
                    >
                        <defs>
                            <filter id="zigzag-glow">
                                <feGaussianBlur stdDeviation="6" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                            <filter id="zigzag-node-glow">
                                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {/* Glow path */}
                        <path
                            ref={glowPathRef}
                            d={pathData}
                            stroke="#7E3BED"
                            strokeWidth="8"
                            strokeLinecap="round"
                            fill="none"
                            opacity="0.25"
                            filter="url(#zigzag-glow)"
                        />

                        {/* Main path */}
                        <path
                            ref={pathRef}
                            d={pathData}
                            stroke="#7E3BED"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            fill="none"
                            opacity="0.85"
                        />

                        {/* Nodes */}
                        {nodePositions.map((pos, i) => (
                            <g
                                key={i}
                                ref={(el) => {
                                    nodesRef.current[i] = el;
                                }}
                            >
                                {/* Outer glow */}
                                <circle
                                    cx={pos.x}
                                    cy={pos.y}
                                    r={NODE_RADIUS + 8}
                                    fill="none"
                                    stroke={"#7E3BED"}
                                    strokeWidth="1"
                                    opacity="0.3"
                                    filter="url(#zigzag-node-glow)"
                                />
                                {/* Ring */}
                                <circle
                                    cx={pos.x}
                                    cy={pos.y}
                                    r={NODE_RADIUS + 4}
                                    fill="none"
                                    stroke={"#7E3BED"}
                                    strokeWidth="1.5"
                                    opacity="0.5"
                                />
                                {/* Dot */}
                                <circle
                                    cx={pos.x}
                                    cy={pos.y}
                                    r={NODE_RADIUS}
                                    fill={"#7E3BED"}
                                />
                                {/* Center */}
                                <circle cx={pos.x} cy={pos.y} r={4} fill="#FAFBFF" />
                            </g>
                        ))}
                    </svg>
                )}
            </div>
        </section>
    );
}
