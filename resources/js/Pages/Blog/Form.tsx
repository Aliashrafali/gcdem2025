import React, { useEffect, useRef, useState } from "react";
import { Head, useForm, router } from "@inertiajs/react";
import AppLayout from "../App/AppLayout";
import RichTextEditor from "../../Components/RichTextEditor";
import MultiSelect from "../../Components/MultiSelect";
import { Button } from "../../Components/ui/button";
import { Input } from "../../Components/ui/input";

const Form = ({ blog }) => {
    const { data, setData, put, errors } = useForm({
        id: blog.id || "",
        title: blog.title || "",
        slug: blog.slug || "",
        content: blog.content || "",
        tags: blog.tag || "[]",
        thumbnail: blog.thumbnail || null,
        image: blog.image || null,
        thumbnail_file: blog.thumbnail_file || null,
        image_file: blog.image_file || null,
    });

    const editorRef = useRef(null);

    const [selectedTags, setSelectedTags] = useState([]);

    useEffect(() => {
        if (blog.tags) {
            setSelectedTags(blog.tags.map((tag) => tag.name));
        }
    }, [blog.tags]);

    const handleTagsChange = (tags) => {
        setSelectedTags(tags);
        // console.log("Selected Tags:", tags); // Trigger an action or API call
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const editor_text = await editorRef.current.save();
        setData("content", editor_text);

        if (blog.id) {
            router.post(route("blog.update", [blog.id]), {
                _method: "put",
                ...data,
                content: editor_text,
                thumbnail: data.thumbnail,
                image: data.image,
                tags: selectedTags,
            });
        } else {
            router.post(route("blog.store"), {
                _method: "post",
                ...data,
                content: editor_text,
                thumbnail: data.thumbnail,
                image: data.image,
                tags: selectedTags,
            });
        }
        console.log(editor_text.blocks[0].data);
    };

    const setImage = (key, file) => {
        console.log(file);
        setData(key, file);
    };

    const setSlug = (title) => {
        if (!data.slug) setData("slug", title.toLowerCase().replace(/ /g, "-"));
    };

    return (
        <>
            <Head title="blog" />
            <AppLayout>
                <div className="container mx-auto p-4">
                    <div className="card">
                        <h1 className="text-2xl font-bold mb-4">
                            {data.id ? "Edit blog" : "Create New blog"}
                        </h1>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block">Title</label>
                                <Input
                                    type="text"
                                    value={data.title}
                                    onChange={(e) => {
                                        setData("title", e.target.value);
                                        setSlug(e.target.value);
                                    }}
                                    className="w-full rounded px-3 py-2 border"
                                />
                                {errors.title && (
                                    <div className="text-red-500">
                                        {errors.title}
                                    </div>
                                )}
                            </div>
                            <div>
                                <label className="block">Slug</label>
                                <Input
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
                                <div className="flex-1">
                                    <label className="block mb-3">
                                        Content
                                    </label>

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
                                <div className="w-1/4 mt-9">
                                    <div className="bg-white p-3 mb-3 border rounded overflow-visible">
                                        <label className="block">Tags</label>
                                        <MultiSelect
                                            apiEndpoint="/api/tags" // Replace with your API endpoint
                                            onTagsChange={handleTagsChange}
                                            defaultTags={blog.tags || []}
                                        />
                                    </div>

                                    <div className="bg-white p-3 mb-3 border rounded">
                                        <label className="block">
                                            Thumbnail Image
                                        </label>
                                        <img
                                            src={blog.thumbnail_url}
                                            style={{ width: "100px" }}
                                            alt={blog.thumbnail}
                                        />
                                        <Input
                                            type="file"
                                            onChange={(e) =>
                                                setImage(
                                                    "thumbnail",
                                                    e.target.files[0]
                                                )
                                            }
                                        />
                                    </div>

                                    <div className="bg-white p-3 mb-3 border rounded">
                                        <label className="block">
                                            Feature Image
                                        </label>
                                        <img
                                            src={blog.image_url}
                                            style={{ width: "100px" }}
                                            alt={blog.image}
                                        />
                                        <Input
                                            type="file"
                                            onChange={(e) =>
                                                setImage(
                                                    "image",
                                                    e.target.files[0]
                                                )
                                            }
                                        />
                                    </div>
                                </div>
                            </div>

                            <Button type="submit">Save</Button>
                        </form>
                    </div>
                </div>
            </AppLayout>
        </>
    );
};

export default Form;
