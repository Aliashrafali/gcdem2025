import FormBuilder from "@/Components/FormBuilder";
import { Button } from "@/Components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Head, useForm, router } from "@inertiajs/react";
import AppLayout from "../App/AppLayout";
import axios from "axios";
import { useEffect } from "react";

export default function TestimonyCreate({ testimony }) {
    if (!testimony) {
        testimony = {
            id: "",
            name: "",
            content: "",
            image: "",
            tagline: "",
            url: "",
            star: "",
            active: true,
        };
    }
    const {
        data,
        setData,
        get,
        post,
        put,
        delete: destroy,
        processing,
        errors,
    } = useForm({
        id: testimony.id,
        name: testimony.name,
        content: testimony.content || "",
        image: testimony.image || null,
        // thumbnail_file: testimony.image_file || null,
        tagline: testimony.tagline || "",
        url: testimony.url || "",
        star: testimony.star || "",
        active: testimony.active == 1 ? true : false,
    });
    // console.log("data.active = ", data.active);
    let fields = [
        { name: "name", label: "Name", value: data.name },
        { name: "tagline", label: "Tagline", value: data.tagline },
        { name: "url", label: "URL", value: data.url },
        {
            name: "content",
            label: "content",
            type: "textarea",
            value: data.content,
            colspan: 2,
        },
        { name: "image", type: "image", label: "image", value: data.image },

        { name: "star", label: "Star", value: data.star },
        { name: "active", label: "Active", value: data.active, type: "switch" },
    ];
    function submit(e) {
        e.preventDefault();
        console.log("testimony.id = ", testimony.id);
        if (testimony.id == null || testimony.id == "") {
            post(
                // route("testimony.store"),
                "/admin/testimony",
                {
                    ...data,
                },
                {
                    // preserveScroll: true,
                    forceFormData: true,
                    ...data,
                    onSuccess: () => {
                        // toast.success("testimony created successfully");
                    },
                }
            );
        } else {
            console.log(testimony);
            // put(
            //     // route("testimony.update", { id: testimony.id })
            //     "/admin/testimony/"+testimony.id,
            //     {
            //         ...data,
            //     },
            //     {
            //         // preserveScroll: true,
            //         forceFormData: true,
            //         onSuccess: () => {
            //             // toast.success("testimony updated successfully");
            //         },
            //     }
            // );
            const formData = new FormData();
            Object.keys(data).forEach((key) => {
                formData.append(key, data[key]);
            });

            // Assuming `data.image` contains the image file
            if (data.image) {
                formData.append("image", data.image);
            }
            axios
                .post("/admin/testimony/update/" + testimony.id, formData, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                })
                .then((response) => {
                    console.log(response);
                    if (response.status == 200) {
                        get(route("testimony.index"));
                    }
                });
        }
    }
    function handleDelete() {
        if (confirm("Are you sure you want to delete this testimony?")) {
            destroy(route("testimony.destroy", [testimony.id]), {
                preserveScroll: true,
                onSuccess: () => {
                    // toast.success("testimony deleted successfully");
                },
            });
        }
    }


    return (
        <>
            <Head title="testimony" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h ">
                    <div className="flex justify-between gap-3 col-span-3">
                        <h1 className="text-2xl font-bold mb-4">
                            {testimony.id
                                ? "Edit Testimony"
                                : "Create New Testimony"}
                        </h1>
                    </div>

                    <div className="h-full">
                        <form onSubmit={submit}>
                            <FormBuilder
                                fields={fields}
                                errors={errors}
                                setData={setData}
                            />

                            <div className="flex justify-between gap-3 mt-3">
                                <Button
                                    type="submit"
                                    className="btn-primary"
                                    disabled={processing}
                                >
                                    Save
                                </Button>

                                <Button
                                    variant="destructive"
                                    disabled={processing}
                                    onClick={handleDelete}
                                >
                                    Delete
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
