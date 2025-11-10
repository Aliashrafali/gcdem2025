import axios from "axios";
import { useEffect, useState } from "react";
import { Gallery } from "react-grid-gallery";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Video from "yet-another-react-lightbox/plugins/video";

export default function PhotoGallery() {
    const [images, setImages] = useState([]);
    const [slides, setSlides] = useState([]);
    useEffect(() => {
        axios.get("/api/gallery_view").then((response) => {
            // console.log(response.data);

            let images = [];
            response.data.map((gallery) => {
                images.push({
                    id: gallery.id,
                    src: gallery.image.indexOf(".mp4") != -1 ? gallery.thumb_image : gallery.image,
                    width: gallery.width,
                    height: gallery.height,
                });
                // setImages((prev) => [...prev, gallery.image]);
            });
            let slide_s = [];
            response.data.forEach((element) => {
                let slide = {};
                if (element.image.indexOf(".mp4") != -1) {
                    slide.type = "video";
                    slide.autoPlay = true;
                    slide.poster = element.thumb_image;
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
                slide_s.push(slide);
            });
            console.log(slide_s);
            setSlides(slide_s);
            setImages(images);
        });
    }, []);
    const [index, setIndex] = useState(-1);
    const handleClick = (index, item) => setIndex(index);
    return (
        <div className=" bg-slate-100">
            <div className="container ">
                <div className="mx-auto py-3 md:py-10">
                    <h2>Photot Gallery</h2>
                <Gallery
                    images={images}
                    margin={10}
                    tagStyle={{ border: "1px solid #ccc" }}
                    onClick={handleClick}
                    enableImageSelection={false}
                />
                <Lightbox
                    slides={slides}
                    open={index >= 0}
                    index={index}
                    close={() => setIndex(-1)}
                    plugins={[Video]}
                />
                <div className="mb-8"></div>
                </div>
            </div>
        </div>
    );
}
