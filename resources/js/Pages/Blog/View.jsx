import { Head, Link } from "@inertiajs/react";
import React from "react";
import Footer from "../../Components/Website/Footer";
import FreeConsultation from "../../Components/Website/FreeConsultation";
import GetInTouch from "../../Components/Website/GetInTouch";
import HeaderImage from "../../Components/Website/HeaderImage";
import Menu from "../../Components/Website/Menu";
import NewsBlog from "../../Components/Website/NewsBlog";

const View = ({ blog, related, tags }) => {
    console.log(blog);
    return (
        <>
            <Head>
                <title>{"Blog: " + blog.title}</title>
                {/* <meta name="description" content={blog.content} /> */}
                <meta name="keywords" content={tags} />
            </Head>
            <Menu>
                <div className="section">
                    <HeaderImage
                        title={blog.title}
                        image={blog.image_url}
                        links={[
                            { router: "/blog", name: "Blog" },
                            { router: `/blog/${blog.slug}`, name: blog.title },
                        ]}
                    ></HeaderImage>
                    <FreeConsultation></FreeConsultation>
                    <div className="container">
                        <div className=" mx-auto relative z-2 md:px-4 py-10 ">
                            <div className="flex gap-8">
                                <div className="flex-1" data-aos="fade-up">
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: blog.content,
                                        }}
                                    ></div>
                                </div>
                                <div className="w-1/3 px-4 space-y-6">
                                    <div className=" ">
                                        <h5>Related Blogs</h5>
                                        {related &&
                                            related.map((item, index) => {
                                                return (
                                                    <div
                                                        className="mb-5 bg-gray-100  rounded"
                                                        key={index}
                                                    >
                                                        <Link
                                                            href={`/blog/${item.slug}`}
                                                        >
                                                            <img
                                                                src={
                                                                    item.image_url
                                                                }
                                                                alt=""
                                                                className="w-full h-60 object-cover rounded"
                                                            />
                                                            <h5 className="text-xl text-center px-6 py-3">
                                                                {item.title}
                                                            </h5>
                                                        </Link>
                                                    </div>
                                                );
                                            })}
                                        {/* </div> */}
                                    </div>
                                    <div className="rounded w-full ">
                                        <h5>Tags</h5>
                                        <div className="flex flex-wrap">
                                        {tags.split(",").map((item, index) => {
                                            return (
                                                <div
                                                    key={index}
                                                    className="bg-gray-200 px-2 py-1 rounded m-1 capitalize text-sm text-muted-foreground"
                                                >
                                                    {item}
                                                </div>
                                            );
                                        })
                                        }
                                        </div>
                                    </div>
                                </div>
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
