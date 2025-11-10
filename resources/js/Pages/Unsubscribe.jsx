import Footer from "@/Components/Website/Footer";
import GetInTouch from "@/Components/Website/GetInTouch";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import NewsBlog from "@/Components/Website/NewsBlog";
import { Head } from "@inertiajs/react";

export default function Unsubscribe({mail}) {
    console.log(mail);
    return (
        <>
            <Head title="Unsubscribe" />
            <Menu>
                <HeaderImage
                    title="Unsubscribe"
                    image="/images/passbook.png"
                    links={[]}
                ></HeaderImage>
                <div className="container ">
                    <div className="px-4 my-40">
                    <h3>Thank you</h3>
                    <p>We have removed your email from our list.</p>
                    {/* <button>Visit our page</button> */}
                    </div>
                </div>

                {/* <Scroller2></Scroller2> */}
                <GetInTouch></GetInTouch>
                <NewsBlog></NewsBlog>
                <Footer />
            </Menu>
        </>
    );
}
