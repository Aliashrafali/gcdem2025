import React from "react";

const PlenarySpeaker = () => {
    const Speakers = [
        {
            id: 1,
            imgSrc: "/image/per_24.png",
            role: "",
            name: "Prof. Manish Chhowalla",
            details:
                "Department of Materials Science and Metallurgy, University of Cambridge, UK",
            education: "",
        },
        {
            id: 2,
            imgSrc: "/image/per_10.png",
            role: "Co-Chair",
            name: "Prof. Ibrahim Dincer",
            details: "Ontario Tech University, Canada",
            education:
                "Automotive, Mechanical and Manufacturing Engineering Faculty of Engineering and Applied Science",
        },
        {
            id: 3,
            imgSrc: "/image/per_18.png",
            role: "",
            name: "Prof. Mohini Sain",
            details:
                "Director, Centre for Biocomposites and Biomaterials Processing University of Toronto, Canada",
            education: "",
        },
        {
            id: 4,
            imgSrc: "/image/pe_1.png",
            role: "",
            name: "Prof. Hongjin Fan",
            details:
                "School of Chemistry, Chemical Engineering and Biotechnology, Nanyang Technological University, Singapore",
            education: "",
        },
        {
            id: 5,
            imgSrc: "/image/ds_6.png",
            role: "",
            name: "Prof. Kanishka Biswas",
            details:
                "International Centre of Materials Science (ICMS) Jawaharlal Nehru Centre for Advanced Scientific Research (JNCASR), India",
            education: "",
        },
        {
            id: 6,
            imgSrc: "/image/ds_7.png",
            role: "",
            name: "Prof. Zafar Said",
            details:
                "Department of Mechanical and Aerospace Engineering United Arab Emirates University (UAEU), UAE",
            education: "",
        },
        {
            id: 7,
            imgSrc: "/image/ds_8.png",
            role: "",
            name: "Prof. Sanjib Kumar Panda",
            details:
                "Department of Electrical and Computer Engineering National University of Singapore",
            education: "",
        },
    ];

    const invitedSpeakers = [
        // {
        //     id: 1,
        //     imgSrc: "/image/per_17.png",
        //     role: "",
        //     name: "Prof. Suhash Ranjan Dey",
        //     details: "Indian Institute of Technology Hyderabad, India",
        // },
        {
            id: 2,
            imgSrc: "/image/Is_3.png",
            role: "",
            name: "Prof. Bhola Nath Pal",
            details:
                "School of Materials Science and Technology, Indian Institute of Technology (BHU), India",
        },
        {
            id: 3,
            imgSrc: "/image/Is_1.png",
            role: "Deputy Director VK7",
            name: "Prof. ABU BAKAR BIN SULONG",
            details: "Universiti Kebangsaan - Malaysia",
        },
        // {
        //     id: 4,
        //     imgSrc: "/image/Is_2.png",
        //     role: "",
        //     name: "Prof. Dipankar Bandyopadhyay",
        //     details: "Indian Institute of Technology Guwahati, Assam, India",
        // },
        // {
        //     id: 5,
        //     imgSrc: "/image/in_4_new.png",
        //     role: "",
        //     name: "Prof. Priyankar Paira",
        //     details: "Institute of Technology (VIT), Vellore, India",
        // },
        // {
        //     id: 6,
        //     imgSrc: "/image/per_21.png",
        //     role: "Assistant Professor",
        //     name: "Dr. Debasis De",
        //     details:
        //         "Centre of Rajiv Gandhi Institute of Petroleum Technology, Jais, U.P.",
        // },
        // {
        //     id: 7,
        //     imgSrc: "/image/per_22.png",
        //     role: "",
        //     name: "Dr. Indrajit Shown",
        //     details: "Hindustan Institute of Technology and Science, India",
        // },
        // {
        //     id: 8,
        //     imgSrc: "/image/per_23.png",
        //     role: "",
        //     name: "Dr. Sambasivam Sangaraju",
        //     details: "National Water & Energy Center, UAE University, UAE",
        // },
        {
            id: 9,
            imgSrc: "/image/per_25.png",
            role: "",
            name: "Dr. Neetu Jha ",
            details:
                "Department of Physics, Institute of Chemical Technology, Mumbai, India",
        },
        {
            id: 10,
            imgSrc: "/image/ec_5.png",
            role: "Professor ",
            name: "Dr. Umesh Mishra",
            details:
                "Department of Civil Engineering, NIT Agartala Tripura, India",
        },
        {
            id: 11,
            imgSrc: "/image/ys_6.png",
            role: "Director & Professor ",
            name: "Dr. Srithar Rajoo",
            details:
                "Institute for Sustainable Transport (IST) Universiti Teknologi Malaysia MALAYSIA",
        },
        {
            id: 12,
            imgSrc: "/image/ins_1.png",
            role: "",
            name: "Dr. Satyasankar Jana",
            details:
                "Principal Scientist I, Resource Circularity Institute of Sustainability for Chemicals, Energy and Environment (ISCE2), A*STAR Singapore",
        },
        {
            id: 13,
            imgSrc: "/image/per_27.png",
            role: "",
            name: "Dr. Rashad A. Al-Gaashani",
            details: "Qatar Environment and Energy Research Institute Qatar",
        },
        {
            id: 14,
            imgSrc: "/image/per_28.png",
            role: "Professor",
            name: "Dr. Amit Kumar",
            details:
                "Chemical Engineering Indian Institute of Technology Guwahati, India",
        },
        {
            id: 15,
            imgSrc: "/image/per_29.png",
            role: "Professor",
            name: "Dr. Pankaj Tiwari",
            details:
                "Chemical Engineering Indian Institute of Technology Guwahati, India",
        },
        {
            id: 16,
            imgSrc: "/image/per_30.png",
            role: "Assistant Professor",
            name: "Dr. Manish Singh",
            details: "Indian Institute of Technology, Patna, India",
        },
        {
            id: 17,
            imgSrc: "/image/per_32.png",
            role: "",
            name: "Prof. Sagar D. Delekar",
            details:
                "Department of Chemistry, Shivaji University, Kolhapur, India.",
        },
        {
            id: 18,
            imgSrc: "/image/per_33.png",
            role: "Assistant Professor",
            name: "Dr. Farsa Ram",
            details:
                "Interdisciplinary Centre for Energy Research Indian Institute of Science, Bangalore, India",
        },
    ];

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
            details: "University of Liège, Belgium",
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
            details: "CSIR-Indian Institute of Petroleum, Dehradun, India",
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
            details: "Department of Chemistry Visva-Bharati, Santiniketan",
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
            details: "Ramakrishna Mission Vidyamandira, Belur Math, India",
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
            details:
                "School of EEE Assistant Chair (Research) and IET Fellow Nanyang Technological University, Singapore",
        },
    ];

    const EmpoweringWomen = [
        // {
        //     id: 1,
        //     imgSrc: "/image/w_1.png",
        //     role: "Assistant Professor",
        //     name: "Dr. Dhivya Sampath Kumar",
        //     details: "Singapore Institute of Technology",
        // },
        {
            id: 2,
            imgSrc: "/image/ew_1.png",
            role: "Assistant Professor",
            name: "Dr. Bharati Debnath",
            details:
                "Ph.D Research Institute for Sustainable Energy (RISE) TCG-CREST, India",
        },
    ];

    const earlyCareerSpeakers = [
        // {
        //     id: 1,
        //     imgSrc: "/image/ecs_1.png",
        //     role: "",
        //     name: "Dr. Rajesh Das",
        //     details: "National University of Singapore",
        // },
        {
            id: 2,
            imgSrc: "/image/ecs_2.png",
            role: "",
            name: "Dr. Jibitesh Kumar Panda",
            details: "Manipal Institute of Technology",
        },
        //   {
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
            details: "Fraunhofer IFAM, Germany",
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
            details:
                "Senior General Manager & Lead - Cell Manufacturing Reliance Industries Limited",
        },
        {
            id: 7,
            imgSrc: "/image/ec_6.png",
            role: "",
            name: "Dr.Sudhiranjan Tripathy",
            details:
                "Senior Principal Scientist I Institute of Materials Research and Engineering (IMRE), A*STAR Singapore",
        },
    ];
    return (
        <div className="bg-[#f3f4f6]">
            <div className="w-full lg:w-9/12 mx-auto px-4 pt-8">
                <h1
                    className="text-3xl uppercase tracking-wide font-bold bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent aos-init aos-animate"
                    data-aos="fade-up"
                >
                    Plenary Speaker
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                    {Speakers.map((member) => (
                        <div
                            key={member.id}
                            className="flex flex-col bg-white p-4 rounded-lg shadow-md "
                        >
                            <img
                                src={member.imgSrc}
                                alt={member.name}
                                className="mb-4 transform transition duration-500 hover:scale-105 rounded-xl"
                            />
                            <h5 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent font-bold text-lg">
                                {member.name}
                            </h5>
                            <p className="text-[#505050] mb-0 pt-1">
                                {member.details}
                            </p>
                            <p className="text-[#505050] mb-0">
                                {member.education}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full lg:w-9/12 mx-auto px-4 pt-8 pb-8">
                <h1
                    className="text-3xl uppercase tracking-wide font-bold bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent aos-init aos-animate"
                    data-aos="fade-up"
                >
                    Industry Excellence Award
                </h1>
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

            <div className="w-full lg:w-9/12 mx-auto px-4 pt-8">
                <h1
                    className="text-3xl uppercase tracking-wide font-bold bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent aos-init aos-animate"
                    data-aos="fade-up"
                >
                    Distinguished Scientist Speaker
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                    {Distinguished.map((member) => (
                        <div
                            key={member.id}
                            className="flex flex-col bg-white p-4 rounded-lg shadow-md "
                        >
                            <img
                                src={member.imgSrc}
                                alt={member.name}
                                className="mb-4 transform transition duration-500 hover:scale-105 rounded-xl"
                            />
                            <h5 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent font-bold text-lg">
                                {member.name}
                            </h5>
                            {/* <p className="text-[#505050] mb-0">{member.role}</p> */}
                            <p className="text-[#505050] mb-0 pt-1">
                                {member.details}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full lg:w-9/12 mx-auto px-4 pt-8">
                <h1
                    className="text-3xl uppercase tracking-wide font-bold bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent aos-init aos-animate"
                    data-aos="fade-up"
                >
                    Young Scientist Speaker
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                    {DistinguishedYoung.map((member) => (
                        <div
                            key={member.id}
                            className="flex flex-col bg-white p-4 rounded-lg shadow-md "
                        >
                            <img
                                src={member.imgSrc}
                                alt={member.name}
                                className="mb-4 transform transition duration-500 hover:scale-105 rounded-xl"
                            />
                            <h5 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent font-bold text-lg">
                                {member.name}
                            </h5>
                            {/* <p className="text-[#505050] mb-0">{member.role}</p> */}
                            <p className="text-[#505050] mb-0 pt-1">
                                {member.details}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full lg:w-9/12 mx-auto px-4 pt-8">
                <h1
                    className="text-3xl uppercase tracking-wide font-bold bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent aos-init aos-animate"
                    data-aos="fade-up"
                >
                    Invited Speakers
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                    {invitedSpeakers.map((member) => (
                        <div
                            key={member.id}
                            className="flex flex-col bg-white p-4 rounded-lg shadow-md "
                        >
                            <img
                                src={member.imgSrc}
                                alt={member.name}
                                className="mb-4 transform transition duration-500 hover:scale-105 rounded-xl"
                            />
                            <h5 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent font-bold text-lg">
                                {member.name}
                            </h5>
                            {/* <p className="text-[#505050] mb-0">{member.role}</p> */}
                            <p className="text-[#505050] mb-0 pt-1">
                                {member.details}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full lg:w-9/12 mx-auto px-4 pt-8">
                <h1
                    className="text-3xl uppercase tracking-wide font-bold bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent aos-init aos-animate"
                    data-aos="fade-up"
                >
                    Empowering Women Speaker
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                    {EmpoweringWomen.map((member) => (
                        <div
                            key={member.id}
                            className="flex flex-col bg-white p-4 rounded-lg shadow-md "
                        >
                            <img
                                src={member.imgSrc}
                                alt={member.name}
                                className="mb-4 transform transition duration-500 hover:scale-105 rounded-xl"
                            />
                            <h5 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent font-bold text-lg">
                                {member.name}
                            </h5>
                            {/* <p className="text-[#505050] mb-0">{member.role}</p> */}
                            <p className="text-[#505050] mb-0 pt-1">
                                {member.details}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full lg:w-9/12 mx-auto px-4 pt-8 pb-8">
                <h1
                    className="text-3xl uppercase tracking-wide font-bold bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent aos-init aos-animate"
                    data-aos="fade-up"
                >
                    Early Career Speaker
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                    {earlyCareerSpeakers.map((member) => (
                        <div
                            key={member.id}
                            className="flex flex-col bg-white p-4 rounded-lg shadow-md "
                        >
                            <img
                                src={member.imgSrc}
                                alt={member.name}
                                className="mb-4 transform transition duration-500 hover:scale-105 rounded-xl"
                            />
                            <h5 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent font-bold text-lg">
                                {member.name}
                            </h5>
                            {/* <p className="text-[#505050] mb-0">{member.role}</p> */}
                            <p className="text-[#505050] mb-0 pt-1">
                                {member.details}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PlenarySpeaker;
