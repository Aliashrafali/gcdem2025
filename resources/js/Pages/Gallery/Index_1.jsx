import FormBuilder from "@/Components/FormBuilder";
import ImageUploader from "@/Components/ImageUploader";
import { Button } from "@/Components/ui/Button";
import { Head, router, useForm } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { Gallery } from "react-grid-gallery";
import Lightbox from "yet-another-react-lightbox";
import Video from "yet-another-react-lightbox/plugins/video";
import "yet-another-react-lightbox/styles.css";
import AppLayout from "../App/AppLayout";

const Index = ({ galleries }) => {
    const {
        data,
        setData,
        post,
        delete: destroy,
        progress,
        errors,
    } = useForm({
        id: 0,
        title: "",
        image: "",
        type: "image",
        width: 0,
        height: 0,
        active: 1,
    });

    const handleDelete = () => {
        if (confirm("Are you sure you want to delete images from gallery?")) {
            let del_images = images
                .filter((image) => image.isSelected)
                .map((image) => image.id);

            router.post(`/admin/gallery/bulk-delete`, {
                images: del_images,
            });
        }
    };

    let fields = [
        { colspan: 3, name: "title", label: "title", value: data.title },
        {
            colspan: 3,
            name: "image",
            label: "image",
            value: data.image,
            type: "image",
        },
        {
            colspan: 3,
            name: "type",
            label: "type",
            value: data.type,
            type: "select",
            options: [
                { value: "image", name: "Image" },
                { value: "video", name: "Video" },
            ],
        },
        {
            colspan: 3,
            name: "width",
            label: "width",
            value: data.width,
            type: "number",
        },
        {
            colspan: 3,
            name: "height",
            label: "height",
            value: data.height,
            type: "number",
        },
        {
            colspan: 3,
            name: "active",
            label: "active",
            value: data.active,
            type: "switch",
        },
    ];

    const [filteredData, setFilteredData] = useState(galleries);
    const [images, setImages] = useState(galleries);

    const hasSelected = images.some((image) => image.isSelected);
    const [slides, setSlides] = useState([]);

    useEffect(() => {
        // setData("image", "");
        console.log(galleries);
        setFilteredData(galleries);
        let images = [];
        galleries.map((gallery) => {
            images.push({
                id: gallery.id,
                src: gallery.image,
            });
        });
        let slides = [];
        galleries.forEach((element) => {
            let slide = {};
            if (element.image.indexOf(".mp4") != -1) {
                slide.type = "video";
                slide.poster =
                    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg";
                slide.sources = [
                    {
                        src: element.image,
                        type: "video/mp4",
                    },
                ];
            } else {
                slide.src = element.image;
                slide.type = "image";
            }
            slides.push(slide);
        });
        setSlides(slides);
        setImages(images);
    }, [galleries]);

    const [index, setIndex] = useState(-1);

    const handleClick = (index, item) => setIndex(index);

    const handleSearch = (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filtered = galleries.filter((gallery) =>
            gallery.title.toLowerCase().includes(searchTerm)
        );
        setFilteredData(filtered);
    };
    const handleSave = () => {
        console.log(data);
        router.post(`/admin/gallery`, data, {
            forceFormData: true,
        });
    };
    const handlerImage = (file) => {
        // router.post(
        //     `/admin/gallery`,
        //     {
        //         image: file,
        //         title: file.name,
        //     },
        //     {
        //         forceFormData: true,
        //     }
        // );
    };

    const handleSelect = (index) => {
        const nextImages = images.map((image, i) =>
            i === index ? { ...image, isSelected: !image.isSelected } : image
        );
        if (nextImages[index].isSelected) {
            setData(galleries[index]);
        } else {
        }

        console.log(galleries[index]);
        setImages(nextImages);
    };

    const handleSelectAllClick = () => {
        const nextImages = images.map((image) => ({
            ...image,
            isSelected: !hasSelected,
        }));
        setImages(nextImages);
    };

    return (
        <>
            <Head title="gallery" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h">
                    <div className="flex justify-between gap-3">
                        <h1 className="text-2xl font-bold mb-4">Gallery</h1>
                        {/* <div className="flex gap-3">
                            <Input
                                type="text"
                                placeholder="Search by name"
                                onChange={handleSearch}
                                className="bg-white mb-4 max-w-64"
                            />
                        </div> */}
                    </div>

                    <div className="h-full ">
                        <div>
                            {/* <form> */}
                            <ImageUploader
                                value={data.image}
                                onChange={(e) =>
                                    handlerImage(e.target.files[0])
                                }
                            ></ImageUploader>
                            {/* </form> */}
                            <div className="flex gap-5">
                                <div className="mt-5">
                                    <div className="flex justify-between gap-3">
                                        {images.length > 0 && (
                                            <button
                                                onClick={handleSelectAllClick}
                                            >
                                                {hasSelected
                                                    ? "Clear selection"
                                                    : "Select all"}
                                            </button>
                                        )}
                                        {hasSelected && (
                                            <Button
                                                variant="destructive"
                                                onClick={handleDelete}
                                            >
                                                Delete
                                            </Button>
                                        )}
                                    </div>
                                    <Gallery
                                        images={images}
                                        margin={10}
                                        onClick={handleClick}
                                        onSelect={handleSelect}
                                        // enableImageSelection={false}
                                    />
                                    {/* <div className="flex flex-gap flex-wrap gap-10">
                                {filteredData.map((gallery, index) => (
                                    <div
                                        key={index}
                                        onClick={(e) => handleClick(index)}
                                        className="relative flex flex-col"
                                    >
                                        {gallery.image.indexOf(".mp4") != -1 ? (
                                            <video
                                                src={gallery.image}
                                                className="max-w-full max-h-48 mx-auto rounded-lg"
                                                controls
                                            ></video>
                                        ) : (
                                            <img
                                                src={gallery.image}
                                                alt={gallery.title}
                                                className="max-w-full max-h-48 mx-auto rounded-lg"
                                            />
                                        )}
                                        <input
                                            type="checkbox"
                                            checked={gallery.isSelected}
                                            onChange={() => handleSelect(index)}
                                            className="absolute top-2 right-2"
                                        />
                                    </div>
                                ))}
                            </div> */}

                                    <Lightbox
                                        slides={slides}
                                        open={index >= 0}
                                        index={index}
                                        close={() => setIndex(-1)}
                                        plugins={[Video]}
                                    />
                                </div>
                                {galleries.length > 0 && (
                                    <div className="card my-3 ">
                                        <div className="w-[300px]">
                                            <h5>Properties</h5>
                                            <FormBuilder
                                                fields={fields}
                                                errors={errors}
                                                setData={setData}
                                            />
                                            <Button
                                                onClick={handleSave}
                                                className="mt-2"
                                            >
                                                Save
                                            </Button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </AppLayout>
        </>
    );
};

export default Index;
