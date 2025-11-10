import React, { useRef } from "react";
import { Head, useForm, router } from "@inertiajs/react";
import AppLayout from "../App/AppLayout";
// import AppLayout from "@/Layouts/AppLayout";
import RichTextEditor from "../../Components/RichTextEditor";

const Edit = ({ page }) => {
    const { data, setData, put, errors } = useForm({
        title: page.title,
        type: page.type,
        slug: page.slug,
        content: page.content,
        topImage: null,
        sideImage: null,
        topImageFilename: "",
        sideImageFilename: "",
    });

    const editorRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const editor_text = await editorRef.current.save();
        setData("content", JSON.stringify(editor_text));
        // put(route("page.update", [page.id]));
        router.post(route("page.update", [page.id]), {
            _method: "put",
            ...data,
            content: JSON.stringify(editor_text),
            topImage: data.topImage,
            sideImage: data.sideImage,
        });
        console.log(editor_text.blocks[0].data);
    };
    const setImage = (key, file) => {
        console.log(file);
        setData(key, file);
    };
    return (
        <>
            <Head title="Page" />
            <AppLayout>
                <div className="container mx-auto p-4">
                    <h1 className="text-2xl font-bold mb-4">Edit Page</h1>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block">Title</label>
                            <input
                                type="text"
                                value={data.title}
                                onChange={(e) =>
                                    setData("title", e.target.value)
                                }
                                className="w-full px-3 py-2 border"
                            />
                            {errors.title && (
                                <div className="text-red-500">
                                    {errors.title}
                                </div>
                            )}
                        </div>
                        <div>
                            <label className="block">Type</label>
                            <input
                                type="text"
                                value={data.type}
                                onChange={(e) =>
                                    setData("type", e.target.value)
                                }
                                className="w-full px-3 py-2 border"
                            />
                            {errors.type && (
                                <div className="text-red-500">
                                    {errors.type}
                                </div>
                            )}
                        </div>
                        <div>
                            <label className="block">Slug</label>
                            <input
                                type="text"
                                value={data.slug}
                                onChange={(e) =>
                                    setData("slug", e.target.value)
                                }
                                className="w-full px-3 py-2 border"
                            />
                            {errors.slug && (
                                <div className="text-red-500">
                                    {errors.slug}
                                </div>
                            )}
                        </div>
                        <div className="flex gap-3">
                            <div className="bg-white shadow rounded p-5 flex-1">
                                <label className="block">Content</label>

                                <RichTextEditor
                                    ref={editorRef}
                                    content={data.content}
                                />
                                {errors.content && (
                                    <div className="text-red-500">
                                        {errors.content}
                                    </div>
                                )}
                            </div>
                            <div className="w-1/4">
                                <div className="bg-white p-3 mb-3 shadow rounded">
                                    <label className="block">Top Image</label>
                                    <img
                                            src={page.top_image_url}
                                            style={{ width: "100px" }}
                                            alt={page.side_image_url}
                                        />
                                    <input
                                        type="file"
                                        onChange={(e) =>
                                            setImage(
                                                "topImage",
                                                e.target.files[0]
                                            )
                                        }
                                    />
                                </div>

                                <div className="bg-white p-3 mb-3 shadow rounded">
                                    <label className="block">Side Image</label>
                                    <img
                                            src={page.side_image_url}
                                            style={{ width: "100px" }}
                                            alt={page.side_image_url}
                                        />
                                    <input
                                        type="file"
                                        onChange={(e) =>
                                            setImage(
                                                "sideImage",
                                                e.target.files[0]
                                            )
                                        }
                                    />
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="btn-primary">
                            Update
                        </button>
                    </form>
                </div>
            </AppLayout>
        </>
    );
};

export default Edit;
