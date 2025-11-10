import React from 'react'
import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";
import Speaker from '@/Components/Website/Speaker';




const SpeakerPage = () => {
    return (
        <>
            <Head title="Speaker" />
            <Menu>
                <HeaderImage
                    title="Invited Speaker"
                    image="/image/bg_home.png"
                    links={[]}
                ></HeaderImage>

                 <Speaker></Speaker>
                

                <Footer></Footer>
            </Menu>
        </>
    );
}

export default SpeakerPage
