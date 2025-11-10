import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";

export default function IndustryExcellence() {
    const earlyCareerSpeakers = [
        // {
        //     id: 1,
        //     imgSrc: "/image/ecs_1.png",
        //     role: "",
        //     name: "Dr. Rajesh Das",
        //     details:
        //         "Department of Chemical and Biomolecular Engineering, National University of Singapore",
        // },
          {
            id: 2,
            imgSrc: "/image/ecs_2.png",
            role: "",
            name: "Dr. Jibitesh Kumar Panda",
            details:
                "Manipal Institute of Technology",
        },
        //    {
        //     id: 3,
        //     imgSrc: "/image/ec_3.png",
        //     role: "",
        //     name: "Dr. Khushboo Yadava",
        //     details:
        //         "Indian Institute of Technology-Mandi, India",
        // },
           {
            id: 4,
            imgSrc: "/image/ec_7.png",
            role: "",
            name: "Dr. Ankita Bishnoi",
            details:
                "Fraunhofer IFAM, Germany",
        },
          {
            id: 5,
            imgSrc: "/image/ec_8.jpg",
            role: "",
            name: "Dr. Anamika Kalita Deka",
            details:
                "Central Institute of Technology Kokrajhar, Kokrajhar, Assam, India",
        },
    ];

    return (
        <>
            <Head title="Early Career Invited" />
            <Menu>
                <HeaderImage
                    title="Early Career Invited"
                    image="/image/bg_home.png"
                    links={[]}
                ></HeaderImage>

                <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6 mb-6">
                    {earlyCareerSpeakers.map((speaker) => (

                            <div
                                key={speaker.id}
                                className="flex flex-col bg-white p-4 rounded-lg shadow-md "
                            >
                                <img
                                    src={speaker.imgSrc}
                                    alt={speaker.name}
                                    className="mb-4 transform transition duration-500 hover:scale-105 rounded-xl"
                                />
                                <h5 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent font-bold text-lg">
                                    {speaker.name}
                                </h5>
                                <p className="text-[#505050] mb-0">
                                    {speaker.role}
                                </p>
                                <p className="text-[#505050] mb-0 pt-1">
                                    {speaker.details}
                                </p>
                            </div>
                    ))}
                </div>
                        </div>


                <div className="bg-[#f3f4f6]">
                    <div className="w-full lg:w-9/12 mx-auto px-4 py-12">
                        <div className="flex flex-col lg:flex-row lg:justify-between lg:gap-20">
                            {/* Text Section */}
                            <div
                                className="lg:w-1/2 mb-6 lg:mb-0"
                                data-aos="fade-up"
                                data-aos-duration="3000"
                            >
                                <h4>
                                    Early Career Invited Talk Nomination
                                    Criteria
                                </h4>
                                <ul>
                                    <li>
                                        <b>Eligibility:</b> Must possess a PhD
                                        awarded within the last 5 years (as of
                                        October 2025).
                                    </li>

                                    <li>
                                        <b>Nomination:</b> Nominations should be
                                        made by a peer scientist or a conference
                                        committee member.
                                    </li>

                                    <li>
                                        <b>Performance:</b> Demonstrated
                                        progressive performance and achievements
                                        in their research domain.
                                    </li>
                                    <li>
                                        <b>Innovation:</b> Evidence of
                                        innovative contributions or novel
                                        approaches in their field.
                                    </li>
                                    <li>
                                        <b>Engagement:</b> Active participation
                                        in conferences, workshops, or seminars.
                                    </li>
                                </ul>
                            </div>
                            {/* Image Section */}
                            <div
                                className="lg:w-1/2 contents"
                                data-aos="fade-up"
                                data-aos-duration="3000"
                            >
                                <img
                                    className="transform transition duration-500 hover:scale-105 "
                                    src="/image/ec_talk.png"
                                    alt="About Us"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-center mt-5">
                            <div>
                                <div>
                                    <h3 className="text-[#8a2633]">
                                        Nomination Deadline August 19, 2025
                                    </h3>
                                </div>
                                <div className="mt-5 flex justify-center">
                                    <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md text-center">
                                        <p className="font-semibold text-lg mb-2">
                                            Send your CV to Prof Wong Kin Shun,
                                            Terence
                                        </p>
                                        <p className="mb-4">
                                            Email:&nbsp;
                                            <a
                                                href="mailto:ekswong@ntu.edu.sg"
                                                className="text-blue-600 hover:underline"
                                            >
                                                ekswong@ntu.edu.sg
                                            </a>
                                        </p>
                                        <p className="font-semibold text-lg mb-2">
                                            Dr. Goutam Kumar Dalapati
                                        </p>
                                        <p>
                                            Email:&nbsp;
                                            <a
                                                href="mailto:goutam.dalapati@sunkonnect.co"
                                                className="text-blue-600 hover:underline"
                                            >
                                                goutam.dalapati@sunkonnect.co
                                            </a>
                                        </p>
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
