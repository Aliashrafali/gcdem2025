import { Link } from "@inertiajs/react";
import { Boxes } from "./BoxesAnimaton";
export default function HeaderImage({ title, image, links = [] }) {
    return (
        <div className="">
            <div className=" relative w-full overflow-hidden flex flex-col items-center justify-center"
             style={{ backgroundImage: `url('/image/bg_home.png')` }}
            >
                <div className="absolute inset-0 w-full h-full] z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none"
             style={{ backgroundImage: `url('/image/bg_home.png')` }}
                />

                <Boxes skewY="4" skewX="4" />
                <div className="w-full lg:w-9/12 mx-auto px-4 md:px-4 py-6  text-[#1741FE]">
                    <div className="text-sm bg-gradient-to-r from-[#0E3AFE] to-[#1741FE] bg-clip-text text-transparent flex gap-3">
                        {/* <Link className="hover:underline relative z-20" href="/" data-aos="fade-up">
                            Home
                        </Link> */}

                        {links.map((link, index) => (
                            <div className="flex gap-3" key={index}>
                                <div>/</div>
                                <Link
                                    className="hover:underline relative z-20"
                                    href={link.router}
                                >
                                    {link.name}
                                </Link>
                            </div>
                        ))}
                    </div>
                    <h2 className="relative z-20 w-fit" data-aos="fade-up">{title}</h2>
                </div>
            </div>
        </div>
    );
}
