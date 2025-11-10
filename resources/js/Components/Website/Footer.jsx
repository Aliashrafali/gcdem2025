import { Link, useForm, usePage } from "@inertiajs/react";
import axios from "axios";
import { useState } from "react";
import "./Footer.scss";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";

export default function Footer() {
    const socialIcons = [
        {
            url: "https://www.linkedin.com/company/cimotechedu/",
            img: "/images/linkedin.svg",
            width: "w-7",
        },
        {
            url: "",
            img: "/images/youtube.svg",
            width: "w-10",
        },
        {
            url: "https://api.whatsapp.com/send/?phone=6591573869&text&type=phone_number&app_absent=0",
            img: "/images/whatsapp.svg",
            width: "w-7",
        },
        {
            url: "https://www.instagram.com/cimo_tech_edu/",
            img: "/images/instagram.svg",
            width: "w-7",
        },
    ];

    const [processing, setProcessing] = useState(false);
    const [isSubscribed, setSubscribed] = useState(false);
    const [settings, setSettings] = useState(usePage().props.auth.settings);
    const { data, setData, post, errors, setError } = useForm({
        email: "",
    });

    const submit = (e) => {
        e.preventDefault();
        console.log("data = ", data);

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let newErrors = {};

        if (data.email === "" || !emailRegex.test(data.email)) {
            newErrors.email = "Enter valid email id";
            console.log(newErrors.email);
            setError(newErrors); // Assuming you have a setErrors function to update the state
            return;
        }
        setError({ email: "" });
        setProcessing(true);
        axios.post("/api/subscribe", data).then((response) => {
            // console.log("response = ", response);
            if (response.data.status === "error") {
                setError({ email: response.data.error });
            } else {
                setSubscribed(true);
            }
            setProcessing(false);
        });
    };

    return (
        <div>
            <div className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE]">
                {/* <div className="w-9/12 mx-auto px-4 pt-28 ma-top"> */}
                <div className="w-full lg:w-9/12 mx-auto px-4 pt-12 pb-4">
                    <div className="">
                        <div className="flex flex-col md:flex-row justify-between gap-4 lg:gap-8">
                            <div className="w-full md:w-4/12">
                                <div className="flex items-center">
                                    <div className="text-emerald-600">
                                        {/* Simple placeholder logo */}
                                        <img
                                            className=""
                                            src="/image/white_logo_new.svg"
                                            alt="Logo Img"
                                        />
                                    </div>
                                </div>

                                {/* <div className="mt-7">
                                        <p className="text-white font-bold">
                                            Start Your Career from Here!
                                        </p>
                                        <div className="flex gap-6">
                                            {socialIcons.map((icon, index) => (
                                                <a
                                                    key={index}
                                                    href={icon.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={icon.width}
                                                >
                                                    <img
                                                        className={icon.width}
                                                        src={icon.img}
                                                        alt={`Social icon ${
                                                            index + 1
                                                        }`}
                                                    />
                                                </a>
                                            ))}
                                        </div>
                                    </div> */}

                                <div className="mt-9 text-white">
                                    <p className="m-0 font-bold">Email:</p>
                                    <p className="m-0">
                                        <a
                                            href="mailto:secretary@cimoedu.com"
                                            className="text-white hover:text-yellow"
                                        >
                                            secretary@cimoedu.com
                                        </a>
                                    </p>
                                    <p className="m-0">
                                        <a
                                            href="mailto:goutam.dalapati@sunkonnect.co"
                                            className="text-white hover:text-yellow"
                                        >
                                            goutam.dalapati@sunkonnect.co
                                        </a>
                                    </p>
                                    <p className="m-0 mt-5 w-6/6 lg:w-6/6">
                                        © GCDEM 2025 | Global Conference for
                                        Decarbonization of Energy and Materials
                                        | Singapore.
                                    </p>
                                    {/* <p className="m-0">
                                            WhatsApp:&nbsp;
                                            <a
                                                href="https://wa.me/6591573869"
                                                className="text-white hover:text-yellow"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                +65 9157 3869
                                            </a>
                                        </p> */}
                                    {/* Suntec Tower 1, Singapore 038987
                                        Email: contact@cimotechedu.com
                                        WhatsApp: +65 9157 3869</p> */}
                                </div>
                            </div>

                            <div>
                                {/* <h5 className="text-white font-medium">
                                        Payment and Information
                                    </h5> */}
                                <ul className="text-white list-none p-0 mt-3">
                                    <li>
                                        <Link
                                            href="/"
                                            className="text-white hover:text-yellow"
                                        >
                                            Home
                                        </Link>
                                    </li>
                                    <li className="mt-4">
                                        <Link
                                            href="/topics"
                                            className="text-white hover:text-yellow"
                                        >
                                            Themes
                                        </Link>
                                    </li>
                                    <li className="mt-4">
                                        <Link
                                            href="/speaker"
                                            className="text-white hover:text-yellow"
                                        >
                                            Speakers
                                        </Link>
                                    </li>
                                    <li className="mt-4">
                                        <Link
                                            href="/publication"
                                            className="text-white hover:text-yellow"
                                        >
                                            Publication
                                        </Link>
                                    </li>
                                    <li className="mt-4">
                                        <Link
                                            href="/abstract-submission"
                                            className="text-white hover:text-yellow"
                                        >
                                            Abstract submission
                                        </Link>
                                    </li>
                                    <li className="mt-4">
                                        <Link
                                            href="/registration"
                                            className="text-white hover:text-yellow"
                                        >
                                            Registration
                                        </Link>
                                    </li>
                                    {/* <li className="mt-4">
                                            <Link
                                                href="/"
                                                className="text-white hover:text-yellow"
                                            >
                                                International Advisory Committee
                                            </Link>
                                        </li> */}
                                    <li className="mt-4">
                                        <Link
                                            href="/organizingCommittee"
                                            className="text-white hover:text-yellow"
                                        >
                                            Organizing Committee
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            <div className="right_side  gap-8 mt-0 lg:mt-0">
                                <div>
                                    <h5 className="text-white font-bold text-center sm:text-end">
                                        In Association With
                                    </h5>

                                    <div className="flex flex-col lg:flex-row gap-4 mt-3">
                                        <img
                                            className="cursor-pointer max-w-max"
                                            src="/image/foot_1.svg"
                                            alt="Logo Img"
                                            onClick={() =>
                                                window.open(
                                                    "https://sunkonnect.co/",
                                                    "_blank"
                                                )
                                            }
                                        />
                                        <img
                                            className="mt-3 cursor-pointer max-w-max"
                                            src="/image/foot_2.svg"
                                            alt="Logo Img"
                                            onClick={() =>
                                                window.open(
                                                    "https://cimoedu.com/",
                                                    "_blank"
                                                )
                                            }
                                        />
                                    </div>

                                    <img
                                        className="mt-3 cursor-pointer "
                                        src="/image/foot_3.svg"
                                        alt="Logo Img"
                                        onClick={() =>
                                            window.open(
                                                "https://www.hyd-gen.com/",
                                                "_blank"
                                            )
                                        }
                                    />
                                    {/* <ul className="text-white list-none p-0 mt-3">
                                            <li>
                                                <Link
                                                    href="/"
                                                    className="text-white hover:text-yellow"
                                                >
                                                    Classes
                                                </Link>
                                            </li>

                                            <li>
                                                <Link
                                                    href="/courses"
                                                    className="text-white hover:text-yellow"
                                                >
                                                    Courses
                                                </Link>
                                            </li>

                                            <li>
                                                <Link
                                                    href="/conferences"
                                                    className="hover:text-yellow"
                                                >
                                                    Conferences
                                                </Link>
                                            </li>
                                        </ul> */}
                                </div>

                                {/* <div>
                                    <h5 className="text-white font-bold text-center sm:text-end mt-5">
                                    Sponsors 
                                    </h5>

                                    <div className="flex flex-col lg:flex-row gap-4 mt-3">
                                        <img
                                            className="cursor-pointer max-w-max rounded-xl"
                                            src="/image/SulfurScience.png"
                                            alt="Logo Img"
                                            onClick={() =>
                                                window.open(
                                                    "http://sulfurscience.com/",
                                                    "_blank"
                                                )
                                            }
                                        />
                                           <img
                                            className="cursor-pointer max-w-max rounded-xl"
                                            src="/image/Parksystems.png"
                                            alt="Logo Img"
                                            onClick={() =>
                                                window.open(
                                                    "https://www.parksystems.com/en",
                                                    "_blank"
                                                )
                                            }
                                        />
                                    
                                    </div>

                                 
                                   
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
