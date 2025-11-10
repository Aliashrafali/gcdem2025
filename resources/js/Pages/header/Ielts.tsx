import { Head } from "@inertiajs/react";
import Menu from "@/Components/Website/Menu";
import Footer from "@/Components/Website/Footer";
import GetInTouch from "@/Components/Website/GetInTouch";
import NewsBlog from "@/Components/Website/NewsBlog";
import HeaderImage from "../../Components/Website/HeaderImage";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

import "./Ielts.scss";

const students = [
    {
        id: 1,
        name: "Diana Janet",
        group: "IELTS/PTE",
        score: "9.0",
        image: "/images/person/per_3.png",
    },
    {
        id: 2,
        name: "Ethan Matthews",
        group: "IELTS/PTE",
        score: "8.0",
        image: "/images/person/per_1.png",
    },
    {
        id: 3,
        name: "Priya Sharma",
        group: "IELTS/PTE",
        score: "9.8",
        image: "/images/person/per_2.png",
    },
    {
        id: 4,
        name: "James Mitchell",
        group: "IELTS/PTE",
        score: "7.8",
        image: "/images/person/per_5.png",
    },
    {
        id: 5,
        name: "Olivia Carter",
        group: "IELTS/PTE",
        score: "8.5",
        image: "/images/person/per_4.png",
    },
];
const responsive = {
    superLargeDesktop: {
        breakpoint: { max: 4000, min: 1024 },
        items: 4,
    },
    desktop: {
        breakpoint: { max: 1024, min: 768 },
        items: 3,
    },
    tablet: {
        breakpoint: { max: 768, min: 464 },
        items: 2,
    },
    mobile: {
        breakpoint: { max: 464, min: 0 },
        items: 1,
    },
};

export default function Ielts() {
    return (
        <>
            <Head title="IELTS" />
            <Menu>
                <HeaderImage
                    title="IELTS/PTE"
                    image="/images/ielts_banner.png"
                    links={[{ router: "/ielts", name: "IELTS/PTE" }]}
                ></HeaderImage>
                <div className="container mx-auto py-4 px-4 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full pb-5">
                        {/* Left Section */}
                        <div className="flex flex-col py-5 justify-center md:col-span-2">
                            <h4 className="mb-3">
                                Achieving English Proficiency
                            </h4>
                            <h5 className="font-bold mb-1">
                                Tailored Training Programs
                            </h5>
                            <p className="mb-4">
                                Our coaching adapts to individual learning
                                styles, maximizing effectiveness and engagement
                                for all students.
                            </p>
                            <h5 className="font-bold mb-1">
                                Test Format Familiarization
                            </h5>
                            <p className="mb-4">
                                Comprehensive insights into test structure,
                                ensuring students approach their exams with
                                confidence and preparedness.
                            </p>
                            <h5 className="font-bold mb-1">
                                Continued Support
                            </h5>
                            <p className="mb-0">
                                Beyond training, we assist students with their
                                registration for tests, ensuring a smooth
                                experience from start to finish.
                            </p>
                        </div>

                        {/* Right Section */}
                        <div className="flex justify-center items-center md:col-span-1">
                            <img
                                src="/images/ielts.png"
                                alt="IELTS"
                                className="w-full"
                            />
                        </div>
                    </div>

                    <div className="shadow-lg rounded-xl">
                        <div className="bg-regal-blue rounded-t-lg">
                            <h4 className="p-2 px-4 pb-0 text-white fon-mob">
                                Students Achievements
                            </h4>
                            <p className="p-2 pt-0 mb-0 px-4 text-white">
                                IELTS/PTE​
                            </p>
                        </div>
                        <div className="bg-regal-boxgray rounded-b-xl p-4 pt-5 mb-10">
                            <Carousel
                                responsive={responsive}
                                infinite
                                autoPlay
                                autoPlaySpeed={3000}
                            >
                                {students.map((student) => (
                                    <div
                                        key={student.id}
                                        className="relative mt-2 flex flex-col items-center"
                                    >
                                        <img
                                            src={student.image}
                                            alt={student.name}
                                            className=""
                                        />
                                        <div className="text-center">
                                            <h5 className="text-lg mt-1 font-bold">
                                                {student.name}
                                            </h5>
                                            <p className="text-sm mb-0 text-gray-500">
                                                {student.group}
                                            </p>
                                            <p
                                                className="absolute pos w-20 h-20 mb-0 rounded-full flex flex-col items-center justify-center text-white font-bold shadow-lg border-4 border-[#0B3E87]"
                                                style={{
                                                    background:
                                                        "linear-gradient(to top, #0B3E87, #136CED)",
                                                    lineHeight: "1.2",
                                                }}
                                            >
                                                <span className="text-2xl leading-tight">
                                                    {student.score}
                                                </span>

                                                <span className="text-xs mt-0 leading-none">
                                                    Score
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </Carousel>
                        </div>
                    </div>
                </div>

                <GetInTouch></GetInTouch>
                <NewsBlog></NewsBlog>

                <Footer />
            </Menu>
        </>
    );
}
