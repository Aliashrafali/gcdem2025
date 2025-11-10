import { Head } from "@inertiajs/react";
import Menu from "@/Components/Website/Menu";
import Footer from "@/Components/Website/Footer";
import GetInTouch from "@/Components/Website/GetInTouch";
import NewsBlog from "@/Components/Website/NewsBlog";
import Scroller2 from "@/Components/Website/Scroller2";
import "./Visa.scss";


import HeaderImage from "../../Components/Website/HeaderImage";

const visaDetails = [
    {
        title: "Dependant Visa",
        description:
            "Students who want to continue their study for the long term all around the globe, therefore, are eligible for applying for the dependent visa that consists of a long term stay permit till their permanent residency expire.​",
        // bgColor: "bg-gray-100",
        icon: "/images/card-4.svg",
        HeadColor: "text-regal-blue",
    },
    {
        title: "Family Visa",
        description:
            "Individuals who want to stay with their family members for more than six months in a foreign country then they will need a family visa all around the globe. It can be extended based on certain circumstances of that particular country.​",
        // bgColor: "bg-blue-600",
        icon: "/images/card-3.svg",
        // Color: "text-white",
        HeadColor: "text-regal-blue",
    },
    {
        title: "Visitor Visa",
        description:
            "In a foreign country individuals can visit as a standard visitor for tourism, business and study for up to three to six months. Although people might be able to apply for long term stay in that country by providing the proper evidence that defines appropriate reasons for staying.​",
        // bgColor: "bg-gray-100",
        icon: "/images/card-5.svg",
        HeadColor: "text-regal-blue",
    },
    {
        title: "Business Visa",
        description:
            "This visa format allows individuals to go foreign country for succession business operations. For generating this visa individuals should access employers addressing the letter. Although the individuals are self-employed they need a copy of registration proof regarding the organization, if individuals own an enterprise there is a need for a copy associated with a certificate of incorporation of the company.​",
        // bgColor: "bg-blue-600",
        icon: "/images/card-2.svg",
        // Color: "text-white",
        HeadColor: "text-regal-blue",

    },
    {
        title: "Work Permit",
        description:
            "All countries require a work permit visa for immigrants and foreign workers which allows the individual to work in that country. Usually, a work permit needs to be applied before entering a country but in some cases, it can also be applied at the border. Students can also get help from the Student work exchange programs where they will legally help the students to obtain the visa.​",
        // bgColor: "bg-blue-600",
        icon: "/images/card-1.svg",
        // Color: "text-white",
        HeadColor: "text-regal-blue",

    },
    {
        title: "Skilled Migration Visa",
        description:
            "Countries with the help of skilled migration visa attracts skilled and talented people to work and live permanently in the country. The assessing department performs a proper skill assessment before issuing this visa.​",
        // bgColor: "bg-gray-100",
        icon: "/images/card-7.svg",
        HeadColor: "text-regal-blue",
    },
    {
        title: "Permanent Residence",
        description:
            "Permanent residents often called green card holders are authorized to live and work in that foreign country permanently. Individuals can apply for permanent residency based on their employment therefore employers need to provide labour certification to the individuals. Once the labour department approves the certification individuals can eligible for applying the immigrant petition to be filled with USCIS. Permanent residence can occur due to marrying a citizen of that particular country and sponsoring by a close relative who is a permanent citizen of that specific country.​",
        // bgColor: "bg-gray-100",
        icon: "/images/card-6.svg",
        HeadColor: "text-regal-blue",
    },
];

export default function Visa() {
    return (
        <>
            <Head title="Visa Imigration" />
            <Menu>
                <HeaderImage title="Visa/Immigration" image="/images/passbook.png"
                    links={[
                        { router: "/visa", name: "Visa/Immigration" },
                    ]}></HeaderImage>
                <div className="container mx-auto px-4 ">
                    <p className="py-5 mb-0">
                        At <b>Edulogy Consultant,</b> we provide comprehensive
                        visa and immigration services to meet all your needs.
                        Whether you require a Dependent Visa, Family and Visitor
                        Visa, Business Visa, Permanent Residence and Work
                        Permit, or Skilled Migration Visa, we have you covered.
                        Our expert team is dedicated to ensuring a smooth and
                        efficient process, guiding you every step of the way.
                        Trust
                        <b> Edulogy Consultant</b> to turn your immigration and
                        visa dreams into reality. Your journey begins here.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mt-5">
                        {/* Left Section */}

                        <div className="">
                            <h4 className="text-regal-blue mb-0">Types of Visa</h4>
                        </div>
                        {/* <div className="bg-regal-boxgray rounded-b-lg p-4">
                                <ul className="list-disc pl-5">
                                    <li>Dependant Visa</li>
                                    <li>Family Visa</li>
                                    <li>Visitor Visa</li>
                                    <li>Business Visa</li>
                                    <li>Permanent Residence</li>
                                    <li>Skilled Migration Visa</li>
                                </ul>
                            </div> */}


                        {/* Right Section */}
                        {/* <div>
                            <img src="/images/passbook.png" alt="Passbook" className="rounded-lg shadow-md" />
                        </div> */}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mt-5 mb-5">
                        {visaDetails.map((visa, index) => (
                            <div
                                key={index}
                                className={`${visa.HeadColor} rounded-lg border border-brd-gray shadow-lg p-4 ${index === visaDetails.length - 1 ? 'col-span-1 lg:col-span-3' : ''}`}
                            >
                                {/* Icon Section */}
                                <div className="flex items-center mb-4">
                                    <img
                                        src={visa.icon}
                                        alt={`${visa.title} Icon`}
                                        className="w-10 h-10 mr-3"
                                    />
                                    <h4 className={`font-semibold ${visa.HeadColor}`}>{visa.title}</h4>
                                </div>
                                <p className={`${visa.HeadColor}`}>{visa.description}</p>
                            </div>
                        ))}
                    </div>

                </div>






                <Scroller2></Scroller2>
                <GetInTouch></GetInTouch>
                {/* <div className="container max-auto px-4"> */}
                <NewsBlog></NewsBlog>
                <Footer />
            </Menu>
        </>
    );
}
