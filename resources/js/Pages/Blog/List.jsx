import { Head, Link } from "@inertiajs/react";
import React from "react";
import Menu from "../../Components/Website/Menu";
import Footer from "../../Components/Website/Footer";
import FreeConsultation from "../../Components/Website/FreeConsultation";
import NewsBlog from "../../Components/Website/NewsBlog";
import GetInTouch from "../../Components/Website/GetInTouch";
import HeaderImage from "../../Components/Website/HeaderImage";

const List = ({ blogs }) => {
    // console.log(blogs);
    return (
        <>
            <Head title="Blog" />
            <Menu>
                <div className="section">
                    <HeaderImage title="Blog" image="/images/topImage.png"
                     links={[
                        { router: "/blog", name: "Blog" },
                    ]}></HeaderImage>
                    <FreeConsultation></FreeConsultation>
                    <div className="container">
                    <div className=" mx-auto relative z-2  md:px-4 grid lg:grid-cols-3 xl:grid-cols-3 gap-12 my-10 py-10">
                        {blogs &&
                            blogs.data.map((blog, index) => (
                                <Link key={index} data-aos="fade-up"
                                href={route("blog.view", [blog.slug])} className="group border rounded bg-slate-100 p-4 hover:no-underline">
                                    <div className="" >
                                        {blog.thumbnail_url && (
                                            <div className="h-[300px] rounded overflow-hidden mb-2">
                                                <img
                                                    className="h-full w-full object-cover"
                                                    src={blog.thumbnail_url}
                                                    alt=""
                                                />
                                            </div>
                                        )}
                                        <div className="">
                                            <h5 className="group-hover:underline">{blog.title}</h5>
                                            <div
                                                className="line-clamp-3"
                                                dangerouslySetInnerHTML={{
                                                    __html: blog.content,
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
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

export default List;
