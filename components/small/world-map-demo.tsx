"use client";

import { motion } from "framer-motion";
import { WorldMap } from "./world-map";
import SwipeUp from "../Animation/SwipeUp";
import TextWithCross from "./TextWithCross";

export function WorldMapDemo() {
    return (
        <div className="pt-20 pb-8 sm:pb-20 w-full">

            <div className="relative mx-auto max-w-7xl px-6 justify-center flex flex-col items-center text-center mb-4">
                <div className="flex gap-1 items-center">
                        <SwipeUp delay={0.2}>
                          <span className="font-HelveticaNowText text-xs text-number">05</span>
                        </SwipeUp>
                
                        <SwipeUp delay={0.2}>
                          <p className="text-foreground font-Gilroy font-medium text-lg sm:text-2xl">
                            Global Presence
                          </p>
                        </SwipeUp>
                      </div>
                <SwipeUp delay={0.3}>
              <h3 className="text-foreground font-Gilroy font-bold text-4xl sm:text-5xl lg:text-7xl leading-tight mt-2">
                Across the{" "}
                <TextWithCross
                  text="World"
                  top={32}
                  left={-4}
                  className="font-normal"
                />
              </h3>
            </SwipeUp>
                 <SwipeUp delay={0.4}>
                            <p className="text-sm sm:text-base font-Gilroy mt-4 mb-6 max-w-md">
                              Social Up Marketing isn’t just limited to India. We actively work with clients across the world because creativity knows no bounds!
                            </p>
                          </SwipeUp>
            </div>
            <div className="mt-8">
                <WorldMap
                    lineColor="#7E3BED"
                    dots={[
                        {
                            start: { lat: 28.6139, lng: 77.209 }, // New Delhi
                            end: { lat: 34.0522, lng: -118.2437 }, // Los Angeles
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209 }, // New Delhi
                            end: { lat: 51.5074, lng: -0.1278 }, // London
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209 }, // New Delhi
                            end: { lat: -33.8688, lng: 151.2093 }, // Sydney
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209 }, // New Delhi
                            end: { lat: 25.2048, lng: 55.2708 }, // Dubai
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209 }, // New Delhi
                            end: { lat: 1.3521, lng: 103.8198 }, // Singapore
                        },
                    ]}
                />
            </div>
        </div>
    );
}
