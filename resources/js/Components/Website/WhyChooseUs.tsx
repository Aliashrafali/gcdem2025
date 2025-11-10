import React, { useState, useEffect, useRef } from "react";
import Tick from "@pqina/flip";
import "@pqina/flip/dist/flip.min.css";
import "./WhyChooseUs.scss";


const WhyChooseUs = () => {
    const tickRef = useRef(null);

    const calculateTimeLeft = () => {
        const eventDate = new Date("2025-10-16T00:00:00");
        const currentTime = new Date();
        const difference = eventDate.getTime() - currentTime.getTime();

        return difference > 0
            ? {
                  days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(2, "0"),
                  hours: String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
                  minutes: String(Math.floor((difference / 1000 / 60) % 60)).padStart(2, "0"),
                  seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
              }
            : { days: "00", hours: "00", minutes: "00", seconds: "00" };
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        if (tickRef.current && !tickRef.current._tickInstance) {
            tickRef.current._tickInstance = Tick.DOM.create(tickRef.current, {
                value: { ...timeLeft },
            });

            // Remove watermark after Tick.js initializes
            setTimeout(() => {
                const watermark = document.querySelector(".tick-credits");
                if (watermark) watermark.remove();
            }, 100); // Small delay to ensure it's removed after rendering
        }

        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (tickRef.current && tickRef.current._tickInstance) {
            tickRef.current._tickInstance.value = { ...timeLeft };
        }

        // Ensure watermark is removed every update
        setTimeout(() => {
            const watermark = document.querySelector(".tick-credits");
            if (watermark) watermark.remove();
        }, 100);
    }, [timeLeft]);

    return (
        <div className="bg-white">
            <div className="w-full lg:w-9/12 mx-auto px-4">
                <div className="pt-8 text-center">
                {/* <h3 className="uppercase tracking-wide text-6xl  leading-[3rem] sm:leading-[4rem] bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent">
                        <span className="text-6xl">October</span> <br />
                        <span className="text-5xl">16-19, 2025</span>
                    </h3> */}
                      <h3 className="text-left text-[#0f203f]">Countdown</h3>
                    <div ref={tickRef} className="tick mt-5 mb-5">
                        <div data-layout="horizontal center fit">
                            <div className="flex flex-col items-center">
                                <div data-key="days" data-view="flip"></div>
                                <span className="text-base sm:text-2xl mt-2">Days</span>
                            </div>
                            <span className="text-2xl flex items-center">:</span>
                            <div className="flex flex-col items-center">
                                <div data-key="hours" data-view="flip"></div>
                                <span className="text-base sm:text-2xl mt-2">Hours</span>
                            </div>
                            <span className="text-2xl flex items-center">:</span>
                            <div className="flex flex-col items-center">
                                <div data-key="minutes" data-view="flip"></div>
                                <span className="text-base sm:text-2xl mt-2">Minutes</span>
                            </div>
                            <span className="text-2xl flex items-center">:</span>
                            <div className="flex flex-col items-center">
                                <div data-key="seconds" data-view="flip"></div>
                                <span className="text-base sm:text-2xl mt-2">Seconds</span>
                            </div>
                        </div>
                    </div>
                    {/* <h3 className="uppercase tracking-wide text-6xl  leading-[3rem] sm:leading-[4rem] mt-5 bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent">
                        <span className="text-4xl ">Abstract submission Deadline</span> <br />
                        <span className="text-3xl block leading-1">May 15th, 2025</span>
                    </h3> */}
                </div>
            </div>
        </div>
    );
};

export default WhyChooseUs;
