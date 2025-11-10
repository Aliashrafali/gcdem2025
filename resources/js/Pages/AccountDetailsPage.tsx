import Footer from "@/Components/Website/Footer";
import GetInTouch from "@/Components/Website/GetInTouch";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";
import { Link } from "@inertiajs/react";

export default function AccountDetailsPage() {
    return (
        <>
            <Head title="Abstract Submission" />
            <Menu>
                <HeaderImage
                    title="Abstract Submission"
                    image="/images/passbook.png"
                    links={[]}
                ></HeaderImage>
                <div className="bg-[] w-full h-full">
                    <div className="w-full lg:w-9/12 mx-auto px-4 py-12">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-[#E2E7ED] border-[2px] border-[#E2E7ED] p-5 rounded-lg col-span-2">
                                <div className="gap-4">
                                    <div className="button_1">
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
                                    <div className="button_2">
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
                            {/* <div className="rounded-lg ">
                                <GetInTouch></GetInTouch>
                            </div> */}
                        </div>
                    </div>
                </div>

                <Footer></Footer>
            </Menu>
        </>
    );
}
