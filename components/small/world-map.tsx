"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import DottedMap from "dotted-map";
import { CountryBorders } from "./country-borders";

interface MapProps {
    dots?: Array<{
        start: { lat: number; lng: number; label?: string };
        end: { lat: number; lng: number; label?: string };
    }>;
    lineColor?: string;
}

export function WorldMap({
    dots = [],
    lineColor = "#7E3BED",
}: MapProps) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);
    
    // Zoom State: starts at 1.0x to show the full map initially
    const [zoom, setZoom] = useState(1.0);

    // Selected City State for active click interaction
    const [selectedCity, setSelectedCity] = useState<string | null>(null);

    // Instantiate map with standard world bounds
    const map = new DottedMap({ height: 100, grid: "diagonal" });

    // Make dotted background darker & sharper (charcoal slate) with pure white background
    const svgMap = map.getSVG({
        radius: 0.22,
        color: "#0f172a8c", 
        shape: "circle",
        backgroundColor: "#FFFFFF",
    });

    // Automatically focus/scroll the map to India dynamically on mount or zoom
    useEffect(() => {
        const centerIndia = () => {
            if (scrollContainerRef.current) {
                const element = scrollContainerRef.current;
                const totalWidth = element.scrollWidth;
                const totalHeight = element.scrollHeight;
                const clientWidth = element.clientWidth;
                const clientHeight = element.clientHeight;
                
                // India centering position coordinates
                const scrollToX = (totalWidth * 0.726) - (clientWidth / 2);
                const scrollToY = (totalHeight * 0.428) - (clientHeight / 2);
                
                element.scrollLeft = scrollToX;
                element.scrollTop = scrollToY;
            }
        };

        centerIndia();
        
        // Brief timeout ensures paint ticks are complete
        const timer = setTimeout(centerIndia, 100);
        
        window.addEventListener("resize", centerIndia);
        return () => {
            clearTimeout(timer);
            window.removeEventListener("resize", centerIndia);
        };
    }, [zoom]);

    const handleZoomIn = () => {
        setZoom((prev) => Math.min(prev + 0.4, 4.0));
    };

    const handleZoomOut = () => {
        setZoom((prev) => Math.max(prev - 0.4, 1.0));
    };

    // MOUSE DRAG TO PAN LOGIC (High-Performance 60FPS Dragging)
    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        const element = scrollContainerRef.current;
        if (!element) return;
        
        e.preventDefault();
        element.style.cursor = "grabbing";
        
        const startX = e.pageX - element.offsetLeft;
        const startY = e.pageY - element.offsetTop;
        const scrollLeft = element.scrollLeft;
        const scrollTop = element.scrollTop;
        
        const handleMouseMove = (moveEvent: MouseEvent) => {
            const x = moveEvent.pageX - element.offsetLeft;
            const y = moveEvent.pageY - element.offsetTop;
            const walkX = (x - startX) * 1.4; 
            const walkY = (y - startY) * 1.4;
            element.scrollLeft = scrollLeft - walkX;
            element.scrollTop = scrollTop - walkY;
        };
        
        const handleMouseUp = () => {
            element.style.cursor = "grab";
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseup", handleMouseUp);
        };
        
        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
    };

    // GEOGRAPHIC OPTIMIZATION: Dotted-map projects coordinates perfectly,
    // but close cities (NCR) snap to the exact same pixel grid dot.
    // We apply smooth, manual offsets here to separate them into a beautiful, 
    // highly readable and geographically correct constellation on screen.
    const projectPoint = (lat: number, lng: number, label?: string) => {
        let coords = { x: 0, y: 0 };
        try {
            const pin = map.getPin({ lat, lng });
            if (pin) {
                coords = { x: pin.x, y: pin.y };
            } else {
                throw new Error("Pin is undefined");
            }
        } catch (e) {
            coords = {
                x: (lng + 180) * (198 / 360),
                y: (90 - lat) * (100 / 180)
            };
        }

        if (label) {
            switch (label) {
                // Delhi NCR & Northern Spreads (Geographically aligned offsets)
                case "Noida": 
                    return { x: coords.x + 2.0, y: coords.y + 0.8 }; // South-East
                case "Gurugram": 
                    return { x: coords.x - 2.0, y: coords.y + 1.2 }; // South-West
                case "Ghaziabad": 
                    return { x: coords.x + 2.2, y: coords.y - 0.8 }; // East-Northeast
                case "Meerut": 
                    return { x: coords.x + 3.2, y: coords.y - 2.4 }; // Northeast (further)
                case "Dehradun": 
                    return { x: coords.x + 0.5, y: coords.y - 4.5 }; // North
                case "Jaipur":
                    return { x: coords.x - 4.0, y: coords.y + 2.2 }; // West-Southwest
                
                // West Hub Spreads
                case "Surat":
                    return { x: coords.x - 0.8, y: coords.y - 1.2 }; // North-Northwest of Mumbai
                case "Pune":
                    return { x: coords.x + 1.2, y: coords.y + 1.2 }; // Southeast of Mumbai
                
                default: 
                    return coords;
            }
        }
        return coords;
    };

    const createCurvedPath = (
        start: { x: number; y: number },
        end: { x: number; y: number }
    ) => {
        const midX = (start.x + end.x) / 2;
        const midY = Math.min(start.y, end.y) - 15;
        return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
    };

    // Calculate all unique pins to display markers & labels without overlaps
    const uniquePins = new Map<string, { lat: number; lng: number; label: string }>();
    dots.forEach((dot) => {
        if (dot.start.label) {
            uniquePins.set(dot.start.label, {
                lat: dot.start.lat,
                lng: dot.start.lng,
                label: dot.start.label,
            });
        }
        if (dot.end.label) {
            uniquePins.set(dot.end.label, {
                lat: dot.end.lat,
                lng: dot.end.lng,
                label: dot.end.label,
            });
        }
    });

    // Highly optimized label offsets now that pins are visually separated
    const getLabelOffset = (label: string): { dx: number; dy: number; anchor: "middle" | "start" | "end" } => {
        switch (label) {
            // Delhi NCR Cluster
            case "Delhi": return { dx: 0, dy: -2, anchor: "middle" };
            case "Noida": return { dx: 2.2, dy: 0.6, anchor: "start" };
            case "Gurugram": return { dx: -2.2, dy: 0.6, anchor: "end" };
            case "Ghaziabad": return { dx: 2.2, dy: -0.6, anchor: "start" };
            case "Meerut": return { dx: 2.2, dy: -0.6, anchor: "start" };
            case "Dehradun": return { dx: 0, dy: -2.2, anchor: "middle" };
            case "Varanasi": return { dx: 2.2, dy: 0.4, anchor: "start" };
            case "Raipur": return { dx: 2.2, dy: 0.6, anchor: "start" };
            case "Jaipur": return { dx: -2.2, dy: 0.6, anchor: "end" };
            
            // Major National Hubs
            case "Mumbai": return { dx: -2.2, dy: 0.4, anchor: "end" };
            case "Pune": return { dx: 2.2, dy: 0.6, anchor: "start" };
            case "Surat": return { dx: -2.2, dy: -0.6, anchor: "end" };
            case "Bangalore": return { dx: 0, dy: 2.2, anchor: "middle" };
            case "Kolkata": return { dx: 2.2, dy: 0.4, anchor: "start" };
            
            // Global Hubs
            case "London": return { dx: 0, dy: -2, anchor: "middle" };
            case "Paraguay": return { dx: 0, dy: 2, anchor: "middle" };
            case "Dubai": return { dx: 0, dy: -2, anchor: "middle" };
            case "Madrid": return { dx: -2.2, dy: -0.8, anchor: "end" };
            case "Michigan": return { dx: 0, dy: -2, anchor: "middle" };
            
            default: return { dx: 0, dy: -2, anchor: "middle" };
        }
    };

    return (
        <div className="w-full relative bg-white overflow-hidden group">
            {/* Custom Premium Zoom Controls */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-30 select-none">
                <button
                    onClick={handleZoomIn}
                    disabled={zoom >= 4.0}
                    className="w-9 h-9 sm:w-10 sm:h-10 bg-white/90 hover:bg-white backdrop-blur-sm border-b-2 border-slate-300 hover:border-slate-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-800 font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center text-lg sm:text-xl cursor-pointer active:translate-y-[1px] active:border-b-0"
                    title="Zoom In"
                >
                    +
                </button>
                <button
                    onClick={handleZoomOut}
                    disabled={zoom <= 1.0}
                    className="w-9 h-9 sm:w-10 sm:h-10 bg-white/90 hover:bg-white backdrop-blur-sm border-b-2 border-slate-300 hover:border-slate-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-800 font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center text-lg sm:text-xl cursor-pointer active:translate-y-[1px] active:border-b-0"
                    title="Zoom Out"
                >
                    −
                </button>
            </div>

            {/* Scrollable Container wrapper */}
            <div 
                ref={scrollContainerRef}
                onMouseDown={handleMouseDown}
                className="w-full overflow-auto select-none cursor-grab aspect-[198/100] max-h-[350px] sm:max-h-[480px] lg:max-h-[580px] xl:max-h-[640px]"
                style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                }}
            >
                <style dangerouslySetInnerHTML={{__html: `
                    div::-webkit-scrollbar {
                        display: none !important;
                    }
                `}} />
                
                {/* 
                  Smooth scale width transformation driven by zoom state. 
                */}
                <div 
                    className="relative transition-all duration-500 ease-out origin-center aspect-[198/100]"
                    style={{
                        width: `${zoom * 100}%`,
                    }}
                    onClick={() => setSelectedCity(null)}
                >
                    <img
                        src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
                        className="h-full w-full [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)] pointer-events-none select-none"
                        alt="world map"
                        draggable={false}
                    />
                    
                    {/* SVG Overlay */}
                    <svg
                        ref={svgRef}
                        viewBox="0 0 198 100"
                        className="w-full h-full absolute inset-0 pointer-events-none select-none"
                    >
                        {/* Country Borders removed at user request */}

                        {/* Connection lines and gradients removed at user request */}

                        {/* City Markers & Labels */}
                        {Array.from(uniquePins.values()).map((pin, i) => {
                            const point = projectPoint(pin.lat, pin.lng, pin.label);
                            const offset = getLabelOffset(pin.label);
                            
                            const markerColor = "#7E3BED";

                            return (
                                <g 
                                    key={`pin-group-${pin.label}`}
                                    className="cursor-pointer pointer-events-auto select-none"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedCity(selectedCity === pin.label ? null : pin.label);
                                    }}
                                >
                                    {/* Soft, premium breathing glow background */}
                                    <motion.circle
                                        cx={point.x}
                                        cy={point.y}
                                        r="1.2"
                                        fill={markerColor}
                                        className="origin-center"
                                        initial={{ scale: 0.8, opacity: 0.4 }}
                                        animate={{
                                            scale: [0.8, 2.0, 0.8],
                                            opacity: [0.4, 0, 0.4]
                                        }}
                                        transition={{
                                            duration: 2.8,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                            delay: i * 0.12
                                        }}
                                    />

                                    {/* Sharp center pinpoint (animates scale dynamically on selection) */}
                                    <motion.circle
                                        cx={point.x}
                                        cy={point.y}
                                        initial={{ r: 0.55 }}
                                        animate={{
                                            r: selectedCity === pin.label ? 0.95 : 0.55
                                        }}
                                        transition={{ duration: 0.25, ease: "easeOut" }}
                                        fill={markerColor}
                                        stroke="#FFFFFF"
                                        strokeWidth="0.12"
                                    />

                                </g>
                            );
                        })}
                    </svg>

                    {/* HTML Tooltips Overlay - White box with soft gradient & arrow */}
                    <div className="absolute inset-0 pointer-events-none select-none z-10">
                        {Array.from(uniquePins.values()).map((pin) => {
                            if (selectedCity !== pin.label) return null;
                            const point = projectPoint(pin.lat, pin.lng, pin.label);
                            return (
                                <motion.div
                                    key={`tooltip-${pin.label}`}
                                    initial={{ opacity: 0, scale: 0.85, y: -4 }}
                                    animate={{ opacity: 1, scale: 1, y: -8 }}
                                    transition={{ duration: 0.25, ease: "easeOut" }}
                                    className="absolute pointer-events-none select-none bg-gradient-to-br from-white to-gray-50/95 border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.12)] px-3 py-1.5 rounded-xl text-black font-extrabold text-[8px] sm:text-[10px] md:text-[11px] font-Inter tracking-tight flex items-center justify-center whitespace-nowrap"
                                    style={{
                                        left: `${(point.x / 198) * 100}%`,
                                        top: `${(point.y / 100) * 100}%`,
                                        transform: "translate(-50%, -100%)",
                                    }}
                                >
                                    {pin.label}
                                    {/* Tooltip Arrow pointing down */}
                                    <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-gray-50 border-r border-b border-black/[0.06]" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
