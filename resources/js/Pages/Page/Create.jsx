import React, { useEffect, useRef } from "react";
import { Head, useForm } from "@inertiajs/react";
import AppLayout from "../App/AppLayout";
import RichTextEditor from "@/Components/RichTextEditor";

const Create = () => {
    const { data, setData, post, errors } = useForm({
        title: "",
        type: "",
        slug: "",
        content: "[]",
    });

    const editorRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const content = await editorRef.current.save();
        setData("content", JSON.stringify(content));
        post(route("page.store"), {
            data: {
                ...data, // Spread other data fields
                content: JSON.stringify(content), // Set content directly here
            },
        });
    };

    useEffect(() => {
        console.log(data);
    }, [data.content]);

    return (
        <>
            <Head title="Page" />
            <AppLayout>
                <div className="container mx-auto p-4">
                    <div className="bg-white p-5 rounded shadow">
                        <h1 className="text-2xl font-bold mb-4">
                            Create New Page
                        </h1>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="flex gap-3">
                                <div className="flex-1">
                                    <label className="block">Title</label>
                                    <input
                                        type="text"
                                        value={data.title}
                                        onChange={(e) =>
                                            setData("title", e.target.value)
                                        }
                                        className="w-full px-3 py-2 border rounded"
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
                                        className="w-full px-3 py-2 border rounded"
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
                                        className="w-full px-3 py-2 border rounded"
                                    />
                                    {errors.slug && (
                                        <div className="text-red-500">
                                            {errors.slug}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <div className="flex-1">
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
                                    <label className="block">Top Image</label>
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="bg-primary text-sm text-white px-3 py-2 rounded"
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </AppLayout>
        </>
    );
};

export default Create;
