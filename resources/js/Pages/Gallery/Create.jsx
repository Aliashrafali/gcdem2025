import Switch from "@/Components/switch";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
} from "@/Components/ui/select";
import { Head, router, useForm } from "@inertiajs/react";
import AppLayout from "../App/AppLayout";

import ImageUploader from "@/Components/ImageUploader";

export default function GalleryCreate({ gallery, order }) {
    console.log(order);
    if (!gallery) {
        gallery = {
            id: 0,
            title: "",
            image: "",
            thumb_image: "",
            type: "image",
            width: 0,
            height: 0,
            order: order ? order : 0,
            active: true,
        };
    }
    const {
        data,
        setData,
        delete: destroy,
        processing,
        errors,
    } = useForm({
        id: gallery.id,
        title: gallery.title,
        image: gallery.image || "",
        type: gallery.type || "",
        width: gallery.width || "",
        height: gallery.height || "",
        order: gallery.order || order,
        active: gallery.active == 1 ? true : false,
    });
    // console.log("data.active = ", data.active);
    let types_options = [
        { value: "image", name: "Image" },
        { value: "video", name: "Video" },
    ];

    function submit(e) {
        e.preventDefault();
        console.log("gallery.id = ", gallery.id);
        if (gallery.id == null || gallery.id == "") {
            router.post(`/admin/gallery`, data, {
                forceFormData: true,
            });
        } else {
            router.post(`/admin/gallery/` + data.id + `/update`, data, {
                forceFormData: true,
            });
        }
    }
    function handleDelete() {
        if (confirm("Are you sure you want to delete this gallery?")) {
            destroy(route("gallery.destroy", [gallery.id]), {
                preserveScroll: true,
                onSuccess: () => {
                    // toast.success("gallery deleted successfully");
                },
            });
        }
    }

    function handleChange(name, value) {
        // const { name, value } = e.target;
        // setData(name, value);
        if (name == "image") {
            if (value.name?.indexOf(".mp4") != -1) {
                console.log("name = ", name, "value = ", value);
                setData("type", "video");
            } else {
                setData("type", "image");
            }
        }
    }
    return (
        <>
            <Head title="gallery" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h ">
                    <div className="flex justify-between gap-3 col-span-3">
                        <h1 className="text-2xl font-bold mb-4">
                            {gallery.id ? "Edit gallery" : "Create New gallery"}
                        </h1>
                    </div>

                    <div className="h-full">
                        <form onSubmit={submit} className="space-y-3">
                            <div className="flex gap-3">
                                <div className="flex-1">
                                    <Label className="capitalize">
                                        {data.type == "Video"
                                            ? "Video"
                                            : "Image"}
                                    </Label>
                                    <ImageUploader
                                        onlyImage={false}
                                        serverImage={data.image}
                                        onChange={(e) => {
                                            handleChange(
                                                "image",
                                                e.target.files[0]
                                            );
                                            setData("image", e.target.files[0]);
                                        }}
                                    ></ImageUploader>
                                    {errors["image"] && (
                                        <div className="error">
                                            {errors["image"]}
                                        </div>
                                    )}
                                </div>
                                {data.type == "Video" && (
                                    <div className="flex-1">
                                        <Label className="capitalize">
                                            Thumb Image
                                        </Label>
                                        <ImageUploader
                                            serverImage={data.thumb_image}
                                            onChange={(e) => {
                                                handleChange(
                                                    "thumb_image",
                                                    e.target.files[0]
                                                );
                                                setData(
                                                    "thumb_image",
                                                    e.target.files[0]
                                                );
                                            }}
                                        ></ImageUploader>
                                        {errors["thumb_image"] && (
                                            <div className="error">
                                                {errors["thumb_image"]}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* <div>
                                <Label className="capitalize">Title</Label>
                                <Input
                                    type="text"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData("title", e.target.value)
                                    }
                                />
                                {errors["title"] && (
                                    <div className="error">
                                        {errors["title"]}
                                    </div>
                                )}
                            </div> */}
                            
                            <div className="grid grid-cols-4 gap-3">
                                
                            <div>
                                <Label className="capitalize">order</Label>
                                <Input
                                    type="text"
                                    value={data.order}
                                    onChange={(e) =>
                                        setData("order", e.target.value)
                                    }
                                />
                                {errors["order"] && (
                                    <div className="error">
                                        {errors["order"]}
                                    </div>
                                )}
                            </div>
                                <div>
                                    <Label className="capitalize">Type</Label>
                                    <Select
                                        value={data.type}
                                        onValueChange={(value) =>
                                            setData("type", value)
                                        }
                                    >
                                        <SelectTrigger className="capitalize">
                                            {types_options.find(
                                                (option) =>
                                                    option.name === data.type
                                            )?.name || "Select"}
                                        </SelectTrigger>
                                        <SelectContent>
                                            {types_options.map((option) => (
                                                <SelectItem
                                                    key={option.name}
                                                    value={option.name}
                                                    className="capitalize"
                                                >
                                                    {option.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors["type"] && (
                                        <div className="error">
                                            {errors["type"]}
                                        </div>
                                    )}
                                </div>

                                {/* <div>
                                <Label className="capitalize">width</Label>
                                <Input
                                    type="text"
                                    value={data.width}
                                    onChange={(e) =>
                                        setData("width", e.target.value)
                                    }
                                />
                                {errors["width"] && (
                                    <div className="error">
                                        {errors["width"]}
                                    </div>
                                )}
                            </div>

                            <div>
                                <Label className="capitalize">height</Label>
                                <Input
                                    type="text"
                                    value={data.height}
                                    onChange={(e) =>
                                        setData("height", e.target.value)
                                    }
                                />
                                {errors["height"] && (
                                    <div className="error">
                                        {errors["height"]}
                                    </div>
                                )}
                            </div> */}

                            </div>

                            <div>
                                <Label>&nbsp;</Label>
                                <div className="flex items-center space-x-2">
                                    <Switch
                                        value={data.active}
                                        onChange={(e) => setData("active", e)}
                                    />
                                    <Label htmlFor="airplane-mode">
                                        Active
                                    </Label>
                                </div>
                            </div>

                        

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
                                    onClick={handleDelete}
                                    type="submit"
                                    disabled={processing}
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
