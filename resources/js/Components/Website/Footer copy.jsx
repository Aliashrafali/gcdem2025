import { Link, useForm, usePage } from "@inertiajs/react";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import "./Footer.scss";

export default function Footer() {
    const socialIcons = [
        {
            url: "https://www.linkedin.com/company/edulogy-consutant/?originalSubdomain=in",
            img: "/images/linkedin.svg",
        },
        {
            url: "https://www.youtube.com/@edulogyconsultant9782/videos",
            img: "/images/youtube.svg",
        },
        { url: "https://wa.me/+919972514002", img: "/images/whatsapp.svg" },
        {
            url: "https://www.instagram.com/edulogyconsultant/?hl=en",
            img: "/images/instagram.svg",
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
            <div className="bg_blue px-3 hidden md:block">
                <div className="m-bot hidden md:block">
                    <img src="/images/lady.png" alt="" />
                </div>

                <div className="inner-text">
                    <div>
                        <h3>Subscribe to our news</h3>
                        <p className="mt-4">
                            Get the latest study abroad tips and updates.
                            Subscribe now!
                        </p>
                        {!isSubscribed ? (
                            <form onSubmit={submit}>
                                <div className="flex gap-4 mt-8">
                                    <input
                                        className="w-3/4 text-black rounded-md"
                                        type="text"
                                        id="username"
                                        name="username"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                        placeholder="Enter Your Email"
                                    />
                                    <Button
                                        type="submit"
                                        className="py-3 h-auto cursor-pointer"
                                        disabled={processing}
                                    >
                                        {processing && <Loader2 className="animate-spin" />}
                                        Subscribe
                                    </Button>
                                </div>
                                <div className="text-xs italic mt-2 text-white/80">
                                    {errors.email}
                                </div>
                            </form>
                        ) : (
                            <div className="mt-8 text-green-500 text-xl font-bold">
                                <p className="mb-0 text-2xl ">
                                    Thank you for subscribing.{" "}
                                </p>
                                <p className="flex items-center gap-2">
                                    For immediate contact,{" "}
                                    <a
                                        href="https://wa.me/+919972514002"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-blue-600-500"
                                    >
                                        click here
                                        <img
                                            src="/images/f3.svg"
                                            alt="WhatsApp Icon"
                                            className="w-5 h-5"
                                        />
                                    </a>
                                </p>
                            </div>
                        )}

                        <div className="flex gap-10 mt-8 flex-wrap">
                            <div className="flex gap-3 items-center">
                                <img src="/images/sm_tick.svg" alt="" />
                                <p className="mb-0">
                                    Stay ahead of latest news
                                </p>
                            </div>

                            <div className="flex gap-3 items-center">
                                <img src="/images/sm_tick.svg" alt="" />
                                <p className="mb-0">No Spamming</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-emerald-950">
                <div className="w-9/12 mx-auto px-4 pt-28 ma-top">
                    <div className="flex flex-col-reverse justify-between flex-wrap md:flex-row md:flex-nowrap md:gap-40">
                        <div>
                            <div className="flex items-center">
                                <div className="text-green-600 w-8 h-8">
                                    {/* Simple placeholder logo */}
                                    <img
                                        className="h-8 w-[174px]"
                                        src="/images/logo.svg"
                                        alt="Logo Img"
                                    />
                                </div>
                                <span className="ml-2 text-xl font-bold text-green-600">CIMOTECH EDU</span>
                            </div>

                            <p className="text-white font-bold mt-2">Start Your Career from Here!</p>

                            <div className="flex gap-6">
                                <img src="/images/facebook.svg" className="w-7" alt="" />
                                <img src="/images/youtube.svg" className="w-10" alt="" />
                                <img src="/images/instagram.svg" className="w-7" alt="" />
                                <img src="/images/linkedin.svg" className="w-7" alt="" />
                            </div>
                        </div>

                        <div>
                            <h5 className="text-white">Payment and Information</h5>
                            <ul className="text-white list-none p-0 mt-3">
                                <li>
                                    <Link
                                        href="/"
                                        className="text-white hover:underline"
                                    >
                                        About Us
                                    </Link>
                                </li>
                                <li className="mt-4">
                                    <Link
                                        href="/"
                                        className="text-white hover:underline"
                                    >
                                        Payment
                                    </Link>
                                </li>
                                <li className="mt-4">
                                    <Link
                                        href="/"
                                        className="text-white hover:underline"
                                    >
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="right_side ">
                            <img src="/images/F-logo.svg" alt="" />
                            <div className="flex justify-end gap-9 mt-8">
                                {socialIcons.map((icon, index) => (
                                    <a
                                        key={index}
                                        href={icon.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <img
                                            className="h-[28px]"
                                            src={icon.img}
                                            alt={`Social Icon ${index + 1}`}
                                        />
                                    </a>
                                ))}
                            </div>

                            {settings && (
                                <>
                                    <div className="mt-5 mb-0 text-white text-right">
                                        {/* <p>{settings.org_name}</p> */}
                                        <a href={"tel:" + settings.org_phone}
                                            className="hover:underline">
                                            {settings.org_phone}
                                        </a>
                                        {settings.footer_contacts &&
                                            settings.footer_contacts.split("\n").map((contact, index) => (
                                                <div key={index}>
                                                    <a className="mb-0" href={"tel:" + contact}>
                                                        {contact}
                                                    </a>
                                                </div>
                                            ))
                                        }
                                    </div>
                                    <div className="mt-18 text-white text-right">
                                        <a
                                            href={"mailto:" + settings.org_email}
                                            className="hover:underline"
                                        >
                                            {settings && settings.org_email}
                                        </a>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
