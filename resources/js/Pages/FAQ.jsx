import { Head } from "@inertiajs/react";
import Menu from "@/Components/Website/Menu";
import Footer from "@/Components/Website/Footer";
import GetInTouch from "@/Components/Website/GetInTouch";
import NewsBlog from "@/Components/Website/NewsBlog";
import Scroller2 from "@/Components/Website/Scroller2";
import HeaderImage from "@/Components/Website/HeaderImage";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
    // Accordion Data (Bind content dynamically)
    const faqData = [
        {
            question: "What are the best countries for studying abroad?",
            answer: "Popular countries for studying abroad include the USA, UK, Canada, Australia, Germany, and New Zealand. Each country offers unique academic opportunities and post-study work options."
        },
        {
            question: "Do I need to take language proficiency tests?",
            answer: "Yes, most universities require English proficiency tests like IELTS, TOEFL, or PTE. Some non-English-speaking countries may require tests in their native language."
        },
        {
            question: "What is the cost of studying MBBS abroad?",
            answer: "The cost varies by country but generally ranges between ₹15-40 lakhs for the entire course, making it more affordable than private medical colleges in India."
        },
        {
            question: "What documents are required for a student visa?",
            answer: "Common documents include an admission letter from the university, proof of funds, passport, language proficiency test scores, and medical insurance."
        },
        {
            question: "What are the best countries for immigration?",
            answer: "Canada, Australia, New Zealand, Germany, and the UK are popular immigration destinations due to their favorable work opportunities and quality of life."
        }


    ];

    // State to track which item is expanded
    const [expandedIndex, setExpandedIndex] = useState(null);

    // Function to toggle accordion
    const toggleAccordion = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    return (
        <>
            <Head title="FAQ" />
            <Menu>
                <HeaderImage
                    title="FAQ"
                    image="/images/passbook.png"
                    links={[{ router: "/faq", name: "FAQ" }]}
                ></HeaderImage>
                <div className="container mx-auto px-4 py-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 sm:gap-6 mt-2">
                        <div className="flex flex-col py-10">
                            <h4 className="text-regal-blue ">Frequently Asked Questions</h4>
                            <p className="w-3/4 mb-0">An FAQ is a compilation of commonly asked questions and their corresponding answers to provide quick information on a specific topic.</p>
                        </div>
                        <div className="space-y-4 my-4 sm:my-10">
                            {faqData.map((item, index) => (
                                <div
                                    key={index}
                                    className="border border-gray-300 rounded-lg overflow-hidden"
                                >
                                    <button
                                        onClick={() => toggleAccordion(index)}
                                        className={`w-full text-left px-6 pt-4 pb-2 bg-[#f5fcff] text-regal-blue font-bold flex justify-between items-center ${expandedIndex === index ? "bg-[#f5fcff]" : "bg-[#f5fcff]"
                                            }`}
                                    >
                                        <span className="text-xl">{item.question}</span>
                                        <ChevronDown
                                            className={`w-5 h-5 transform transition-transform duration-300 ${expandedIndex === index ? "rotate-180" : "rotate-0"
                                                }`}
                                        />
                                    </button>
                                    {expandedIndex === index && (
                                        <div className="px-6 py-2 bg-[#f5fcff] text-gray-700">
                                            {item.answer}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
                <GetInTouch />
                <NewsBlog />
                <Footer />
            </Menu>
        </>
    );
}
