import React from "react";
import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";
import Publication from "@/Components/Website/Publication";

const PublicationPage = () => {
    return (
        <>
            <Head title="Publication" />
            <Menu>
                <HeaderImage
                    title="Publication"
                    image="/image/bg_home.png"
                    links={[]}
                ></HeaderImage>

                <Publication></Publication>

                <Footer></Footer>
            </Menu>
        </>
    );
};

export default PublicationPage;
