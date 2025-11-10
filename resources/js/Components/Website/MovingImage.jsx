import React, { useEffect, useRef } from 'react';
import './MovingImage.scss';

const MovingImage = ({ src, alt }) => {
    const imageRef = useRef(null);

    useEffect(() => {
        const image = imageRef.current;
        let angle = Math.random() * 360;
        let radius = Math.random() * 50 + 50;
        let speed = Math.random() * 0.05 + 0.05;
        // let speed = Math.random() * 0.05 + 5;

        const moveImage = () => {
            angle += speed;
            const x = radius * Math.cos(angle * (Math.PI / 180));
            const y = radius * Math.sin(angle * (Math.PI / 180));
            image.style.transform = `translate(${x}px, ${y}px)`;
            requestAnimationFrame(moveImage);
        };

        const handleMouseMove = (e) => {
            const rect = image.getBoundingClientRect();
            const imageX = rect.left + rect.width / 2;
            const imageY = rect.top + rect.height / 2;
            const dx = e.clientX - imageX;
            const dy = e.clientY - imageY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 100) {
                const newAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 180;
                angle = newAngle;
            }
        };

        image.addEventListener('mousemove', handleMouseMove);
        moveImage();

        return () => {
            image.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return <img ref={imageRef} src={src} alt={alt} className="moving-image" />;
};

export default MovingImage;