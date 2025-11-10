"use client";
// import Image from "next/image";
import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { Link } from "@inertiajs/react";

const ConferenceEvent = () => {
    const EmpoweringWomen = [
        // {
        //     id: 1,
        //     imgSrc: "/image/w_1.png",
        //     role: "Assistant Professor",
        //     name: "Dr. Dhivya Sampath Kumar",
        //     details: "Singapore Institute of Technology",
        // },
             {
            id: 2,
            imgSrc: "/image/ew_1.png",
            role: "Assistant Professor",
            name: "Dr. Bharati Debnath",
            details: "Ph.D Research Institute for Sustainable Energy (RISE) TCG-CREST, India",
        },
       
    ];

    return (
        <>
            <div className="bg-[#f3f4f6]">
                <div className="w-full lg:w-9/12 mx-auto px-4 py-12">

                <div className="Dis_scie">
                 
                       

                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                     {EmpoweringWomen.map((member) => (
                         <div
                             key={member.id}
                             className="flex flex-col bg-white p-4 rounded-lg shadow-md"
                         >
                             <img
                                 src={member.imgSrc}
                                 alt={member.name}
                                 className="mb-4 transform transition duration-500 hover:scale-105 rounded-xl"
                             />
                             <h6 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent font-bold text-2lg">
                                 {member.name}
                             </h6>
                             <h4 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent font-bold text-xl">
                                 {member.role}
                             </h4>
                             <p className="text-[#505050] mb-0 pt-1">
                                 {member.details}
                             </p>
                         </div>
                     ))}
                 </div>
             </div>



                    <div className="flex flex-col lg:flex-row lg:justify-between lg:gap-12 mt-10">
                        {/* Text Section */}
                        <div
                            className="lg:w-1/2 mb-6 lg:mb-0"
                            data-aos="fade-up"
                            data-aos-duration="3000"
                        >
                            <h4>Empowering Women Award Nomination Criteria</h4>
                            <ul>
                                <li>
                                    <b>Eligibility:</b> Must possess a PhD
                                    awarded within the last 10 years (as of
                                    October 2025).
                                </li>
                                <li>
                                    <b>Impact:</b> Significant positive impact
                                    on the advancement of women in their
                                    discipline.
                                </li>
                                <li>
                                    <b>Nomination:</b> Candidates must be
                                    nominated by a senior scientist or a
                                    conference committee.
                                </li>
                                <li>
                                    <b>Performance:</b> Demonstrated outstanding
                                    performance and contributions in their
                                    scientific domain.
                                </li>
                                <li>
                                    <b>Collaboration:</b> Evidence of effective
                                    collaboration with other scientists or
                                    institutions.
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
                                className="transform transition duration-500 hover:scale-105 "
                                src="/image/Empowering_Women.png"
                                alt="About Us"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-center mt-5">
                        <div>
                            <div>
                                <h3 className="text-[#8a2633]">
                                    Nomination Deadline August 19, 2025
                                </h3>
                            </div>
                            <div className="mt-5 flex justify-center">
                                <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md text-center">
                                    <p className="font-semibold text-lg mb-2">
                                        Send your CV to Prof Wong Kin Shun,
                                        Terence
                                    </p>
                                    <p className="mb-4">
                                        Email:&nbsp;
                                        <a
                                            href="mailto:ekswong@ntu.edu.sg"
                                            className="text-blue-600 hover:underline"
                                        >
                                            ekswong@ntu.edu.sg
                                        </a>
                                    </p>
                                    <p className="font-semibold text-lg mb-2">
                                        Dr. Goutam Kumar Dalapati
                                    </p>
                                    <p>
                                        Email:&nbsp;
                                        <a
                                            href="mailto:goutam.dalapati@sunkonnect.co"
                                            className="text-blue-600 hover:underline"
                                        >
                                            goutam.dalapati@sunkonnect.co
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


       
         
            </div>
        </>
    );
};

export default ConferenceEvent;
