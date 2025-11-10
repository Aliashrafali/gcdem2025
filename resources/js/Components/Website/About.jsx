export default function About() {
    return (
        <div id="aboutus" className="bg-[#0364D6] py-12">
            <div className="w-full lg:w-9/12 mx-auto px-4">
                <div className="pb-10 pt-4">
                   

                    <h1 data-aos="fade-up" className="text-3xl font-bold text-white mb-12">About Us</h1>

                    <div className="grid grid-cols-1 lg:grid-cols-5 md:gap-10">
                        <div className="col-span-3 space-y-3">

                            <div
                                className="bg-white rounded-lg  p-4 "
                                data-aos="fade-up"
                            >

                                <div>
                                    <div className="flex items-center gap-3">
                                        <div>
                                            <img src="/images/mission.svg" className="" alt="" />
                                        </div>
                                        <h3 className="font-bold text-2xl text-center md:text-left text-[#0364D6]">Mission Statement</h3>
                                    </div>
                                    <p className="mt-3">To be a global leader in skill development and educational innovation, enabling individuals and professionals to acquire specialized knowledge for the industries of the 21st century. We aim to bridge the gap between academic curricula and industry needs, creating meaningful, real-world solutions for pressing global challenges, particularly in renewable energy and alternative computing technologies. We envision a future where continuous learning and collaboration shape a sustainable, forward-thinking workforce that drives progress across industries and communities.</p>
                                </div>
                            </div>
                            <div
                               className="bg-white p-4 rounded-lg"
                                data-aos="fade-up"
                            >
                                {/* <div>
                                    <img src="/images/vision.svg" className="w-20" alt="" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-2xl text-center md:text-left">Core Values</h3>
                                    <p className="mt-1">Cimotech Edu bridges the gap between industry needs and academic curricula by offering specialized training that equips individuals with the skills for the 21st century. We focus on global challenges like the energy transition and alternative computing technologies, providing impactful programs for career growth and adaptability. Additionally, we are committed to developing intellectual property in renewable energy to support sustainable innovation.</p>
                                </div> */}
                                <div>
                                    <div className="flex items-center gap-3">
                                        <div>
                                            <img src="/images/vision.svg" className="" alt="" />
                                        </div>
                                        <h3 className="font-bold text-2xl text-center md:text-left text-[#0364D6]">Our Vision</h3>
                                    </div>
                                    <p className="mt-3">Cimotech Edu bridges the gap between industry needs and academic curricula by offering specialized training that equips individuals with the skills for the 21st century. We focus on global challenges like the energy transition and alternative computing technologies, providing impactful programs for career growth and adaptability. Additionally, we are committed to developing intellectual property in renewable energy to support sustainable innovation.</p>
                                </div>
                            </div>
                        </div>
                        <div
                            className="col-span-2 shine-hover flex justify-center lg:col-span-2 mt-12 md:mt-0"
                            data-aos="fade-up"
                        >
                            <img
                                className="w-full h-auto"
                                src="/images/about_us.png"
                                alt="About Us Image"
                            />
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}
