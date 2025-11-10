
import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";
import Registration from "@/Components/Website/Registration";

export default function RegistrationPage() {
    return (
        <>
            <Head title="Registration" />
            <Menu>
                <HeaderImage

                    title="Registration"
                    image="/images/passbook.png"
                    links={[]}
>
                </HeaderImage>
                <Registration></Registration>
                
                <Footer></Footer>
            </Menu>
        </>
    );
}