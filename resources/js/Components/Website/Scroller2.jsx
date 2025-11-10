import React, { useEffect, useState } from "react";
import "./Scroller2.scss";



export default function Scroller2({ dataLeft = [], dataRight = [] }) {
    const [isPaused, setIsPaused] = useState(false);

    const handleMouseEnter = () => setIsPaused(true);
    const handleMouseLeave = () => setIsPaused(false);

    const universities = [
        {title:"United States of America", img:"/images/Flags/USA.png"},
        {title:"Canada", img:"/images/Flags/Canada.png"},
        {title:"China", img:"/images/Flags/China.png"},
        {title:"Philippine", img:"/images/Flags/Philippine.png"},
        {title:"United Kingdom", img:"/images/Flags/UK.png"},
        {title:"Bangladesh", img:"/images/Flags/Bangladesh.png"},
        {title:"Kyrgyzstan", img:"/images/Flags/Kyrgyzstan.png"},
        {title:"Armenia", img:"/images/Flags/Armenia.png"},
        {title:"Serbia", img:"/images/Flags/Serbia.png"},
        {title:"Bosnia", img:"/images/Flags/Bosnia.png"},
    ];

    return (
        <div className="bg-gray-200 py-5">
        <div
            className="wrapper"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div className="flex gap-3">
                {universities.map((item, index) => (
                    <div
                        key={index}
                        className={`item item${index}`}
                        style={{
                            animationPlayState: isPaused ? "paused" : "running",
                        }}
                    >
                        <div>
                            <img
                                src={item.img}
                                alt={item.title}
                                title={item.title}
                                className="scroller-image"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
        </div>
    );
}
