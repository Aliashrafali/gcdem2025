import { Head, Link } from "@inertiajs/react";
import "./OurService.scss";

export default function OurServicePage() {
    const organizingCommittee = [
        {
          id: 1,
          imgSrc: "/image/f_1.avif",
          role: "Australian National University Australia",
          name: "Professor Chennupati Jagadish",
          details: "Title of the talk: “Semiconductor Nanostructures for Optoelectronics Applications” ",
        },
        {
          id: 2,
          imgSrc: "/image/f_2.avif",
          role: "ntegrated Photonics Research Lab Electrical and Computer Engineering University of Texas, Austin",
          name: "Prof. Ray T. Chen",
          details: "Title of the talk: Integrated Photonics for Sensing, Interconnects and Computing",
        },
        {
          id: 3,
          imgSrc: "/image/f_3.avif",
          role: "Associate Provost, International Relations Ng Teng Fong Chair Professor Professor, Science, Mathematics and Technology Director of SUTD-ZJU IDEA, Design Z Programme Director, STEAM unity, Design Z Singapore University of Technology and Design Fellow of IEEE Fellow of UK Institute of Physics",
          name: "Professor Ricky Lay Kee ANG",
          details: `Title of the talk: "Charge injection for 2D materials electrical contact"`,
        },
        {
          id: 4,
          imgSrc: "/image/f_4.avif",
          role: "Fellow of IEEE, TWAS, INAE, INSA, IASc, NASI Vice-Chancellor, Birla Institute of Technology & Science (Pilani, Hyderabad, Goa, Dubai & Mumbai)",
          name: "Prof. V. Ramgopal Rao,",
          details: "BITS Pilani, Vidya Vihar, Pilani 333031, Rajasthan, India",
        },
        {
          id: 5,
          imgSrc: "/image/f_5.avif",
          role: "Head: Smart Materials SDU NANOSYD, The Mads Clausen Institute, University of Southern Denmark",
          name: "Prof. Dr. Yogendra Kumar Mishra, FRSC",
          details: "Ming-Chi University of Technology, Taiwan, R.O.C..",
        },
        {
          id: 6,
          imgSrc: "/image/f_6.avif",
          role: "School of Engineering RMIT University, Melbourne, Victoria 3001, Australia",
          name: "Professor Madhu Bhaskaran FTSE",
          details: `Title of the talk: "Miniaturized electronics for health - wearables, nearables, and diagnostics"`,
        },
        {
          id: 7,
          imgSrc: "/image/f_7.avif",
          role: "Senior Principal Scientist I",
          name: "Dr. Sudhiranjan Tripathy ",
          details: "Institute of Materials Research and Engineering (IMRE), Agency for Science, Technology and Research (A*STAR), Singapore",
        },
        {
          id: 8,
          imgSrc: "/image/f_8.avif",
          role: "School of Engineering RMIT University, Australia",
          name: "Professor Sumeet Walia",
          details: "(SINGA PhD scholar | NUS) ",
        },
        {
          id: 9,
          imgSrc: "/image/f_9.avif",
          role: "Department of Electronics and Communication Engineering Indian Institute of Technology -Roorkee India",
          name: "Professor Brajesh Kumar Kaushik",
          details: "",
        },
      
      ];
    
      return (
        <div className="bg-gray-100">
          <div className="w-full lg:w-9/12 mx-auto px-4 py-8">
            {/* Category Title */}
            <div>
              <h1 className="text-3xl uppercase tracking-wide font-bold text-[#082240] mt-4" data-aos="fade-up">
              Plenary/Keynote Speakers
              </h1>
    
              {/* Flexbox Layout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6" data-aos="fade-up">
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
                    <h4 className="text-[#082240] font-bold text-2xl">{member.name}</h4>
                    <p className="text-[#082240] font-bold mb-0">{member.role}</p>
                    <p className="text-[#505050] mb-0 pt-1">{member.details}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
}
