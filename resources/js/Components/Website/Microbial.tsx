import { useEffect, useRef, useState } from "react"; // Make sure to import useEffect here
import ContactForm from "./ContactForm";
import "./GetInTouch.scss";

export default function Microbial() {


    return (
        <div className="bg-[#f3f4f6]">
        <div className="w-full lg:w-9/12 mx-auto px-4 py-12">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:gap-20">
                {/* Text Section */}
                <div
                    className="lg:w-1/2 mb-6 lg:mb-0"
                    data-aos="fade-up"
                    data-aos-duration="3000"
                >
                    {/* <h4>
                    Microbial Decarbonization
                    </h4> */}
                    <ul>
                        <li>
                        Bio-fixation and photosynthetic CO₂ capture using cyanobacteria, microalgae or other engineered microbes.
                        </li>

                        <li>
                        Microbial biomineralization for stable carbon sequestration.
                        </li>

                        <li>
                        Microbial electrosynthesis for biofuels and chemical production.
                        </li>
                        <li>
                        Bioremediation of industrial emissions and waste streams.
                        </li>
                        <li>
                        Synthetic biology for optimized microbial carbon pathways.
                        </li>
                        <li>
                        Soil carbon storage through microbial solutions in agriculture.
                        </li>
                        <li>
                        Emerging trends and industrial applications in microbial CCU.
                        </li>
                    </ul>
                </div>
                {/* Image Section */}
                <div
                    className="lg:w-1/2 contents"
                    data-aos="fade-up"
                    data-aos-duration="3000"
                >
                    <img
                        className="transform transition duration-500 hover:scale-105 rounded-xl"
                        src="/image/micro.jpeg"
                        alt="Microbial Decarbonization"
                    />
                </div>
            </div>

       
        </div>
    </div>
    );
}
