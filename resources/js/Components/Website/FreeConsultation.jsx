import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Modal from "./Modal"; // Import the modal component
import "./FreeConsultation.scss";
// import Modal from "./Modal";
import ContactForm from "./ContactForm";

gsap.registerPlugin(ScrollTrigger);

export default function FreeConsultation() {
    const phoneRef = useRef(null);
    const atBottom = useRef(false);
    const modal = useRef(null);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const element = phoneRef.current;

        // const updatePosition = () => {
        //     const width = window.innerWidth / 2 - element.offsetWidth / 2;
        //     const height =
        //         window.innerHeight / 2 - element.offsetHeight / 2 - 130;
        //     gsap.to(element, {
        //         bottom: `${height}px`,
        //         right: `${width}px`,
        //         duration: 1.5,
        //         ease: "power1.out",
        //     });
        //     atBottom.current = false;
        // };

        // const handleResize = () => {
        //     console.log(atBottom.current);
        //     // if (!ScrollTrigger.isInViewport(element)) {
        //     if (!atBottom.current) {
        //         updatePosition();
        //     }
        // };

        // gsap.to(element, {
        //     scrollTrigger: {
        //         trigger: element,
        //         start: "top, 40%",
        //         end: "bottom",
        //         onEnter: () => {
        //             atBottom.current = true;
        //             gsap.to(element, {
        //                 bottom: "20px",
        //                 right: "20px",
        //                 duration: 1.5,
        //                 ease: "power1.out",
        //             });
        //         },
        //         onLeaveBack: updatePosition,
        //         // markers: true // Remove this line in production
        //     },
        // });
        gsap.fromTo(
            element,
            {
                x: "120%",
                opacity: 0,
            },
            {
                opacity: 1,
                x: "0px",
                delay: 2,
                duration: 1.5,
                ease: "power1.out",
            }
        );
        // window.addEventListener("resize", handleResize);
        // updatePosition();
        return () => {
            // window.removeEventListener("resize", handleResize);
        };
    }, []);

    const handleClose = () => {
        setIsOpen(false);
    };

    return (
        <div>
            <div
                ref={phoneRef}
                className="phone fixed border border-slate-100 cursor-pointer"
                // data-aos="fade-up"
                onClick={() => setIsOpen(true)}
            >
                <div>
                    <img src="/images/phone.svg" alt="" />
                </div>
                <div>
                    <h4 className="text-primary mb-0 font-bold">
                        Free Consultation
                    </h4>
                    <p className="grey_txt mb-0 mt-[-8px]">
                        Book appointment now
                    </p>
                </div>
            </div>
            <Modal
                title="Contact Us"
                ref={modal}
                isOpen={isOpen}
                size="xl"
                onClose={handleClose}
            >
                <div>
                    <ContactForm />
                </div>
            </Modal>
        </div>
    );
}
