import { Link, usePage } from "@inertiajs/react";
import {
    ChevronDown,
    ChevronRight,
    Mail,
    PhoneCall,
    X
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import ContactForm from "./ContactForm";
import "./HeaderMenu.scss";
import Modal from "./Modal";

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

const MenuItem = ({ item }) => {
    return (
        <li className={`group relative list-none m-0`}>
            <Link

                href={item.route}
                className={
                    "flex items-center whitespace-nowrap hover:no-underline hover:text-red-700 px-4 py-2 inline-block font-bold uppercase " +
                    (item.route === location.pathname
                        ? " text-red-700"
                        : "text-gray-800")
                }
            >
                {item.title}
                {item.children && <ChevronDown size={18} />}
            </Link>
            {item.children && <SubMenu items={item.children} />}
        </li>
    );
};

const SubMenu = ({ items }) => {
    // items.map((item) => {
    //     item.route = "/page/" + item.slug;
    // });
    return (
        <ul className="px-0 py-1 min-w-[280px] ms-4  hidden group-hover:block absolute left-0 bg-white shadow-lg border-t-2 border-red-700 transition-all duration-300 transform opacity-0 translate-y-5 group-hover:opacity-100 group-hover:translate-y-0">
            {items.map((item, index) => (
                <li
                    className={`group relative list-none m-0 border-l-2 border-white hover:border-red-700 `}
                    key={index}
                >
                    <Link
                        href={item.route}
                        className={
                            "whitespace-nowrap hover:no-underline hover:text-red-700 px-4 py-2 inline-block font-bold uppercase " +
                            (item.route === location.pathname
                                ? " text-red-700"
                                : "text-gray-800")
                        }
                    >
                        {item.title}
                    </Link>
                </li>
            ))}
        </ul>
    );
};

const HeaderMenu = ({ menu, auth }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isBlackDrawerOpen, setIsBlackDrawerOpen] = useState(false);
    const modal = useRef(null);
    const [isOpen, setIsOpen] = useState(false);

    const [filterMenu, setFilterMenu] = useState([]);
    const [settings, setSettings] = useState(usePage().props.auth.settings);
    
    useEffect(() => {
        setFilterMenu(menu);
        console.log(menu)
    }, [menu]);

    const toggleItem = (item) => {
        item.isExpanded = !item.isExpanded;
        setFilterMenu([...filterMenu]);
    };

    // useEffect(() => {
    //     axios.get("/api/settings").then((response) => {
    //         console.log(response.data);
    //         setSettings(response.data);
    //     });
    // }, []);

    const handleClose = () => {
        setIsOpen(false);
    };
    useEffect(() => {
        if (isMobileMenuOpen) {
            // Show the red drawer immediately
            setIsBlackDrawerOpen(false); // Ensure black drawer is closed initially
            // After 3 seconds, show the black drawer
            const timer = setTimeout(() => {
                setIsBlackDrawerOpen(true);
            }, 500); // 3 seconds delay
            return () => clearTimeout(timer); // Cleanup timer on component unmount
        } else {
            setIsBlackDrawerOpen(false); // Close the black drawer when menu is closed
        }
    }, [isMobileMenuOpen]);

    return (
        <header className="bg-white shadow sticky top-0 z-50">
            <div className="">
                <div className="flex">
                    {/* Logo Section */}
                    <div className="logo-box">
                        <a href="/">
                            <img
                                className="h-8 w-[174px]"
                                src="/images/edulogy.svg"
                                alt="Logo Img"
                            />
                        </a>
                    </div>
                    <div className="flex-1">
                        {/* Topbar Section */}
                        <div className="top-section ml-[33px] hidden md:flex justify-between text-sm bg-gray-800 text-white space-x-8 items-center">
                            <div className="flex gap-8 px-4 items-center">
                                {settings && settings.org_email && (
                                <a
                                    href={"mailto:"+settings.org_email}
                                    className="hover:underline flex items-center gap-2"
                                >
                                    <Mail size={16} />
                                    {/* getus@edulogyconsultant.com */}
                                    {settings.org_email}
                                </a>
                                )}
                            </div>
                            <div className="flex">
                                {socialIcons.map((icon, index) => (
                                    <a
                                        key={index}
                                        href={icon.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-white hover:bg-slate-100 border-l border-b border-slate-600/20 px-3 py-2 "
                                    >
                                        <img
                                            src={icon.img}
                                            className="h-[28px]"
                                            alt={`Social Icon ${index + 1}`}
                                        />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Mobile Menu Icon */}
                        <div className="md:hidden flex justify-end items-center pr-4">
                            <button
                                onClick={() =>
                                    setIsMobileMenuOpen(!isMobileMenuOpen)
                                }
                                className="text-gray-800 focus:outline-none text-2xl p-4 mt-2"
                            >
                                {isMobileMenuOpen ? "✖" : "☰"}
                            </button>
                        </div>

                        {/* Mobile Drawer */}

                        {/* First Mobile Drawer (Red Background, Full Width) */}
                        <div
                            className={`fixed top-0 right-0 h-full w-full bg-card-blue opacity-70 z-10 md:hidden ${
                                isMobileMenuOpen
                                    ? "translate-x-0"
                                    : "translate-x-full"
                            } transition-transform duration-500 ease-in-out`}
                        >
                            {/* This is the red background with half opacity */}
                        </div>

                        {/* Second Mobile Drawer (Black Background, 3/4 Width) */}
                        <div
                            className={`fixed top-0 right-0 h-full w-3/4 bg-[#1b1b23] text-white transform ${
                                isMobileMenuOpen && isBlackDrawerOpen
                                    ? "translate-x-0"
                                    : "translate-x-full"
                            } transition-transform duration-500 ease-in-out md:hidden z-20`}
                        >
                            {/* Close Button */}
                            <div className="flex justify-end p-4">
                                <button
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-white text-2xl focus:outline-none"
                                >
                                    <X />
                                </button>
                            </div>

                            {/* Menu List */}
                            <ul className="flex flex-col space-y-6 px-6 py-2">
                                {filterMenu.map((item, index) => (
                                    <li
                                        key={index}
                                        className="list-none border-b border-gray-600 pb-5"
                                    >
                                        {/* Parent Menu Item */}
                                        <a
                                            href={
                                                item.children ? "#" : item.route
                                            }
                                            onClick={(e) => {
                                                if (item.children) {
                                                    e.preventDefault(); // Prevent navigation for parent items
                                                    //   item.isExpanded = !item.isExpanded; // Toggle submenu visibility
                                                    toggleItem(item); // Update state
                                                    setIsMobileMenuOpen(true); // Keep the menu open
                                                } else {
                                                    setIsMobileMenuOpen(false); // Close menu if no children
                                                }
                                            }}
                                            className="flex justify-between items-center text-white hover:text-red-500"
                                        >
                                            {item.title}
                                            {item.children && <ChevronRight />}
                                        </a>

                                        {/* Submenu */}
                                        {item.children && item.isExpanded && (
                                            <ul className="pl-4 mt-2 space-y-2  p-2">
                                                {item.children.map(
                                                    (child, i) => (
                                                        <li key={i} className={`list-none p-2 m-0 ${i % 2 === 0 ? 'bg-slate-100' : 'bg-slate-200' }`}>
                                                            <a
                                                                href={
                                                                    child.route
                                                                }
                                                                className="text-black hover:text-red-500"
                                                                onClick={() =>
                                                                    setIsMobileMenuOpen(
                                                                        true
                                                                    )
                                                                }
                                                            >
                                                                {child.title}
                                                            </a>
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Navigation Section */}
                        <nav className="hidden md:flex justify-between ">
                            <ul className="flex px-4 py-2 text-sm">
                                {filterMenu.map((item, index) => (
                                    <MenuItem key={index} item={item} />
                                ))}
                            </ul>
                            <div className="flex">
                            {settings && settings.org_phone && (
                                <div className="header-number flex items-center mx-6 gap-5">
                                    <div className="rounded-full p-2  text-white phone-call">
                                        <PhoneCall size={18} />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-gray-600">
                                            Call Us Now
                                        </span>
                                        <a
                                            href={"tel:"+settings.org_phone}
                                            className="text-blue-600 font-bold hover:underline"
                                        >
                                            {settings.org_phone}
                                            {/* +91 99725 14002 */}
                                        </a>
                                    </div>
                                </div>
                            )}
                                {/* <div className="bg-[#e11c09] cursor-pointer text-white  flex items-center px-3" onClick={() => setIsOpen(true)}>
                                    <p className="uppercase font-bold px-3 py-2 mb-0">
                                        Free Consultation
                                        <br />
                                        <span className="block text-xs tracking-wide font-normal text-white/50">
                                            Book Appointment Now
                                        </span>
                                    </p>
                                    <ChevronsRight />
                                </div> */}
                            </div>
                        </nav>
                    </div>
                </div>
            </div>
            <Modal
                title="Contact Us"
                ref={modal}
                isOpen={isOpen}
                size="xl"
                onClose={handleClose}
            >
                <div>
                    <ContactForm />
                </div>
            </Modal>
        </header>
    );
};

export default HeaderMenu;