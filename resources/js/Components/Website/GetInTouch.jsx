import { useEffect, useRef, useState } from "react"; // Make sure to import useEffect here
import ContactForm from "./ContactForm";
import "./GetInTouch.scss";

export default function GetInTouch() {
    // const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    // const [selectedOption, setSelectedOption] = useState("");
    // const dropdownRef = useRef(null);
    // const inputRef = useRef(null);

    // // Toggle dropdown visibility on input focus and click
    // const toggleDropdown = () => {
    //     setIsDropdownOpen(!isDropdownOpen);
    // };

    // // Close dropdown if clicked outside
    // const handleClickOutside = (event) => {
    //     if (
    //         dropdownRef.current && !dropdownRef.current.contains(event.target) &&
    //         inputRef.current && !inputRef.current.contains(event.target)
    //     ) {
    //         setIsDropdownOpen(false);
    //     }
    // };

    // // Set up event listener for clicks outside of the input and dropdown
    // useEffect(() => {
    //     document.addEventListener("mousedown", handleClickOutside);
    //     return () => {
    //         document.removeEventListener("mousedown", handleClickOutside);
    //     };
    // }, []);



    return (
        <div className="">
            <div className="container mx-auto py-3">
                <div className="bg-white p-8 rounded-2xl  mx-2">
                    <h1 className="text-3xl font-bold mb-4">Submit Your Abstract Here</h1>
                    <ContactForm></ContactForm>
                </div>
            </div>
        </div>
    );
}
