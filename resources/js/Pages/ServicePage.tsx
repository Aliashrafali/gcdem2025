import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";

export default function ServicePage() {
    const DistinguishedYoung = [
      
        {
            id: 1,
            imgSrc: "/image/ys_2.png",
            role: "Assistant Professor (Catalysis and Electrosynthesis Group)",
            name: "Dr. Xianbiao Fu",
            details:
                "Department of Materials Science & Engineering National University of Singapore (NUS)",
        },
        {
            id: 12,
            imgSrc: "/image/ys_12.png",
            role: "Assistant Professor",
            name: "Dr, Jihyun Baek",
            details:
                "Department of Mechanical Engineering National University of Singapore",
        },
         {
            id: 2,
            imgSrc: "/image/ys_4.png",
            role: "",
            name: "Dr. Motiar Rahaman",
            details:
                "University of Liège, Belgium",
        },
          {
            id: 3,
            imgSrc: "/image/ys_5.png",
            role: "",
            name: "Dr. Vipul Agarwal",
            details:
                "Senior Lecturer and National Intelligence Fellow Cluster for Advanced Macromolecular Design (CAMD) School of Chemical Engineering The University of New South Wales, Australia",
        },
                {
            id: 13,
            imgSrc: "/image/ys_13.png",
            role: "",
            name: "Dr. Sang Cheol Kim",
            details:
                "Presidential Young Professorship, Chemical and Biomolecular Engineering, National University of Singapore",
        },
          {
            id: 4,
            imgSrc: "/image/ys_1.png",
            role: "",
            name: "Dr. Anupam Trivedi",
            details: "National University of Singapore",
        },
            {
            id: 5,
            imgSrc: "/image/ys_3.png",
            role: "Assistant Professor",
            name: "Dr. Santosh Kumar Gugulothu",
            details:
                "Department of Mechanical Engineering NIT Andhra Pradesh, India",
        },
            {
            id: 6,
            imgSrc: "/image/ds_3.png",
            role: "Assistant Professor",
            name: "Dr. Sayan Kar",
            details:
                "Department of Sustainable Energy Engineering Indian Institute of Technology Kanpur, India",
        },
            {
            id: 7,
            imgSrc: "/image/ys_7.png",
            role: "",
            name: "Dr. Shiva Kumar Sampangi",
            details:
                "Hydrogen Research Centre, Brandenburg University of Technology Cottbus-Senftenberg (BTU), Germany",
        },
          {
            id: 8,
            imgSrc: "/image/ys_8.png",
            role: "Assistant Professor",
            name: "Dr. Kingshuk Roy",
            details:
                "Research Institute for Sustainable Energy (RISE) TCG CREST, Kolkata, India",
        },
         {
            id: 9,
            imgSrc: "/image/ys_9.png",
            role: "",
            name: "Dr. Asheesh Kumar",
            details:
                "CSIR-Indian Institute of Petroleum, Dehradun, India",
        },
           {
            id: 10,
            imgSrc: "/image/ys_10.png",
            role: "Assistant Professor",
            name: "Dr. Partha Kumbhakar",
            details:
                "Department of Physics & Electronics CHRIST University, India",
        },
        {
            id: 11,
            imgSrc: "/image/ys_11.png",
            role: "Assistant Professor",
            name: "Dr. Prithidipa Sahoo",
            details:
                "Department of Chemistry Visva-Bharati, Santiniketan",
        },
    ];
    const Distinguished = [
           {
            id: 1,
            imgSrc: "/image/dis_2.png",
            role: "Nanyang Assistant Professor",
            name: "Dr. Leow Wan Ru",
            details:
                "School of Chemistry, Chemical Engineering and Biotechnology Nanyang Technological University, Singapore",
        },
        {
            id: 2,
            imgSrc: "/image/dis_1.png",
            role: "Assistant Professor & Head",
            name: "Dr. Uttam Kumar Ghorai",
            details:
                "Department of Industrial Chemistry & Applied Chemistry Ramakrishna Mission Vidyamandira, Belur Math, India",
        },
            {
            id: 3,
            imgSrc: "/image/ds_5.png",
            role: "Department of Mechanical Engineering",
            name: "Dr. Sing Swee Leong",
            details: "National University of Singapore, Singapore",
        },
           {
            id: 4,
            imgSrc: "/image/ds_4.png",
            role: "Associate Professor",
            name: "Dr. Christopher H. T. Lee",
            details: "School of EEE Assistant Chair (Research) and IET Fellow Nanyang Technological University, Singapore",
        },
    ];

    return (
        <>
            <Head title="DISTINGUISHED/YOUNG SCIENTIST AWARD" />
            <Menu>
                <HeaderImage
                    title="Distinguished/Young Scientist Award"
                    image="/image/bg_home.png"
                    links={[]}
                ></HeaderImage>

                <div className="bg-[#f3f4f6]">
                    <div className="w-full lg:w-9/12 mx-auto px-4 py-12">
                        {/* Distinguished Card */}
                        <div className="mt-3">
                            <h4>Distinguished Scientists</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-3">
                                {Distinguished.map((member) => (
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
                        <div className="Dis_scie mt-6">
                            <h4>Young Scientists</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-3">
                                {DistinguishedYoung.map((member) => (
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
                                <h4>
                                    Distinguished/Young Scientist Award
                                    Nomination Criteria
                                </h4>
                                <ul>
                                    <li>
                                        <b>Eligibility:</b> Must possess a PhD
                                        awarded within the last 10 years (as of
                                        October 2025).
                                    </li>

                                    <li>
                                        <b>Nomination:</b> Candidates must be
                                        nominated by a senior scientist or a
                                        conference committee.
                                    </li>

                                    <li>
                                        <b>Performance:</b> Demonstrated
                                        outstanding performance and
                                        contributions in their scientific
                                        domain.
                                    </li>
                                    <li>
                                        <b>Impact:</b> Significant impact on the
                                        field through research, publications, or
                                        innovations.
                                    </li>
                                    <li>
                                        <b>Collaboration:</b> Evidence of
                                        effective collaboration with other
                                        scientists or institutions.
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
                                    src="/image/award.png"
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
