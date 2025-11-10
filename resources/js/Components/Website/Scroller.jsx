// Scroller.jsx
import React, { useState } from "react";
import "./Scroller.scss";

export default function Scroller({ dataLeft = [], dataRight = [] }) {
    const [isPaused, setIsPaused] = useState(false);

    const handleMouseEnter = () => setIsPaused(true);
    const handleMouseLeave = () => setIsPaused(false);

    return (
        <div className="scroller-container" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            {/* Left-scrolling line */}
            <div
                className={`scroller left-scroll flex gap-3 ${isPaused ? 'paused' : ''}`}
            >
                {dataLeft.map((item, index) => (
                    <div key={`left-${index}`} className="scroller-item">
                        <img src="/images/Star2.svg" alt="Star" className="scroller-image" />
                        {item}
                    </div>
                ))}
            </div>

            {/* Right-scrolling line */}
            <div
                className={`scroller right-scroll ${isPaused ? 'paused' : ''}`}
            >
                {dataRight.map((item, index) => (
                    <span key={`right-${index}`} className="scroller-item">
                        <img src="/images/Star2.svg" alt="Star" className="scroller-image" />
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
}
