import React from "react";
import { Link } from "@inertiajs/react";

const ConnectWithUs = () => {
    return (
        <div className="bg-gray-800 bg-center h-fit w-full py-12 text-white">
            {/* Title */}
            <div className="w-full lg:w-9/12 mx-auto px-4">
                <h1
                    className="text-3xl font-bold mb-3"
                    data-aos="fade-up"
                    data-aos-duration="3000"
                >
                    Chair's Welcome
                </h1>
                <div className="flex flex-col lg:flex-row lg:justify-between lg:gap-20">
                    {/* Text Section */}
                    <div
                        className="lg:w-1/2 mb-6 lg:mb-0"
                        data-aos="fade-up"
                        data-aos-duration="3000"
                    >
                        <p className="text-justify">Prof. Seeram Ramakrishna</p>

                        <p className="text-justify">
                            Global Conference for Decarbonization of Energy and
                            Materials (GC-DEM 2025). For millennia, humans are
                            able to generate, accumulate, distill, and employ
                            knowledge creatively so as to secure their own
                            survival, comfort, and well-being on planet Earth.
                            Moving forward it is necessary for them to
                            decarbonize energy and materials so as to ensure the
                            well-being of ecosystems of Earth on which they
                            invariably depend. Means of decarbonisation of
                            energy and materials are multi-faceted. GC-DEM is a
                            multi-disciplinary international conference on all
                            aspects of decarbonisation. This global conference
                            aims to provide a high-quality platform for the
                            exchange of scientific knowledge and technological
                            innovations, dissemination of relevant research
                            studies and findings, showcasing of scaled-up
                            solutions, and advocating future-shaping priorities,
                            policies, standards, and regulations. All
                            stakeholders are encouraged to participate in this
                            knowledge-sharing event and contribute to shaping
                            the desired shared future of humanity.
                        </p>
                        {/* <h1 className="text-3xl font-bold mb-3 mt-6">Venue</h1>
                        <p className="mb-0">
                            NTU Alumni @ One North, 11 Slim Barracks Rise, LT
                            301, Singapore 138664
                        </p>
                        <a
                            target="_blank"
                            href="https://maps.app.goo.gl/GiMmt3mgNZN6AucW7"
                            className=""
                        >
                            https://maps.app.goo.gl/GiMmt3mgNZN6AucW7
                        </a> */}
                    </div>
                    {/* Image Section */}
                    <div
                        className=""
                        // Old Css  =>  lg:w-1/2 contents
                        data-aos=""
                        // fade-up
                        data-aos-duration="3000"
                    >
                        <img
                            className="transform transition duration-500 hover:scale-105 rounded-2xl"
                            src="/image/per_1old2.png"
                            alt="About Us"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConnectWithUs;
