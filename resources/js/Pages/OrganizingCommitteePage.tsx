import React from 'react'
import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";
import OrganizingCommittee from '@/Components/Website/OrganizingCommittee';




const OrganizingCommitteePage = () => {
    return (
        <>
            <Head title="Organizing Committee" />
            <Menu>
                <HeaderImage
                    title="Organizing Committee"
                    image="/image/bg_home.png"
                    links={[]}
                ></HeaderImage>

                 <OrganizingCommittee></OrganizingCommittee>
                

                <Footer></Footer>
            </Menu>
        </>
    );
}

export default OrganizingCommitteePage;