import React from "react";

const Speaker = () => {
    const Speakers = [
        // {
        //     id: 1,
        //     imgSrc: "/image/per_17.png",
        //     role: "",
        //     name: "Prof. Suhash Ranjan Dey",
        //     details: "Department of Materials Science And Metallurgical Engineering, Indian Institute of Technology Hyderabad, India",
        // },
        {
            id: 2,
            imgSrc: "/image/Is_3.png",
            role: "",
            name: "Prof. Bhola Nath Pal",
            details: "School of Materials Science and Technology Indian Institute of Technology (BHU), India",
        },
        {
            id: 3,
            imgSrc: "/image/Is_1.png",
            role: "Deputy Director VK7",
            name: "Prof. ABU BAKAR BIN SULONG",
            details: "Centre for Research and Instrumentation Management (CRIM) Universiti Kebangsaan Malaysia",
        },
        // {
        //     id: 4,
        //     imgSrc: "/image/Is_2.png",
        //     role: "",
        //     name: "Prof. Dipankar Bandyopadhyay",
        //     details: "Department of Chemical Engineering Indian Institute of Technology, Guwahati, Assam, India",
        // },
        // {
        //     id: 5,
        //     imgSrc: "/image/in_4_new.png",
        //     role: "",
        //     name: "Prof. Priyankar Paira",
        //     details: "Department of Chemistry, School of Advanced Sciences (SAS), Vellore Institute of Technology (VIT), Vellore, India",
        // },
        // {
        //     id: 6,
        //     imgSrc: "/image/per_21.png",
        //     role: "Assistant Professor",
        //     name: "Dr. Debasis De",
        //     details: "Energy Institute, Bengaluru, Centre of Rajiv Gandhi Institute of Petroleum Technology, Jais, U.P.",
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
            details: "Department of Physics, Institute of Chemical Technology, Mumbai, India",
        },
             {
            id: 10,
            imgSrc: "/image/ec_5.png",
            role: "Professor ",
            name: "Dr. Umesh Mishra",
            details: "Department of Civil Engineering, NIT Agartala Tripura, India",
        },
              {
            id: 11,
            imgSrc: "/image/ys_6.png",
            role: "Director & Professor ",
            name: "Dr. Srithar Rajoo",
            details: "Institute for Sustainable Transport (IST) Universiti Teknologi Malaysia MALAYSIA",
        },
             {
            id: 12,
            imgSrc: "/image/ins_1.png",
            role: "",
            name: "Dr. Satyasankar Jana",
            details: "Principal Scientist I, Resource Circularity Institute of Sustainability for Chemicals, Energy and Environment (ISCE2), A*STAR Singapore",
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
            details: "Chemical Engineering Indian Institute of Technology Guwahati, India",
        },
         {
            id: 15,
            imgSrc: "/image/per_29.png",
            role: "Professor",
            name: "Dr. Pankaj Tiwari",
            details: "Chemical Engineering Indian Institute of Technology Guwahati, India",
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
            details: "Department of Chemistry, Shivaji University, Kolhapur, India.",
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
                        </div>
                    ))}
                </div>
            </div>
                 {/* <div className="flex items-center justify-center h-[400px] bg-gray-200">
  <h1 className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent text-6xl font-bold animate-zoom">
    COMING SOON
  </h1>
</div> */}
        </div>
    );
};

export default Speaker;
