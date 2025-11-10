import { Link } from "@inertiajs/react";
import React, { useState } from "react";

interface MenuItem {
    title: string;
    route: string;
    children?: MenuItem[];
}

interface NavHeaderProps {
    menu: MenuItem[];
}

const NavHeader: React.FC<NavHeaderProps> = ({ menu }) => {
    const [activeMenu, setActiveMenu] = useState<string>(""); // Track the active menu
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false); // Track mobile menu state

    const handleMenuClick = (item: MenuItem) => {
        setActiveMenu(item.route); // Update the active menu
        setIsMobileMenuOpen(false); // Close mobile menu on item click
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen); // Toggle mobile menu state
    };

    return (
        <nav className="bg-[#365BFE] shadow-md sticky top-0 z-40">
            <div className="py-2 w-full mx-auto px-4">
                <div className="flex justify-between items-center h-14">
                    {/* Logo Section */}
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <Link
                                href="/"
                                className="flex items-center hover:no-underline"
                            >
                                <img
                                    className="w-[215px]"
                                    src="/image/white_logo_new.svg"
                                    alt="Logo"
                                />
                                {/* Uncomment if you want text next to the logo */}
                                {/* <span className="ml-2 text-xl font-bold text-[#0364D6]">CIMOTECH EDU</span> */}
                            </Link>
                        </div>
                    </div>

                    {/* Desktop Menu Items */}
                    <div className="hidden md:flex items-center ">
                        {menu.map((item, index) => (
                            <div key={index} className="relative group">
                                <Link
                                    href={item.route}
                                    onClick={() => handleMenuClick(item)} // Set active menu on click
                                    className={`px-4 py-2 rounded-md font-medium cursor-pointer ${
                                        activeMenu === item.route
                                            ? "text-white bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] underline decoration-white" // Active menu styles
                                            : "text-white hover:underline hover:decoration-white" // Inactive menu styles
                                    }`}
                                >
                                    {item.title}
                                </Link>
                                {/* Dropdown for children */}
                                {item.children && (
                                    // <div className="absolute hidden group-hover:block bg-white shadow-lg mt-2 rounded-md">
                                    //   {item.children.map((child, childIndex) => (
                                    //     <Link
                                    //       key={childIndex}
                                    //       href={child.route}
                                    //       onClick={() => handleMenuClick(child)}
                                    //       className="block px-4 py-2 text-[#082240] hover:bg-[#f0f4f8] hover:text-[#082240]"
                                    //     >
                                    //       {child.title}
                                    //     </Link>
                                    //   ))}
                                    // </div>

                                    <div className="group-hover:block hidden absolute">
                                        <div className="flex flex-col bg-white shadow-lg mt-2 rounded-md w-[230px]">
                                            {item.children.map(
                                                (child, childIndex) => (
                                                    <Link
                                                        key={childIndex}
                                                        href={child.route}
                                                        onClick={() =>
                                                            handleMenuClick(
                                                                child
                                                            )
                                                        }
                                                        className="block px-4 py-2 text-[#365bfe] hover:bg-[#f0f4f8] hover:text-[#365bfe]"
                                                    >
                                                        {child.title}
                                                    </Link>
                                                )
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}

                        <div className="bg-gradient-to-b from-[#C3011A] to-[#47020B] text-white font-bold py-3 px-8 rounded-3xl cursor-pointer relative">
                            <Link className="" href="/registration">
                                Registration
                            </Link>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={toggleMobileMenu}
                            className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] focus:outline-none"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16m-7 6h7"
                                ></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Items */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white shadow-md">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {menu.map((item, index) => (
                            <div key={index}>
                                <Link
                                    href={item.route}
                                    onClick={() => handleMenuClick(item)} // Set active menu on click
                                    className={`block px-4 py-2 rounded-md font-medium cursor-pointer ${
                                        activeMenu === item.route
                                            ? "text-white bg-[#365bfe]" // Active menu styles
                                            : "text-[#365bfe] hover:text-white hover:bg-[#365bfe]" // Inactive menu styles
                                    }`}
                                    style={{ textDecoration: "none" }}
                                >
                                    {item.title}
                                </Link>
                                {/* Nested children menu for mobile */}
                                {item.children && (
                                    <div className="ml-4 space-y-1">
                                        {item.children.map(
                                            (child, childIndex) => (
                                                <Link
                                                    key={childIndex}
                                                    href={child.route}
                                                    onClick={() =>
                                                        handleMenuClick(child)
                                                    }
                                                    className="block px-4 py-2 text-[#365bfe] hover:bg-[#f0f4f8] hover:text-[##365bfe]"
                                                >
                                                    {child.title}
                                                </Link>
                                            )
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default NavHeader;
