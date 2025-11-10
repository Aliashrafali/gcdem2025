import Aos from 'aos';

export class Initialize {
    constructor() {
            Aos.init({ once: true, duration: 1500 });
        document.querySelectorAll(".section").forEach((section) => {
            const elements = section.querySelectorAll("[data-aos]");
            elements.forEach((element, index) => {
                element.setAttribute("data-aos-delay", (index * 200).toString());
            });
        });
        return "Initialized";
    }
}