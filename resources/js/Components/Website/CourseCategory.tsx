import React from "react";

const CourseCategory = () => {
    const organizingCommittee = [
        {
            id: 1,
            imgSrc: "/image/per_1.png",
            role: "Chair",
            name: "Prof. Seeram Ramakrishna",
            details: "National University Of Singapore (NUS), Singapore.",
        },
        {
            id: 2,
            imgSrc: "/image/per_10.png",
            role: "Co-Chair",
            name: "Prof. Ibrahim Dincer",
            details: "Ontario Tech University, Canada",
        },
        {
            id: 3,
            imgSrc: "/image/per_2.png",
            role: "Technical Chair",
            name: "Prof. Terence K.S. Wong",
            details: "Nanyang Technological University (NTU), Singapore",
        },
        {
            id: 4,
            imgSrc: "/image/per_3.png",
            role: "Convener",
            name: "Dr. Goutam Kumar Dalapati",
            details:
                "National University of Singapore and Sunkonnect Pte. Ltd. Singapore",
        },
        {
            id: 5,
            imgSrc: "/image/per_15.png",
            role: "Senior Lecturer",
            name: "Dr. Mrinal Kanti Musib",
            details:
                "Department of Biomedical Engineering National University of Singapore",
        },
        {
            id: 6,
            imgSrc: "/image/per_4.png",
            role: "",
            name: "Dr. Sourav Mitra",
            details: "National University of Singapore",
        },
        {
            id: 17,
            imgSrc: "/image/per_20.png",
            role: "",
            name: "Dr. Dipsikha Ganguly",
            details: "National University of Singapore",
        },
        {
            id: 7,
            imgSrc: "/image/per_16.png",
            role: "",
            name: "Prof. Bhaskar Biswas",
            details:
                "Department of Chemistry, University of North Bengal, India",
        },

        {
            id: 8,
            imgSrc: "/image/per_12.png",
            role: "",
            name: "Dr. Avijit Ghosh",
            details:
                "Department of Chemical Engineering Heritage Institute of Technology Director, IIChE Training Institute",
        },
        {
            id: 9,
            imgSrc: "/image/per_11.png",
            role: "",
            name: " Dr. VSSL Prasad Talluri",
            details: "National University of Singapore, Singapore",
        },
        // {
        //     id: 10,
        //     imgSrc: "/image/per_21.png",
        //     role: "",
        //     name: "Dr. Debasis De",
        //     details: "Energy Institute, Bengaluru, Centre of Rajiv Gandhi Institute of Petroleum Technology, Jais, U.P.",
        // },
        {
            id: 11,
            imgSrc: "/image/per_5.png",
            role: "",
            name: "Prof. Sajal Biring",
            details: "Ming-Chi University of Technology, Taiwan, R.O.C..",
        },
        {
            id: 12,
            imgSrc: "/image/per_6.png",
            role: "",
            name: "Prof. Sudip Kumar Batabyal",
            details:
                "Amrita Center for Industrial Research and Innovation (ACIRI), India",
        },
        {
            id: 13,
            imgSrc: "/image/per_7.png",
            role: "",
            name: "Dr. Alin Dragomir",
            details: "Gheorghe Asachi Technical University of Iasi, Romania",
        },
        {
            id: 14,
            imgSrc: "/image/per_8.png",
            role: "",
            name: "Ms. Brindha Ramasubramanian",
            details: "(SINGA PhD scholar | NUS) ",
        },
        {
            id: 15,
            imgSrc: "/image/per_13.png",
            role: "",
            name: "Mr. Nazeer Ahamed",
            details: "(Master of Science, Venture Creation | NUS)",
        },
        {
            id: 16,
            imgSrc: "/image/per_9.png",
            role: "",
            name: "Ms. Vundrala Sumedha Reddy",
            details: "(PhD scholar | NUS)",
        },
        {
            id: 17,
            imgSrc: "/image/per_14.png",
            role: "",
            name: "Ms. Akshara Babji Shyam Sundar",
            details: "(Master of Science, Environmental Engineering | NUS)",
        },
    ];

    return (
        <div className="bg-gray-100">
            <div className="w-full lg:w-9/12 mx-auto px-4 py-8">
                {/* Category Title */}
                <div>
                    <h1
                        className="text-3xl uppercase tracking-wide font-bold bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent mt-4"
                        data-aos="fade-up"
                    >
                        Organizing Committee
                    </h1>

                    {/* Flexbox Layout */}
                    <div
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6"
                        data-aos="fade-up"
                    >
                        {organizingCommittee.map((member) => (
                            <div
                                key={member.id}
                                className="flex flex-col bg-white p-4 rounded-lg shadow-md"
                            >
                                <img
                                    src={member.imgSrc}
                                    alt={member.name}
                                    className="mb-4 transform transition duration-500 hover:scale-105 rounded-xl"
                                />
                                <h4 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent font-bold text-2xl">
                                    {member.role}
                                </h4>
                                <h5 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent font-bold text-lg">
                                    {member.name}
                                </h5>
                                <p className="text-[#505050] mb-0 pt-1">
                                    {member.details}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseCategory;
