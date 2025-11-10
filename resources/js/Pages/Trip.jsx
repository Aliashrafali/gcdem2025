import { Head } from "@inertiajs/react";
import Menu from "@/Components/Website/Menu";
import Footer from "@/Components/Website/Footer";
import GetInTouch from "@/Components/Website/GetInTouch";
import NewsBlog from "@/Components/Website/NewsBlog";
import Scroller2 from "@/Components/Website/Scroller2";
import HeaderImage from "@/Components/Website/HeaderImage";


export default function Trip() {
    return (
        <>
            <Head title="Trip" />
            <Menu>
                <HeaderImage title="Trip" image="/images/passbook.png"
                    links={[
                        { router: "/trip-planning", name: "Trip" },
                    ]}></HeaderImage>
                <div className="container mx-auto px-4">
                    <div className="py-5">
                        <h4 className="mb-3"> Comprehensive Guide to Seamless Trip Planning</h4>
                        <h5 className="mb-0 text-regal-blue">Step 1: Setting Your Trip Goals</h5>
                        <p>The first step in planning your trip is to define your goals. Ask yourself: What is the purpose of this trip? Are you looking for relaxation, adventure, cultural exploration, or a business opportunity? Identifying the main purpose will help tailor your travel experience and set clear priorities, such as where to go, what to do, and how much time to spend on each activity.</p>
                        <h5 className="mb-0 text-regal-blue">Step 2: Choosing Your Destination</h5>
                        <p>Once your goals are clear, it’s time to choose your destination. This decision will depend on a variety of factors, including budget, available time, season, and personal interests. Research destinations that align with your trip goals, and consider factors like weather, safety, and cultural aspects to ensure your destination is the perfect fit.</p>
                        <h5 className="mb-0 text-regal-blue">Step 3: Creating a Travel Budget</h5>
                        <p>A key element of trip planning is establishing a budget. Your budget will determine the scope of your trip, including your destination, accommodations, activities, and transportation. Break down your expenses into categories (e.g., flights, hotels, food, attractions) to get a realistic picture of your trip costs. Be sure to also set aside an emergency fund for unexpected expenses.</p>
                        <h5 className="mb-0 text-regal-blue">Step 4: Preparing Documents and Packing</h5>
                        <p>Before you embark on your trip, make sure you have all necessary travel documents. This could include your passport, visa, travel insurance, and any other documents required for your destination. Then, it’s time to start packing! Create a packing list based on the weather, activities planned, and duration of your trip. Don’t forget chargers, medications, and any special items you may need.</p>
                        <h5 className="mb-0 text-regal-blue">Step 5: Health and Safety Considerations</h5>
                        <p>Prioritize your health and safety during your trip. Research any vaccinations or health precautions required for your destination, and make sure you’re prepared with the appropriate medications. It's also important to check the safety guidelines and any travel advisories for your destination to ensure you stay informed and protected throughout your journey.</p>
                        <h5 className="mb-0 text-regal-blue">Step 6: Enjoy Your Trip!</h5>
                        <p>With everything planned and prepared, it’s time to enjoy your trip! Be sure to remain flexible with your schedule and embrace the experience. Whether you’re exploring new cultures, relaxing on the beach, or achieving professional milestones, make the most of each moment.</p>
                    </div>
                </div>

                <Scroller2></Scroller2>
                <GetInTouch></GetInTouch>
                <NewsBlog></NewsBlog>
                <Footer />
            </Menu>
        </>
    );
}
