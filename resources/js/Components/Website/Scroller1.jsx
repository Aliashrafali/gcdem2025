// Scroller.jsx
import React, { useEffect, useState } from "react";
import "./Scroller1.scss";

export default function Scroller1({ dataLeft = [], dataRight = [] }) {
    const [isPaused, setIsPaused] = useState(false);

    const handleMouseEnter = () => setIsPaused(true);
    const handleMouseLeave = () => setIsPaused(false);

    const universities = [
        {title:"Harvard University", img:"/images/universities/univ1.png"},
        {title:"University of Oxford", img:"/images/universities/univ3.png"},
        {title:"University of Cambridge", img:"/images/universities/univ4.png"},
        {title:"Stanford University", img:"/images/universities/univ2.png"},
        {title:"Imperial College London", img:"/images/universities/univ5.png"},
        {title:"NUS - National University of Singapore", img:"/images/universities/univ6.png"},
        {title:"University of Toronto", img:"/images/universities/univ7.png"},
        {title:"The University of Chicago", img:"/images/universities/univ8.png"},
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
