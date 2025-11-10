
import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";
import AboutUs from "@/Components/Website/AboutUs";

export default function AboutPage() {
    return (
        <>
            <Head title="Themes" />
            <Menu>
                <HeaderImage

                    title="Themes"
                    image="/images/passbook.png"
                    links={[]}
>
                </HeaderImage>
                <AboutUs></AboutUs>
                <Footer></Footer>
            </Menu>
        </>
    );
}