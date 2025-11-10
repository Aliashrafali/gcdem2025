import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import NewsBlog from "@/Components/Website/NewsBlog";
import { Head } from "@inertiajs/react";
import ContactForm from "../Components/Website/ContactForm";


export default function ContactUs() {
    return (
        <>
            <Head title="Contact Us" />
            <Menu>
                <HeaderImage title="Contact Us" image="/images/passbook.png"
                    links={[
                        { router: "/contact-us", name: "Contact Us" },
                    ]}></HeaderImage>

                <div className="">
                    <div className="container mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 py-14">

                            <div className="bg-gray-100 p-8 rounded-lg">
                                <h1 className="col-blue">Talk to us</h1>
                                <ContactForm></ContactForm>
                            </div>

                            <div className="p-8">

                                <div className="space-y-8 ">
                                    <h1 className="col-blue">Get in Touch</h1>

                                    <div className="flex items-start space-x-4">
                                        <img src="images/phone_s1.svg" alt="Location Icon" className="" />
                                        <div>
                                            <p className="text-lg font-semibold text-regal-blue mb-0">Location</p>
                                            <p className="text-sm mb-0 text-gray-600 w-3/4">
                                                New no 6/2, old no, 51, 1st Main Rd, near Woodlands Hotel, CIT Colony, Mylapore, Chennai, Tamil Nadu 600004
                                            </p>
                                        </div>
                                    </div>


                                    <div className="flex items-start space-x-3">
                                        <img src="images/phone_s2.svg" alt="Phone Icon" className="" />
                                        <div>
                                            <p className="text-lg font-semibold text-regal-blue mb-0">Phone</p>
                                            <a href="tel:+919972514002" className="text-sm text-blue-600 hover:underline">
                                                +91 99725 14002
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3">
                                        <img src="images/phone_s3.svg" alt="Email Icon" className="" />
                                        <div>
                                            <p className="text-lg font-semibold text-regal-blue mb-0">Email</p>
                                            <a href="mailto:getus@edulogyconsultant.com" className="text-sm text-blue-600 hover:underline">
                                                getus@edulogyconsultant.com
                                            </a>
                                        </div>
                                    </div>
                                </div>

                            </div>

                        </div>
                    </div>
                    {/* Map */}
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1195.6736665589276!2d80.26041126961849!3d13.042777305711878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526631447cf0a7%3A0xd97e39436426ad9d!2s10%2C%20CIT%20Colony%2C%20Mylapore%2C%20Chennai%2C%20Tamil%20Nadu%20600004!5e1!3m2!1sen!2sin!4v1732785025057!5m2!1sen!2sin"
                        width="100%"
                        height="400px"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade">
                    </iframe>


                </div>


                {/* <Scroller2></Scroller2> */}
                {/* <GetInTouch></GetInTouch> */}
                <NewsBlog></NewsBlog>
                <Footer />
            </Menu>
        </>
    );
}
