import FreeConsultation from "./FreeConsultation";
import "./LandingPage.scss";
import MovingImage from "./MovingImage";

export default function LandingPage() {
    
    const handleScrollToAboutUs = (e) => {
        e.preventDefault();
        const aboutUsSection = document.getElementById("aboutus");
        const offsetTop = aboutUsSection.offsetTop - 100;
        window.scrollTo({ top: offsetTop, behavior: "smooth" });
    };

    return (
        <div className="section home overflow-hidden">
            <div className="container mx-auto">
                <div className="flex gap-10 mx-3 md:mx-10 home-inner pb-5 items-center">

                    <div className="flex flex-col flex-1 py-5 hidden md:block" data-aos="fade-up">
                        <div className="py-10">
                            <MovingImage src="/images/home3-01.png" alt="" />
                        </div>
                        <div className="flex-1 flex justify-end items-center">
                            <div>
                                <MovingImage src="/images/home3-02.png" alt="" />
                            </div>
                        </div>
                        <div className="">
                            <MovingImage src="/images/home3-03.png" alt="" />
                        </div>
                    </div>

                    <div className="hometext mx-2 md:mx-5 my-2 md:my-10 flex" >
                        <div className="mt-4">
                            <h1 className="text-gradient pb-1" data-aos="fade-up">
                                Your Pathway to Studying Abroad
                            </h1>
                            <p className="mt-4 text-justify" data-aos="fade-up">
                                We specialize in helping students achieve their
                                dreams of studying abroad. Our comprehensive
                                services are designed to support you every step of
                                the way, from navigating visa and immigration
                                processes to preparing for IELTS/PTE exams, and even
                                booking your tickets.
                            </p>
                            <div className="flex gap-3 justify-between mt-5 text-sm" >
                                <div className="flex flex-col" data-aos="fade-up">
                                    <div className="">
                                        <img src="/images/star.svg" alt="" />
                                    </div>
                                    <div className="">
                                        <p>4.9 /5 - from 12k reviews</p>
                                    </div>
                                    <div className="">
                                        <img src="/images/google.svg" alt="" />
                                    </div>
                                </div>
                                <div className="flex flex-col" data-aos="fade-up">
                                    <div className="flex gap-2">
                                        <div>
                                            <img src="/images/tick.svg" alt="" />
                                        </div>
                                        <div>
                                            <p>2,000+ Students Placed</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <div>
                                            <img src="/images/tick.svg" alt="" />
                                        </div>
                                        <div>
                                            <p>IELTS/PTE Prep Experts</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col" data-aos="fade-up">
                                    <div className="flex gap-2">
                                        <div>
                                            <img src="/images/tick.svg" alt="" />
                                        </div>
                                        <div>
                                            <p>Visa Success Higher</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <div>
                                            <img src="/images/tick.svg" alt="" />
                                        </div>
                                        <div>
                                            <p>Hassle-Free Travel</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-5">
                                <a href="#aboutus" className="button-primary text-white" data-aos="fade-up" onClick={handleScrollToAboutUs}>Know More</a>
                            </div>
                            <FreeConsultation></FreeConsultation>
                        </div>
                    </div>

                    <div className="flex flex-col flex-1  py-5 hidden md:block" data-aos="fade-up">
                        <div className="pt-10 flex justify-end items-center">
                            <MovingImage src="/images/home3-04.png" alt="" />
                        </div>
                        <div className="h-1/2 items-center flex">
                            <div>
                                <MovingImage src="/images/home3-05.png" alt="" />
                            </div>
                        </div>
                        <div className="flex justify-end items-center">
                            <MovingImage src="/images/home3-06.png" alt="" />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
