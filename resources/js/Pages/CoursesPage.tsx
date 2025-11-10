import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";

export default function CoursesPage() {
    return (
        <>
            <Head title="Sponsorship" />
            <Menu>
                <HeaderImage
                    title="Sponsorship"
                    image="/images/passbook.png"
                    links={[]}
                ></HeaderImage>
            <div className="w-full lg:w-9/12 mx-auto px-4 py-12">
  <div className="w-full">
    <div className="flex flex-col lg:flex-row gap-5 p-4">
      {/* Left Side: Text Content */}
      <div className=" p-5 rounded-lg flex-1 ">
        <h3 className="font-semibold mb-4 text-3xl">
          SulfurScience Technology Co., Ltd, Taiwan
        </h3>
        <p className="text-base leading-relaxed">
          SulfurScience creates process equipment that enables technologies for advanced material Two-dimensional transition metal dichalcogenide materials (TMD). SulfurScience design, manufacture and market the highly differentiated and high-tech performance Chemical Vapor Deposition (CVD) to meet the requirements from cutting-edge and frontier nanotechnology.
        </p>
        {/* <a
          href="https://www.sulfurscience.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white underline mt-4 inline-block"
        >
          Visit Website
        </a> */}
      </div>

      {/* Right Side: Image */}
      <div className="flex justify-center items-center flex-1">
        <img
          className="rounded mt-2 max-w-full h-auto"
          src="/image/spon_1.svg"
          alt="SulfurScience Logo"
        />
      </div>
    </div>

    <div className="flex flex-col lg:flex-row gap-5 p-4">
      {/* Left Side: Text Content */}
      <div className=" p-5 rounded-lg flex-1 ">
        <h3 className="font-semibold mb-4 text-3xl">
        Park Systems Pte. Ltd.
        </h3>
        <p className="text-base leading-relaxed">
        Park Systems is a world-leading manufacturer of atomic force microscopy (AFM) and nano metrology systems, empowering nanoscale advances for global researchers in semiconductor, materials, life sciences, physics, chemistry, and data storage. Trusted by top semiconductor firms and research universities worldwide. Publicly traded on KOSDAQ. Headquarters in Suwon, Korea, with regional hubs in Santa Clara, Mannheim, Paris, Beijing, Tokyo, Singapore, India, and Mexico City.
        </p>
      </div>

      {/* Right Side: Image */}
      <div className="flex justify-center items-center flex-1">
        <img
          className="rounded mt-2 w-half h-[261px]"
          src="/image/park.jpg"
          alt="SulfurScience Logo"
        />
      </div>
    </div>

       <div className="flex flex-col lg:flex-row gap-5 p-4">
      {/* Left Side: Text Content */}
      <div className=" p-5 rounded-lg flex-1 ">
        <h3 className="font-semibold mb-4 text-3xl">
        S & L InnoTech
        </h3>
        <p className="text-base leading-relaxed">
        S & L Innovations and Technology is a leading South-Asia / India distributor of advanced scientific instrumentation in the fields of cryogenics, nanotechnology, semiconductor, materials science, thin-film technology, UHV design, surface science, experimental physics, life-science, and biotechnology.
        </p>
      </div>

      {/* Right Side: Image */}
      <div className="flex justify-center items-center flex-1">
        <img
          className="rounded mt-2 w-half "
          src="/image/s_3.png"
          alt="SulfurScience Logo"
        />
      </div>
    </div>

        <div className="flex flex-col lg:flex-row gap-5 p-4">
      {/* Left Side: Text Content */}
      <div className=" p-5 rounded-lg flex-1 ">
        <h3 className="font-semibold mb-4 text-3xl">
        Tsinghua University
        </h3>
        <p className="text-base leading-relaxed">
       Tsinghua University was established in 1911, originally under the name “Tsing Hua Imperial College”. The school was renamed "Tsing Hua College" in 1912. The university section was founded in 1925. The name “National Tsing Hua University” was adopted in 1928.
       The faculty greatly valued the interaction between Chinese and Western cultures, the sciences and humanities, the ancient and modern. Tsinghua scholars Wang Guowei, Liang Qichao, Chen Yinque and Zhao Yuanren, renowned as the "Four Tutors" in the Institute of Chinese Classics, advocated this belief and had a profound impact on Tsinghua's later development.
        </p>
      </div>

      {/* Right Side: Image */}
      <div className="flex justify-center items-center flex-1">
        <img
          className="rounded mt-2 w-half "
          src="/image/s_4.jpeg"
          alt="SulfurScience Logo"
        />
      </div>
    </div>
  </div>
</div>


                <Footer></Footer>
            </Menu>
        </>
    );
}
