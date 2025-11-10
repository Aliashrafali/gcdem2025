import React, { useState, useEffect } from "react";
// import "../Components/Website/Customer.scss";
import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";
import Registration from "@/Components/Website/Registration";

export default function Customer() {
    // const slidesToShow = 2; // Show 2 testimonials per slide
    // const totalSlides = Math.ceil(testimonials.length / slidesToShow);

    // // Next Slide Function
    // const nextSlide = () => {
    //     setCurrent((prev) => (prev + 1) % totalSlides); // Loop back to the first slide
    // };

    // // Previous Slide Function
    // const prevSlide = () => {
    //     setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides); // Loop back to last slide
    // };

    // // Automatic slide change using setInterval
    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         nextSlide();
    //     }, 3000); // Move to the next slide every 3 seconds
    //     return () => clearInterval(interval); // Cleanup
    // }, []);

    return (
        <>
            <Head title="Payment" />
            <Menu>
                <HeaderImage
                    title="Payment"
                    image="/images/passbook.png"
                    links={[]}
                ></HeaderImage>

<div className="flex items-center justify-center h-[400px] bg-gray-200">
    <h1 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent text-6xl font-bold animate-zoom">
      COMING SOON
    </h1>
  </div>

                {/* <div className="w-full lg:w-9/12 mx-auto px-4 py-8">
                    <h3 className="text-[#082240]">Physical Presentation</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                        <div className="bg-gray-200 p-4 ">
                            <p className="font-semibold text-center">
                                Professional (PHYSICAL): SGD 500
                            </p>
                            <div className="flex justify-center items-center">
                                <img src="image/s_500.avif" alt="" />
                            </div>
                        </div>
                        <div className="bg-gray-300 p-4">
                            <p className="font-semibold text-center">
                                Invited Speaker: SGD 400
                            </p>
                            <div className="flex justify-center items-center">
                                <img src="image/s_400.avif" alt="" />
                            </div>
                        </div>
                        <div className="bg-gray-200 p-4">
                            <p className="font-semibold text-center">
                                Student (PHYSICAL): SGD 350
                            </p>
                            <div className="flex justify-center items-center">
                                <img src="image/s_350.avif" alt="" />
                            </div>
                        </div>
                        <div className="bg-gray-300 p-4">
                            <p className="font-semibold text-center">
                                Student (PHYSICAL) from NUS/NTU/SUTD/A*STAR: SGD
                                250
                            </p>
                            <div className="flex justify-center items-center">
                                <img src="image/s_250.avif" alt="" />
                            </div>
                        </div>
                    </div>
                    <h3 className="text-[#082240] pt-4">Online Presentation</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                        <div className="bg-gray-200 p-4 ">
                            <p className="font-semibold text-center">
                                Professional (ONLINE): SGD 250
                            </p>
                            <div className="flex justify-center items-center">
                                <img src="image/s2_250.avif" alt="" />
                            </div>
                        </div>
                        <div className="bg-gray-300 p-4">
                            <p className="font-semibold text-center">
                                Student (ONLINE): SGD 200
                            </p>
                            <div className="flex justify-center items-center">
                                <img src="image/s_200.avif" alt="" />
                            </div>
                        </div>
                    </div>
                </div> */}

                <div className="bg-gray-100">
                    <div className="w-full lg:w-9/12 mx-auto px-4 py-8 ">
                        <h3 className="text-[#082240] pb-4">
                            Internet Bank Transfer
                        </h3>

                        <div className="flex justify-center">
                            <div className="w-full sm:w-5/5 md:w-2/5 shadow-lg p-10 bg-white rounded-lg ">
                                <div className="flex flex-col items-center">
                                    <h1 className="text-2xl font-bold text-center">
                                        Account
                                    </h1>
                                    {/* <div className="w-24 h-24 rounded-full overflow-hidden mt-6 shadow-lg border-[#0253B3] border-4 flex justify-center items-center">
                    <img src="/images/cimo_logo3.svg" alt="" />
                </div> */}
                                </div>
                                <div className="mt-8">
                                    <div className="flex justify-between items-center flex-wrap">
                                        <label className="text-lg font-bold text-[#082240]">
                                            Account Holder Name:
                                        </label>
                                        <span className="text-lg text-gray-600">
                                            CIMOTECH EDU PTE. LTD
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center flex-wrap mt-4">
                                        <label className="text-lg font-bold text-[#082240]">
                                            Account Number:
                                        </label>
                                        <span className="text-lg text-gray-600">
                                            601162506001SGD
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center flex-wrap mt-4">
                                        <label className="text-lg font-bold text-[#082240]">
                                            Swift Code:
                                        </label>
                                        <span className="text-lg text-gray-600">
                                            OCBCSGSG
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center flex-wrap mt-4">
                                        <label className="text-lg font-bold text-[#082240]">
                                            Bank Name :
                                        </label>
                                        <span className="text-lg text-gray-600">
                                            OCBC Bank
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center flex-wrap mt-4">
                                        <label className="text-lg font-bold text-[#082240]">
                                            Branch Code:
                                        </label>
                                        <span className="text-lg text-gray-600">
                                            601
                                        </span>
                                    </div>

                                    <div className="mt-4">
                                        <label className="text-lg font-bold text-[#082240]">
                                            Bank Address:
                                        </label>
                                        <p className="text-lg text-gray-600">
                                            65 Chulia Street, OCBC Centre,
                                            Singapore 049513.
                                        </p>
                                    </div>

                                    <p className="text-sm italic text-gray-600 mt-8 mb-0">
                                        <span className="text-[#082240]">
                                            Note:
                                        </span>{" "}
                                        FOR PAYNOW (Singapore) UEN NO:
                                        202012128G
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <Footer></Footer>
            </Menu>
        </>
    );
}
