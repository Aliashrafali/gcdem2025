import React from "react";

const ContactForm2 = () => {
    return (
        <div className="min-h-screen flex justify-center">
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8">
                {/* Header */}
                <h1 className="text-3xl font-bold text-[#082240] mb-4">
                    Registration Form
                </h1>

                {/* Form */}
                <form className="space-y-6">
                    <div>
                        <label
                            className="block text-sm font-medium text-gray-700 mb-2"
                            htmlFor="name"
                        >
                            Title (Mr./Ms./Mrs./Dr./Prof.)
                        </label>
                        <input
                            type="text"
                            id="title"
                            placeholder="Your Answer Here"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                        />
                    </div>
                    {/* Name Field */}
                    <div>
                        <label
                            className="block text-sm font-medium text-gray-700 mb-2"
                            htmlFor="name"
                        >
                            Presenter Author Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            placeholder="Your Answer Here"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label
                            className="block text-sm font-medium text-gray-700 mb-2"
                            htmlFor="name"
                        >
                            University/Organization/Company Name
                        </label>
                        <input
                            type="text"
                            id="companyname"
                            placeholder="Your Answer Here"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                        />
                    </div>

                    {/* Email Field */}
                    <div>
                        <label
                            className="block text-sm font-medium text-gray-700 mb-2"
                            htmlFor="email"
                        >
                            Contact Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            placeholder="xyz@gmail.com"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                        />
                    </div>

                    <div>
                    <label
                            className="block text-sm font-medium text-gray-700 mb-2"
                            htmlFor="email"
                        >
                           Abstract for (Oral/Poster/Invited/Awards)
                        </label>
                <input
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    type="text"
                    placeholder="Your Answer Here"
                />
                </div>
                <div>
         
            <label
                            className="block text-sm font-medium text-gray-700 mb-2"
                            htmlFor="email"
                        >
                          Abstract Title
                        </label>
                <input
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    type="text"
                    placeholder="Abstract Title"
                />
                    </div>

             

                    {/* Message Field */}
                    {/* <div>
                        <label
                            className="block text-sm font-medium text-gray-700 mb-2"
                            htmlFor="message"
                        >
                            Your Message
                        </label>
                        <textarea
                            id="message"
                            placeholder="Enter Your Message"
                            rows={4}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                        />
                    </div> */}

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            className="w-full py-3 bg-[#741622] text-white font-semibold rounded-lg shadow-lg hover:bg-[#8a2633] transition duration-200"
                        >
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ContactForm2;
