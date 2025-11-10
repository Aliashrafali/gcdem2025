import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Head, router } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { Gallery } from "react-grid-gallery";
import AppLayout from "../App/AppLayout";
import Lightbox from "yet-another-react-lightbox";
import Video from "yet-another-react-lightbox/plugins/video";
import "yet-another-react-lightbox/styles.css";


export default function LeadIndex({ galleries }) {
    const [filteredData, setFilteredData] = useState(galleries);
    const [images, setImages] = useState(galleries);
    const [slides, setSlides] = useState([]);
    const handleSearch = (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filtered = galleries.filter((lead) =>
            lead.name.toLowerCase().includes(searchTerm)
        );
        setFilteredData(filtered);
    };


    useEffect(() => {
        setFilteredData(galleries);
        let images = [];
        filteredData.map((gallery) => {
            images.push({
                id: gallery.id,
                src: gallery.image.indexOf(".mp4") != -1 ? gallery.thumb_image : gallery.image,
                // width: gallery.width ? gallery.width : 200,
                // height: gallery.height? gallery.height : 100,
            });
        });
        console.log(galleries);
        let slides = [];
        filteredData.forEach((element) => {
            let slide = {};
            if (element.image.indexOf(".mp4") != -1) {
                slide.type = "video";
                slide.poster = element.thumb_image;
                slide.autoPlay = true;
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
    }, [filteredData]);

    const [index, setIndex] = useState(-1);
    const handleClick = (index, item) => setIndex(index);

    const handleSelect = (index) => {
        router.get(`/admin/gallery/${filteredData[index].id}/edit`);
    };
    return (
        <>
            <Head title="lead" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h">
                    <div className="flex justify-between gap-3">
                        <h1 className="text-2xl font-bold mb-4">Gallery</h1>
                        <div className="flex gap-3">
                            <Input
                                type="text"
                                placeholder="Search by name"
                                onChange={handleSearch}
                                className="bg-white mb-4 max-w-64"
                            />
                            <div className="">
                                <Button
                                    onClick={() =>
                                        router.get(route("gallery.create"))
                                    }
                                    className="whitespace-nowrap"
                                >
                                    New Asset
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="h-full">
                        <Gallery
                            images={images}
                            margin={10}
                            onClick={handleClick}
                            onSelect={handleSelect}
                        />
                        <Lightbox
                            slides={slides}
                            open={index >= 0}
                            index={index}
                            close={() => setIndex(-1)}
                            plugins={[Video]}
                        />
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
