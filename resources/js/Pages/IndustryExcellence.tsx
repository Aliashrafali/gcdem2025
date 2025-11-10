import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";







const IndustryExcellenceAward = [
      {
        id: 1,
        imgSrc: "/image/IE_1.png",
        role: "",
        name: "Dr. Avishek Kumar",
        details: "Co-founder and CEO VFlowTech Pte Ltd",
    },
    {
        id: 2,
        imgSrc: "/image/man_1.png",
        role: "",
        name: "Dr. Shital Das",
        details: "Technology Lead NG Nordic",
    },
     {
        id: 3,
        imgSrc: "/image/man_3.png",
        role: "",
        name: "Dr. Kambiz Ansari",
        details: "Chief Engineer, SCHOTT AC Singapore Pte. Ltd. Singapore",
    },
    //   {
    //     id: 4,
    //     imgSrc: "/image/man_2.png",
    //     role: "",
    //     name: "Mobashir Mohammad",
    //     details: "Co-founder and CEO, Ackcio",
    // },
       {
        id: 5,
        imgSrc: "/image/man_4.png",
        role: "",
        name: "Dr. Satyen Kumar Das",
        details: "CGM (RT) IOCL R&D Centre Faridabad, India",
    },
      {
        id: 6,
        imgSrc: "/image/ec_4.png",
        role: "",
        name: "Dr. Arunabh Ghosh",
        details: "Senior General Manager & Lead - Cell Manufacturing Reliance Industries Limited",
    },
         {
        id: 7,
        imgSrc: "/image/ec_6.png",
        role: "",
        name: "Dr.Sudhiranjan Tripathy",
        details: "Senior Principal Scientist I Institute of Materials Research and Engineering (IMRE), A*STAR Singapore",
    },
];

export default function IndustryExcellence() {
    return (
        <>
            <Head title="Industry Excellence Award" />
            <Menu>
                <HeaderImage
                    title="Industry Excellence Award"
                    image="/image/bg_home.png"
                    links={[]}
                ></HeaderImage>

                <div className="bg-[#f3f4f6]">
                <div className="w-full lg:w-9/12 mx-auto px-4 py-12">
                <div className="Dis_scie">
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                     {IndustryExcellenceAward.map((member) => (
                         <div
                             key={member.id}
                             className="flex flex-col bg-white p-4 rounded-lg shadow-md"
                         >
                             <img
                                 src={member.imgSrc}
                                 alt={member.name}
                                 className="mb-4 transform transition duration-500 hover:scale-105 rounded-xl"
                             />
                             <h6 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent font-bold text-2lg">
                                 {member.name}
                             </h6>
                             <h4 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent font-bold text-xl">
                                 {member.role}
                             </h4>
                             <p className="text-[#505050] mb-0 pt-1">
                                 {member.details}
                             </p>
                         </div>
                     ))}
                 </div>
             </div>

                    <div className="flex flex-col lg:flex-row lg:justify-between lg:gap-20 mt-10">
                        {/* Text Section */}
                        <div
                            className="lg:w-1/2 mb-6 lg:mb-0"
                            data-aos="fade-up"
                            data-aos-duration="3000"
                        >
                            <h4>Industry Excellence Award</h4>
                            <ul>
                                <li>
                                    <b>Expertise:</b> Recognized as an expert in their domain.
                                </li>
                               
                                <li>
                                    <b>Product Innovation:</b> Demonstrated success in developing innovative products that meet market needs.
                                </li>
                                
                                <li>
                                    <b>Commercial Impact:</b> Proven track record of effective commercialization strategies leading to business growth.
                                </li>
                                <li>
                                    <b>Leadership Qualities:</b> Exemplary leadership skills, inspiring teams and driving organizational success.
                                </li>
                                <li>
                                    <b>Sustainability Impact:</b> Commitment to sustainable practices that positively affect society and the environment.
                                </li>
                                <li>
                                    <b>Vision:</b> Forward-thinking approach to industry challenges and opportunities for advancement.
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
                                src="/image/ie_award.png"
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
