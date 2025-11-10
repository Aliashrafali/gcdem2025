import axios from "axios";
import { useEffect, useState } from "react";
import { Initialize } from "../../Pages/Initialize";
import "./Menu.scss";
import NavHeader from "./NavHeader";

export default function Menu({ children }) {
    const [menu, setMenu] = useState([]);
    useEffect(() => {
        console.log(new Initialize());
        // let menu = localStorage.getItem("menu") || "[]";
        // setMenu(JSON.parse(menu));

        // getPages().then((response) => {
        //     // console.log(response.data);
        //     localStorage.setItem("menu", JSON.stringify(response.data));
        //     setMenu(response.data);
        //     return response.data;
        // });

        setMenu([
            {
                id: 1,
                title: "Home",
                route: "/",
            },
            {
                id: 2,
                title: "Themes",
                route: "/topics",
                // children: [
                //     { title: "Microbial Decarbonization ", route: "/MicrobialDecarbonization" },

                // ],
            },
            {
                id: 3,
                title: "Speaker",
                route: "/plenaryspeaker",
                children: [
                    { title: "Plenary Speakers ", route: "/plenaryspeaker" },
                    { title: "Invited Speakers ", route: "/speaker" },
                    // { title: "Distinguished/Young ", route: "/distinguished-young-scientist" },
                    // { title: "Empowering Women ", route: "/empowering-women" },
                    // { title: "Industry excellence Award ", route: "/industry_excellence" },
                    { title: "Early Career Invited talk ", route: "/early_carrir_invited" },

                ],
            },         
            {
                id: 4,
                title: "Awards",
                route: "/distinguished-young-scientist",
                children: [
                    // { title: "Plenary Speakers ", route: "/plenaryspeaker" },
                    // { title: "Invited Speakers ", route: "/speaker" },
                    { title: "Distinguished/Young ", route: "/distinguished-young-scientist" },
                    { title: "Empowering Women ", route: "/empowering-women" },
                    { title: "Industry excellence Award ", route: "/industry_excellence" },
                    // { title: "Early Career Invited talk ", route: "/early_carrir_invited" },

                ],
            },         
            {
                id: 4,
                title: "Publications",
                route: "/publication",
            },
            {
                id: 5,
                title: "Sponsorship",
                route: "/sponsorship",
            },
            // {
            //     id: 8,
            //     title: "Blogs",
            //     route: "/blogs",
            // },
            {
                id: 6,
                title: "Abstract Submission",
                route: "/abstract-submission",
            },
            {
                id: 7,
                title: "More",
                route: "/venue",
                children: [
                    { title: "Venue ", route: "/venue" },
                    { title: "Organizing Committee ", route: "/organizingCommittee" },
                    { title: "Payment ", route: "/payment" },

                ]
            },
            // {
            //     id: 6,
            //     title: "Registration",
            //     route: "/registration",
            // },
        ]);

        return () => {
            // window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>
            <div>
                <NavHeader menu={menu} />
                <div>{children}</div>
                {/* <main className="container mx-auto mt-4 px-4">
        {children}
      </main> */}
            </div>
        </>
    );
}

function getPages() {
    return axios.get("/api/pages");
}
