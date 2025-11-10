import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";

export default function ContactPage() {
    return (
        <>
            <Head title="Venue And Program" />
            <Menu>
                <HeaderImage
                    title="Venue And Program"
                    image="/images/passbook.png"
                    links={[]}
                ></HeaderImage>
                {/* bankDetails */}
                <div className="bg-[#E2E7ED]">
                    <div className="w-full lg:w-9/12 mx-auto px-4 py-12 ">
                        <div className="flex flex-wrap justify-between">
                            <img src="/image/v_2.avif" alt="" />
                            <img src="/image/v_1.avif" alt="" />
                            <img
                                className="h-full"
                                src="/image/v_3.avif"
                                alt=""
                            />
                        </div>

                        {/* <div className="border-t-2 mt-4 border-[#e7e7e7]"></div> */}
                        <div className=" mt-8 gap-5 ">
                            {/* <div>
                                <img src="/images/email.svg" alt="" />
                            </div> */}
                            <div>
                                <p>contact@cimotechedu.com</p>
                            </div>
                        </div>

                        <div className=" mt-2 gap-5">
                            {/* <div>
                                <img src="/images/address.svg" alt="" />
                            </div> */}
                            <div>
                                <p>
                                    Venue: NTU Alumni @ One north 11 Slim
                                    Barracks Rise, Level 3, LT 301, Singapore
                                    138664.
                                </p>

                                 {/* <p>
                                    The venue is conveniently accessible from
                                    all parts of Singapore via public transport.
                                    Notable nearby landmarks include Little
                                    India, Orchard Road, Outram Park, Clarke
                                    Quay, Bugis, and Kallang.
                                </p>
                                <p>
                                    While we don't have specific hotel recommendations, feel free to explore the suggestions below for your accommodation options.
                                </p> */}

                                 <a className="text-[#8a2633]" href="Venue_GCDEM_ICLED.docx" download>
                                    Click here to download nearby facility
                                </a>
                            </div>
                        </div>

                        {/* <div className="flex flex-wrap mt-2 gap-5">
                        <div>
                            <img src="/images/telephone.svg" alt="" />
                        </div>
                        <div>
                            <p>+65 9157 3869</p>
                        </div>
                    </div> */}
                    </div>
                </div>
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4908.075797750408!2d103.78729107581671!3d1.303772161720465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da1a4383b19ba7%3A0xbb6ac2696159ecf1!2s11%20Slim%20Barracks%20Rise%2C%20Level%203%2C%20Singapore%20138664!5e1!3m2!1sen!2sin!4v1738046469192!5m2!1sen!2sin"
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>

                <div className="bg-[#eeee] bg-cover bg-center w-full pb-9">
                    <div className="w-full lg:w-9/12 mx-auto px-4 py-12">
                        <div className="grid lg:grid-cols-2 sm:grid-cols-1 gap-[65px] sm:gap-[15px] ">
                            <div>
                                <img
                                    className="h-full"
                                    src="/image/singapore2.avif"
                                    alt=""
                                />
                                <div className="text-[#082240] font-light mt-3 text-3xl">
                                    Let's explore Singapore
                                </div>
                            </div>
                            <div>
                                <h3 className="text-[#082240] text-2xl md:text-8xl">
                                    Welcome
                                </h3>
                                <div className="bg-[#082240] text-white p-5 px-9 rounded-full w-fit mt-5">
                                    Click icons to explore Singapore
                                </div>

                                <div className="grid lg:grid-cols-2 sm:grid-cols-1 gap-[65px] sm:gap-[15px] mt-5">
                                    <div className="bg-[#082240] p-5">
                                        <a href="https://www.visitsingapore.com/travel-guide-tips/" target="_blank">
                                            <div className="bg-white p-2 rounded-xl flex items-center justify-center">
                                                <svg
                                                    data-bbox="20 20 160 160.001"
                                                    viewBox="0 0 200 200"
                                                    height="31"
                                                    width="31"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    data-type="shape"
                                                    fill="#082240"
                                                >
                                                    <g>
                                                        <path d="M178.568 32.188l-8.266-8.254a10.265 10.265 0 0 0-11.756-1.958L74.72 55.245 43.434 24.001c-5.342-5.335-14.085-5.335-19.427 0s-5.342 14.065 0 19.401l31.192 31.149-33.439 84.024a10.23 10.23 0 0 0 1.96 11.74l8.266 8.255c2.143 2.14 5.7 1.838 7.451-.633l49.414-69.779 27.57 27.532c-.523 13.872-.898 28.087-.264 28.72l1.522 1.519a4.146 4.146 0 0 0 6.31-.536l17.143-24.208 24.242-17.12a4.132 4.132 0 0 0 .537-6.301l-1.522-1.52c-.627-.627-14.582-.267-28.337.248l-27.735-27.697 69.618-49.165a4.882 4.882 0 0 0 .633-7.442z"></path>
                                                    </g>
                                                </svg>
                                            </div>
                                            <p className="text-white mt-3 text-center mb-0">
                                                Travellers Essentials
                                            </p>
                                        </a>
                                    </div>
                                    <div className="bg-[#082240] p-5">
                                        <a href="https://www.visitsingapore.com/see-do-singapore/" target="_blank">
                                            <div className="bg-white p-3 px-3 rounded-xl flex items-center justify-center">
                                                <svg
                                                    data-bbox="37.5 20 125 160"
                                                    viewBox="0 0 200 200"
                                                    height="31"
                                                    width="31"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    data-type="shape"
                                                    fill="#082240"
                                                >
                                                    <g>
                                                        <path d="M133.406 122.514c-1.964 3.418-.718 7.826 2.777 9.632 7.917 4.09 12.427 9.062 12.427 13.059 0 8.311-19.389 20.877-48.611 20.877-29.223 0-48.611-12.566-48.611-20.877 0-4.009 4.533-8.996 12.491-13.094 3.507-1.806 4.754-6.229 2.777-9.651a6.95 6.95 0 0 0-9.213-2.693C45.188 126.114 37.5 135.15 37.5 145.206 37.5 164.42 65.481 180 100 180s62.5-15.58 62.5-34.794c0-10.033-7.656-19.053-19.867-25.397a6.95 6.95 0 0 0-9.227 2.705z"></path>
                                                        <path d="M100 20c-24.296 0-43.992 19.737-43.992 44.083a43.895 43.895 0 0 0 4.823 20.022c.11.216.231.427.359.633l32.923 53.004c2.716 4.372 9.057 4.372 11.773 0l32.923-53.004c.128-.206.249-.417.359-.633a43.898 43.898 0 0 0 4.823-20.022C143.992 39.737 124.296 20 100 20zm9.127 57.962c-14.009 9.714-29.286-5.595-19.592-19.632a5.329 5.329 0 0 1 1.338-1.341c14.009-9.717 29.288 5.594 19.593 19.632a5.382 5.382 0 0 1-1.339 1.341z"></path>
                                                    </g>
                                                </svg>
                                            </div>
                                            <p className="text-white mt-3 text-center mb-0">
                                                See and Explore
                                            </p>
                                        </a>
                                    </div>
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
