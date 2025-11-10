


import ConferenceEvent from "@/Components/Website/ConferenceEvent";
import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";

export default function ConferencePage() {
    return (
        <>
            <Head title="Empowering Women " />
            <Menu>
                <HeaderImage

                    title="Empowering Women"
                    image="/images/passbook.png"
                    links={[]}
                >
                </HeaderImage>
                <ConferenceEvent></ConferenceEvent>
                <Footer></Footer>
            </Menu>
        </>
    );
}