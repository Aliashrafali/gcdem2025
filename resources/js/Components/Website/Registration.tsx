import React from "react";
import ContactForm2 from "./ContactForm2";
import { Link } from "@inertiajs/react";

const qrData = [
    {
        title: "GCDEM 2025 Registration (PHYSICAL)",
        categories: [
            {
                label: "Student Registration <br />(Physical): SGD 350",
                link: "https://buy.stripe.com/aFafZiehC6VEar9gBgbwk0J",
            },
            {
                label: "Invited Speaker Registration <br />(Physical): SGD 400",
                link: "https://buy.stripe.com/aFafZigpKfsa0Qz4Sybwk0K",
            },
            {
                label: "Professional Registration <br />(Physical): SGD 500",
                link: "https://buy.stripe.com/4gM5kEa1meo66aTet8bwk0L",
            },
        ],
    },
    {
        title: "GCDEM 2025 Registration (ONLINE)",
        categories: [
            {
                label: "Professional Registration <br />(Online): SGD 250",
                link: "https://buy.stripe.com/dRm5kE1uQeo6bvdet8bwk0M",
            },
            {
                label: "Student Registration <br />(Online): SGD 200",
                link: "https://buy.stripe.com/bJeaEYehCbbUar970Gbwk0N",
            },
        ],
    },
];

const Registration = () => {
    return (
        <div className="bg-gray-100">
            <div className="w-full lg:w-9/12 mx-auto px-4 py-12 ">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div className="reg">
                        <div className="p-4 border-2 bg-white border-[#082240] rounded-xl">
                            <h3 className="text-3xl text-center mb-3 text-[#082240]">
                                Registration Fees
                            </h3>
                            <p className="text-2xl mb-0 font-extrabold">
                                Presentation
                            </p>
                            <p className="mb-0">
                                <b>Invited Speaker:</b> SGD 400{" "}
                            </p>
                            <p className="mb-0">
                                <b>Professional (PHYSICAL):</b> SGD 500{" "}
                            </p>
                            <p>
                                <b>Student (PHYSICAL):</b> SGD 350
                            </p>

                            <p className="text-2xl mb-0 font-extrabold">
                                ONLINE Presentation
                            </p>
                            <p className="mb-0">
                                <b>Professional (ONLINE):</b> SGD 250
                            </p>
                            <p>
                                <b>Students (ONLINE):</b> SGD 200
                            </p>
                            <div>
                                <div className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] w-[120px] p-2 px-5 text-white rounded-full hover:bg-[#8a2633]">
                                    <a
                                        target="_blank"
                                        href="https://forms.gle/ZatTFqrJLSAZqquQ9"
                                    >
                                        Registration
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border-2 bg-white border-[#082240] rounded-xl mt-5">
                            <p>
                                A professional (physical) registration includes
                                access to all physical and online oral/poster
                                presentations of the ICLED, daily lunch, morning
                                and afternoon coffee breaks, a printed
                                conference certificate, and one complimentary
                                delegate bag with a conference booklet,
                                stationery, and delegate badge.
                            </p>
                            <p>
                                A student (physical) registration includes
                                access to all physical and online oral/poster
                                presentations of the ICLED, daily lunch, morning
                                and afternoon coffee breaks and refreshments, a
                                printed conference certificate, and one
                                complimentary delegate bag with conference
                                booklet, stationery, and delegate badge. Online
                                registration includes online access to all
                                oral/poster ICLED presentations, and a softcopy
                                conference certificate.
                            </p>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-center">
                            <div className="w-full border-2 border-[#082240] shadow-lg p-10 bg-white rounded-xl">
                                <div className="flex flex-col items-center">
                                    <h1 className="text-2xl font-bold text-center">
                                        Account
                                    </h1>
                                </div>
                                <div className="mt-8">
                                    <div className="flex justify-between items-center flex-wrap">
                                        <label className="text-lg font-bold text-[#082240]">
                                            Account Holder Name:
                                        </label>
                                        <span className="text-lg text-gray-600">
                                            CIMOTECH EDU PTE. LTD
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center flex-wrap mt-4">
                                        <label className="text-lg font-bold text-[#082240]">
                                            Account Number:
                                        </label>
                                        <span className="text-lg text-gray-600">
                                            601162506001SGD
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center flex-wrap mt-4">
                                        <label className="text-lg font-bold text-[#082240]">
                                            Swift Code:
                                        </label>
                                        <span className="text-lg text-gray-600">
                                            OCBCSGSG
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center flex-wrap mt-4">
                                        <label className="text-lg font-bold text-[#082240]">
                                            Bank Name :
                                        </label>
                                        <span className="text-lg text-gray-600">
                                            OCBC Bank
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center flex-wrap mt-4">
                                        <label className="text-lg font-bold text-[#082240]">
                                            Branch Code:
                                        </label>
                                        <span className="text-lg text-gray-600">
                                            601
                                        </span>
                                    </div>

                                    <div className="mt-4">
                                        <label className="text-lg font-bold text-[#082240]">
                                            Bank Address:
                                        </label>
                                        <p className="text-lg text-gray-600">
                                            65 Chulia Street, OCBC Centre,
                                            Singapore 049513.
                                        </p>
                                    </div>

                                    <p className="text-sm italic text-gray-600 mt-8 mb-0">
                                        <span className="text-[#082240]">
                                            Note:
                                        </span>{" "}
                                        FOR PAYNOW (Singapore) UEN NO:
                                        202012128G
                                    </p>
                                </div>
                            </div>
                        </div>
                        {/* <ContactForm2></ContactForm2> */}
                    </div>
                </div>
                <div className="mt-5">
                    <div className="p-6 space-y-8">
                        {qrData.map((section, index) => (
                            <div key={index}>
                                <h2 className="text-[#365BFE] font-bold text-3xl mb-4 text-center">
                                    {section.title}
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {section.categories.map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="border p-4 rounded-xl shadow-lg flex flex-col items-center text-center"
                                        >
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: `<p class="font-extrabold underline">${item.label}</p>`,
                                                }}
                                            />
                                            <a
                                                href={item.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-600 underline break-all mb-2"
                                            >
                                                {item.link}
                                            </a>
                                            <div className="bg-[#365BFE] px-4 py-3 rounded-2xl">
                                                <div className="bg-white p-3 rounded-xl mb-3">
                                                    <img
                                                    src={`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
                                                        item.link
                                                    )}&size=150x150`}
                                                    alt="QR Code"
                                                />
                                                </div>
                                                <span className="text-white rounded px-2 py-1 text-lg">
                                                    Scan to pay
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Registration;
