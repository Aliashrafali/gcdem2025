import Footer from "@/Components/Website/Footer";
import HeaderImage from "@/Components/Website/HeaderImage";
import Menu from "@/Components/Website/Menu";
import { Head } from "@inertiajs/react";
import PlenarySpeakerTwo from "@/Components/Website/PlenarySpeakerTwo";

const PlenaryspeakerTwoPage = () => {
    return (
        <>
            <Head title="Plenary Speaker" />
            <Menu>
                <HeaderImage
                    title="Plenary Speaker"
                    image="/image/bg_home.png"
                    links={[]}
                ></HeaderImage>

                <PlenarySpeakerTwo></PlenarySpeakerTwo>

                <Footer></Footer>
            </Menu>
        </>
    );
};

export default PlenaryspeakerTwoPage;
