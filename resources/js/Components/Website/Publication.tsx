import React from "react";

const Publication = () => {
    return (
        <div className="container">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 p-6 md:p-12">
                {/* Text Section */}
                <div className="w-full md:w-2/3 space-y-4 text-gray-800">
                    <p className="text-2xl">
                     Selective invitations to publish in{" "}
                        <i className="font-bold text-[#365BFE]">Advanced Electronic Materials</i>,{" "}
                        <i className="font-bold text-[#365BFE]">Advanced Optical Materials</i>, and{" "}
                        <i className="font-bold text-[#365BFE]">Advanced Materials Technology</i> will be considered
                        for both GCDEM 2025 and ICLED 2025.
                    </p>
                    {/* <p>
                        Selective articles will be published in Wiley journals
                        <i>Energy Technologies</i> and <i>ChemNanoMat</i> under
                        the thematic collection focusing on the researchers
                        related to GCDEM 2025 and ICLED 2025 conferences.
                    </p> */}
                 
                </div>

                {/* Image Section */}
                <div className="w-full md:w-1/3 flex justify-center">
                    <img
                        src="/image/Wiley_Wordmark_black.jpg"
                        alt="Wiley Wordmark"
                        className="object-contain w-full max-w-xs md:max-w-full"
                    />
                </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-4 bg-white rounded-2xl shadow-md">
                {/* Left Image */}
                <div className="w-full md:w-1/2">
                    <img
                        className="object-contain w-full h-auto rounded-lg"
                        src="/image/TechnoMat2.jpg"
                        alt="TechnoMat Poster"
                    />
                </div>

                {/* Right Image */}
                <div className="w-full md:w-1/2 flex flex-col items-center justify-center text-center">
                    <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
                        TechnoMat: Technologies at the{" "}
                        <br className="hidden md:block" />
                        Materials Energy Interface
                    </h2>
                    <img
                        className="object-contain rounded-lg"
                        src="/image/QRCode_TechnoMat_ Technologies.png"
                        alt="QR Code"
                    />
                </div>
            </div>
        </div>

        //   <div className="flex items-center justify-center h-[400px] bg-gray-200">
        //   <h1 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent text-6xl font-bold animate-zoom">
        //     COMING SOON
        //   </h1>
        // </div>

        // <div className="w-full lg:w-9/12 mx-auto px-4 py-12">
        //         <div className="Dis_scie">
        //             <h3 className="text-[#082240]">
        //             Selected papers will be published in Special issue....
        //             </h3>
        //            <div className="w-full">
        //            <div className="flex flex-wrap gap-5 p-4">
        //                 <div className='bg-[#E2E7ED] p-5 rounded-lg flex-1'>
        //                     <h3 className='font-semibold mb-2 text-2xl'>Springer Link</h3>
        //                     <div className='flex justify-center'>
        //                     <img className='transform transition duration-500 hover:scale-105' src="/image/pub_1.png" alt="" />
        //                     </div>
        //                     <a href="https://link.springer.com/journal/11664" target='_blank' className="text-[#0364D6] hover:underline mt-2 block">
        //                     https://link.springer.com/journal/11664
        //           </a>
        //                 </div>
        //                 <div className='bg-[#E2E7ED] p-5 rounded-lg flex-1'>
        //                     <h3 className='font-semibold mb-2 text-2xl'>Memories - Materials, Devices, Circuits and Systems</h3>
        //                   <div className='flex justify-center'>
        //                   <img className='transform transition duration-500 hover:scale-105' src="/image/pub_2.png" alt="" />
        //                   </div>
        //                     <a href="https://www.sciencedirect.com/journal/memories-materials-devices-circuits-and-systems" target='_blank' className="text-[#0364D6] hover:underline mt-2 block ">
        //                     https://www.sciencedirect.com/journal/<br></br>memories-materials-devices-circuits-and-systems
        //           </a>
        //                 </div>
        //             </div>
        //            </div>
        //         </div>

        //     </div>
    );
};

export default Publication;
