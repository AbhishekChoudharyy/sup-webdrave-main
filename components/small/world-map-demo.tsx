"use client";

import { motion } from "framer-motion";
import { WorldMap } from "./world-map";
import SwipeUp from "../Animation/SwipeUp";
import TextWithCross from "./TextWithCross";

export function WorldMapDemo() {
    return (
        <div className="pt-6 pb-4 sm:pt-12 sm:pb-12 w-full">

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
              <h3 className="text-foreground font-Gilroy font-bold text-3xl sm:text-4xl lg:text-6xl leading-tight mt-2">
                Across the{" "}
                <TextWithCross
                  text="Globe"
                  top={26}
                  left={-3}
                  className="font-normal"
                />
              </h3>
            </SwipeUp>
                 <SwipeUp delay={0.4}>
                            <p className="text-xs sm:text-sm font-Gilroy mt-4 mb-6 max-w-md opacity-80">
                              Social Up Marketing drives explosive organic growth and builds global brand authority across major hubs in India and international markets!
                            </p>
                          </SwipeUp>
            </div>
            <div className="mt-4 sm:mt-8 px-0 w-full">
                <WorldMap
                    lineColor="#7E3BED"
                    dots={[
                        // -- Global Connections (Delhi Hub) --
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 51.5074, lng: -0.1278, label: "London" },
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: -25.2637, lng: -57.5759, label: "Paraguay" },
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 25.2048, lng: 55.2708, label: "Dubai" },
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 40.4168, lng: -3.7038, label: "Madrid" },
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 42.3314, lng: -83.0458, label: "Michigan" },
                        },

                        // -- National Connections (Delhi to Major Indian Hubs) --
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 19.0760, lng: 72.8777, label: "Mumbai" },
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 12.9716, lng: 77.5946, label: "Bangalore" },
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 22.5726, lng: 88.3639, label: "Kolkata" },
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 26.9124, lng: 75.7873, label: "Jaipur" },
                        },

                        // -- Regional Connections (Delhi NCR & Northern Hubs) --
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 28.5355, lng: 77.3910, label: "Noida" },
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 28.4595, lng: 77.0266, label: "Gurugram" },
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 28.6692, lng: 77.4538, label: "Ghaziabad" },
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 28.9845, lng: 77.7064, label: "Meerut" },
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 30.3165, lng: 78.0322, label: "Dehradun" },
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 25.3176, lng: 82.9739, label: "Varanasi" },
                        },
                        {
                            start: { lat: 28.6139, lng: 77.209, label: "Delhi" },
                            end: { lat: 21.2514, lng: 81.6296, label: "Raipur" },
                        },

                        // -- West / South Network Connections (Mumbai Hub) --
                        {
                            start: { lat: 19.0760, lng: 72.8777, label: "Mumbai" },
                            end: { lat: 18.5204, lng: 73.8567, label: "Pune" },
                        },
                        {
                            start: { lat: 19.0760, lng: 72.8777, label: "Mumbai" },
                            end: { lat: 21.1702, lng: 72.8311, label: "Surat" },
                        },
                    ]}
                />
            </div>
        </div>
    );
}
