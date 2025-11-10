import { Link } from "@inertiajs/react";
import "./LandingPage.scss";
("use client");


export default function LandingPage() {
    const handleScrollToAboutUs = (e) => {
        e.preventDefault();
        const aboutUsSection = document.getElementById("aboutus");
        const offsetTop = aboutUsSection.offsetTop - 100;
        window.scrollTo({ top: offsetTop, behavior: "smooth" });
    };

    return (
        <div className="">
            <div className="bg_img">
                <div className="container">
                    <div className="relative w-full flex flex-col items-start">
                        <div className="absolute text-[120px] sm:text-[150px] md:text-[200px] lg:text-[290px] font-bold text-white opacity-10 top-[-100px] sm:top-[-130px] left-[20px] w-full outlined-text"
                        
                        >
                            2025
                        </div>
                        <h3 className="uppercase tracking-wide w-12/12 lg:w-7/12 text-white text-lg sm:text-xl md:text-2xl lg:text-4xl relative mt-[-55px] sm:mt-0" data-aos="fade-up" data-aos-duration="500" >
                            Global Conference for Decarbonization
of Energy and Materials
                        </h3>
                        <div className="flex pt-5">
                      <Link className="tex_undr" href="/registration"> 
                      <div className="bg-gradient-to-b from-[#C3011A] to-[#47020B] text-white font-bold py-3 px-8 rounded-3xl cursor-pointer relative" data-aos="fade-up" data-aos-duration="1000">
                            Register Now
                        </div>
                      </Link>
                    </div>
                    </div>
                

                    <div className="flex justify-center md:justify-start mt-5">
                        <img
                            className="w-64" data-aos="fade-up" data-aos-duration="1500"
                            src="/image/white_logo_new.svg"
                            alt=""
                        />
                    </div>
                </div>
            </div>

        {/* <NewsBlog /> */}

        </div>
    );
}
