import React from 'react'
import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";
import Microbial from "@/Components/Website/Microbial";





const MicrobialPage = () => {
    return (
        <>
            <Head title="Microbial Decarbonization" />
            <Menu>
                <HeaderImage
                    title="Microbial Decarbonization"
                    image="/image/bg_home.png"
                    links={[]}
                ></HeaderImage>

                <Microbial></Microbial>
                

                <Footer></Footer>
            </Menu>
        </>
    );
}

export default MicrobialPage;