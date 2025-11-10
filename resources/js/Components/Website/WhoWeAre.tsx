import React from 'react';

const WhoWeAre = () => {
  const committeeMembers = [
    "Prof. Shweta Agarwala, Aarhus University, Denmark",
    "Dr. Yee Sin Ang, Assistant Professor, Singapore University of Technology and Design, Singapore",
    "Prof. Samit K. Ray, Department of Physics, Indian Institute of Technology Kharagpur, India",
    "Dr. Satya Prakash Pati, Kyushu University, Japan",
    "Dr. Dongzhi Chi, Agency for Science, Technology and Research (A*STAR), Singapore",
    "Prof. Amit Kumar Chakraborty, National Institute of Technology Durgapur, India",
    "Prof. Jose Rajan, Universiti Malaysia Pahang, Malaysia",
    "Prof. Satheesh Krishnamurthy, University of Surrey, UK",
    "Prof. Yogendra Kumar Mishra, University of Southern Denmark, Denmark",
    "Dr. Sivashankar Krishnamoorthy, LIST, Luxembourg",
    "Prof. Sajal Biring, Ming Chi University of Technology, Taiwan",
    "Dr. V Sateeshkrishna Dhuli, Norwegian University of Science and Technology, Trondheim, Norway.",
    "Dr Noor al-Huda Ahmed AL Saqri, Sultan Qaboos University, Sultanate of Oman",
    "Dr. Sudip Kumar Batabyal, Amrita Center for Industrial Research and Innovation (ACIRI), India",
    "Dr. Subhranu Samanta, Institute of Microelectronics (IME), A*STAR, Singapore",
    "Dr. Parasuraman Padmanabhan, Nanyang Technological University, Singapore",
    "Dr Pradyut Kumar Sanki, SRM University AP, India",
    "Dr Anurag Sharma, Newcastle University, Singapore",
    "Dr. Basudev Pradhan, Dept. of Energy Engineering, Central University of Jharkhand, India",
    "Dr. Sabyasachi Chakrabortty, SRM University AP, India",
    "Dr. Chandreswar Mahata, Dongguk University, Republic of Korea",
    `Dr. Alin Dragomir, "Gheorghe Asachi” Technical University of Iasi, Romania`,
    "Dr. Mrinal Kanti Hota, University of Illinois at Urbana-Champaign, USA",
    "Dr. Amit Banerjee, Bidhan Chandra College, India",
  ];

  return (
    <div className="bg-[#E2E7ED] bg-center h-fit w-full py-8" >
      {/* Title */}
      <div className="w-full lg:w-9/12 mx-auto px-4" data-aos="fade-up">
        <div className="">
          <div className="w-full  p-4">
            <h1
              className="text-3xl font-bold uppercase tracking-wide bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent mb-3"
            >
              Technical Committee Members
            </h1>

            <ul>
              {committeeMembers.map((member, index) => (
                <li key={index}>{member}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhoWeAre;
