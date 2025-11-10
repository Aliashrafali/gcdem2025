import { useForm } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import { Input } from "@/Components/ui/input";
import { Textarea } from "@/Components/ui/textarea";
import { Checkbox } from "@/Components/ui/checkbox";
import { Loader2 } from "lucide-react";

const ContactForm = () => {
 
    return (
        <div className="bg-white">
        <div className="w-full lg:w-9/12 mx-auto px-4">
            <div className="text-center">
                <h3 className="uppercase tracking-wide text-6xl  leading-[3rem] sm:leading-[4rem] bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent">
                    <span className="text-6xl">October 16-19, 2025</span> <br />
                    <span className="text-3xl text-[#0f203f]">Hybrid Mode (Physical / Online)</span> <br />
                    <span className="text-3xl text-[#0f203f]">NTU Alumni @ One North-Singapore</span>
                </h3>

                {/* <h3 className="uppercase tracking-wide text-6xl  leading-[3rem] sm:leading-[4rem] bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent mt-2 mb-5">
                    <span className="text-4xl ">Abstract submission Deadline</span> <br />
                    <span className="text-3xl block leading-1">August 19, 2025</span>
                </h3> */}
                <div className="button_1 flex justify-center mt-4">
                                        <div className="bg-[#741622] w-[200px] p-2 px-5 text-white rounded-full hover:bg-[#8a2633] ">
                                            <a
                                                href="https://forms.gle/9PFUtZxw9gaW1ing7"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="block text-center"
                                            >
                                                Abstract Submission
                                            </a>
                                        </div>
                                    </div>
                                    <div className="button_2 mb-5">
                                        <div className="bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent p-2 px-5 rounded-full">
                                            <a
                                                href="/abstract-submission.doc"
                                                download="Abstract-Submission.doc"
                                                className="block"
                                            >
                                                Click here to download Abstract
                                                Submission
                                            </a>
                                        </div>
                                    </div>
            </div>
        </div>
    </div>
     
        
    );
};

export default ContactForm;
