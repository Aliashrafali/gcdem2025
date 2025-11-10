import { Head } from "@inertiajs/react";
import { useEffect, useState } from "react";
import Menu from "@/Components/Website/Menu";
import LandingPage from "@/Components/Website/LandingPage";
import WhoWeAre from "@/Components/Website/WhoWeAre";
import OurService from "@/Components/Website/OurService";
import WhyChooseUs from "@/Components/Website/WhyChooseUs";
import ConnectWithUs from "@/Components/Website/ConnectWithUs";
import CourseCategory from "@/Components/Website/CourseCategory";
import Footer from "@/Components/Website/Footer";
import NewsBlog from "@/Components/Website/NewsBlog";
import PlenarySpeaker from "@/Components/Website/PlenarySpeaker";

export default function Welcome() {
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        console.log("document.readyState", document.readyState);
        if (document.readyState === "complete") {
            setLoading(false);
        } else {
            window.onload = () => {
                console.log("loaded");
                setLoading(false);
            };
        }
    }, []);
    return (
        <>
            <Head title="GCDEM-2025 | SINGAPORE" />
            {loading ? (
                <div className="flex justify-center items-center h-screen">
                    <div
                        className="spinner-border animate-spin inline-block w-8 h-8 border-4 rounded-full"
                        role="status"
                    >
                        <span className="hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <Menu>
                    <LandingPage></LandingPage>
                    {/* <LandingPage1></LandingPage1> */}
                    <NewsBlog></NewsBlog>
                    <ConnectWithUs></ConnectWithUs>

                    <PlenarySpeaker></PlenarySpeaker>
                  
                    <CourseCategory></CourseCategory>
                    {/* <OurService></OurService> */}
                    <WhoWeAre></WhoWeAre>
                    {/* <Scroller1></Scroller1> */}
                    {/* <About></About> */}

                    {/* <Customer></Customer> */}
                    {/* <PhotoGallery></PhotoGallery> */}
                    {/* <GetIn></GetIn> */}
                    {/* <GetInTouch></GetInTouch> */}
                    {/* <SubscribePage></SubscribePage> */}
                    {/* <NewsBlog></NewsBlog> */}
                    <div id="aboutus">
                        <WhyChooseUs></WhyChooseUs>
                    </div>
                    <Footer></Footer>
                </Menu>
            )}
        </>
    );
}
