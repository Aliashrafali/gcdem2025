import { Head } from "@inertiajs/react";
import React from "react";
import Footer from "../../Components/Website/Footer";
import FreeConsultation from "../../Components/Website/FreeConsultation";
import GetInTouch from "../../Components/Website/GetInTouch";
import HeaderImage from "../../Components/Website/HeaderImage";
import Menu from "../../Components/Website/Menu";
import NewsBlog from "../../Components/Website/NewsBlog";


const View = ({ page }) => {
    // console.log(page)
    return (
        <>
            <Head title={page.title} />
            <Menu>
                <div className="section">
                    {page.top_image_url && (
                       
                    
                    <HeaderImage
                        title={page.title}
                        image={page.top_image_url}
                        links={[
                            { router: "/study-abroad", name: "Study Abroad" },
                            { router: `/page/${page.slug}`, name: page.title },
                        ]}
                    ></HeaderImage>
                )}
                    <FreeConsultation></FreeConsultation>
                    <div className="container mx-auto relative z-2 md:px-4 ">
                        <div className="">
                            <div className="flex gap-8  bg-white p-5 shadow-y-lg rounded">
                                {/* <div className="flex-1" data-aos="fade-up">
                                    {page.content.blocks.map((block, index) => (
                                        <div key={index}>
                                            {block.type === "header" &&
                                                React.createElement(
                                                    `h${block.data.level}`,
                                                    {
                                                        dangerouslySetInnerHTML:
                                                            {
                                                                __html: block
                                                                    .data.text,
                                                            },
                                                    }
                                                )}
                                            {block.type === "paragraph" && (
                                                <p
                                                    dangerouslySetInnerHTML={{
                                                        __html: block.data.text,
                                                    }}
                                                ></p>
                                            )}
                                            {block.type === "list" &&
                                                block.data.style ===
                                                    "unordered" && (
                                                    <ul>
                                                        {block.data.items.map(
                                                            (item, index) => (
                                                                <li
                                                                    key={index}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: item.content,
                                                                    }}
                                                                ></li>
                                                            )
                                                        )}
                                                    </ul>
                                                )}
                                            {block.type === "list" &&
                                                block.data.style ===
                                                    "ordered" && (
                                                    <ol>
                                                        {block.data.items.map(
                                                            (item, index) => (
                                                                <li
                                                                    key={index}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: item.content,
                                                                    }}
                                                                ></li>
                                                            )
                                                        )}
                                                    </ol>
                                                )}
                                            {block.type === "image" && (
                                                <img
                                                    src={block.data.file.url}
                                                    alt=""
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div> */}
                                <div className="flex-1" data-aos="fade-up">
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: page.content,
                                        }}
                                    ></div>
                                </div>
                                {page.side_image_url && (
                                    <div data-aos="fade-up" className="hidden lg:block">
                                        <img src={page.side_image_url} alt="" />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <GetInTouch></GetInTouch>
                <NewsBlog></NewsBlog>
                <Footer></Footer>
            </Menu>
        </>
    );
};

export default View;
