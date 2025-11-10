import ContactForm from "./ContactForm";
import "./GetInTouch.scss";

const GetIn = () => {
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
        // <div className="bg-cover bg-center h-fit w-full py-12" style={{ backgroundImage: "url('/images/contactUs.png')" }}>
        // <div>
        //     <div className="w-9/12 mx-auto px-4 py-3 md:py-40">
        //         <div className=" p-8 rounded-2xl md:w-5/12 mx-2">
        //             <h1 className="text-3xl font-bold mb-12">Get In Touch</h1>
        //             <p>Our experienced and knowledgeable team is dedicated to providing exceptional customer service.</p>
        //             <ContactForm></ContactForm>
        //         </div>
        //     </div>
        // </div>
        <div className="bg-cover bg-top h-fit w-full py-12" style={{ backgroundImage: "url('/images/Contact-us.png')" }}>
            <div className="w-full mx-auto px-4 py-4 md:py-12 md:w-9/12">
                <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8 border border-emerald-300" data-aos="fade-up">
                    {/* Header */}
                    <h1 className="text-3xl font-bold mb-4">Get in Touch</h1>
                    <p className="text-gray-600 mb-4">
                        Our experienced and knowledgeable team is dedicated to providing exceptional customer service.
                    </p>

                    {/* Form */}
                    <form className="space-y-6">
                        {/* Name Field */}
                        <div>
                            <label className="block text-sm font-semibold mb-2" htmlFor="name">
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                placeholder="Enter Your Name Here"
                                className="w-full px-4 py-2 border border-emerald-300 rounded-lg bg-emerald-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                            />
                        </div>

                        {/* Email Field */}
                        <div>
                            <label className="block text-sm font-semibold mb-2" htmlFor="email">
                                Your Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                placeholder="xyz@gmail.com"
                                className="w-full px-4 py-2 border border-emerald-300 rounded-lg bg-emerald-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                            />
                        </div>

                        {/* Message Field */}
                        <div>
                            <label className="block text-sm font-semibold mb-2" htmlFor="message">
                                Your Message
                            </label>
                            <textarea
                                id="message"
                                placeholder="Enter Your Message"
                                rows={4}
                                className="w-full px-4 py-2 border border-emerald-300 rounded-lg bg-emerald-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                            />
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-center">
                            <button
                                type="submit"
                                className="w-full py-2 px-10 bg-emerald-600 text-white font-semibold rounded-lg shadow-lg hover:bg-emerald-700 transition duration-200"
                            >
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default GetIn;