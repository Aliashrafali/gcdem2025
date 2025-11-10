import React, { useRef } from "react";
import { Head, useForm, router } from "@inertiajs/react";
import AppLayout from "../App/AppLayout";
// import AppLayout from "@/Layouts/AppLayout";
import RichTextEditor from "../../Components/RichTextEditor";

const Form = ({ page }) => {
    const { data, setData, put, errors } = useForm({
        id: page.id || "",
        title: page.title || "",
        type: page.type || "",
        slug: page.slug || "",
        content: page.content || "",
        topImage: page.topImage || null,
        sideImage: page.sideImage || null,
        topImageFilename: "",
        sideImageFilename: "",
    });

    const editorRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const editor_text = await editorRef.current.save();
        setData("content", editor_text);
        // put(route("page.update", [page.id]));
        if (page.id) {
            router.post(route("page.update", [page.id]), {
                _method: "put",
                ...data,
                content: editor_text,
                topImage: data.topImage,
                sideImage: data.sideImage,
            });
        } else {
            router.post(route("page.store"), {
                _method: "post",
                ...data,
                content: editor_text,
                topImage: data.topImage,
                sideImage: data.sideImage,
            });
        }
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
                    <div className="card">
                        <h1 className="text-2xl font-bold mb-4">
                            {data.id ? "Edit Page" : "Create New Page"}
                        </h1>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block">Title</label>
                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData("title", e.target.value)
                                    }
                                    className="w-full rounded px-3 py-2 border"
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
                                    className="w-full rounded px-3 py-2 border"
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
                                    className="w-full rounded px-3 py-2 border"
                                />
                                {errors.slug && (
                                    <div className="text-red-500">
                                        {errors.slug}
                                    </div>
                                )}
                            </div>
                            <div className="flex gap-3">
                                <div className="w-full">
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
                                <div className="w-1/4 mt-6">
                                    <div className="bg-white p-3 mb-3 border rounded">
                                        <label className="block">
                                            Top Image
                                        </label>
                                        <img
                                            src={page.top_image_url}
                                            style={{ width: "100px" }}
                                            alt={page.side_image_url}
                                        />
                                        <input
                                            type="file"
                                            onChange={(e) =>
                                                setImage("topImage",e.target.files[0])
                                            }
                                        />
                                    </div>

                                    <div className="bg-white p-3 mb-3 border rounded">
                                        <label className="block">
                                            Side Image
                                        </label>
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
                                Save
                            </button>
                        </form>
                    </div>
                </div>
            </AppLayout>
        </>
    );
};

export default Form;
