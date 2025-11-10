import React from "react";

const PlenarySpeakerTwo = () => {
      const Speakers = [
        {
            id: 1,
            imgSrc: "/image/per_24.png",
            role: "",
            name: "Prof. Manish Chhowalla",
            details: "Department of Materials Science and Metallurgy, University of Cambridge, UK",
            education:
                "",
        },
        {
            id: 2,
            imgSrc: "/image/per_10.png",
            role: "",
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
    return (
        <div className="bg-[#f3f4f6]">
            <div className="w-full lg:w-9/12 mx-auto px-4 py-12">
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
                            <p className="text-[#505050] mb-0">{member.role}</p>
                            <p className="text-[#505050] mb-0 pt-1">
                                {member.details}
                            </p>
                            {/* <p className="text-[#505050] mb-0 pt-1">
                                {member.education}
                            </p> */}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PlenarySpeakerTwo;
