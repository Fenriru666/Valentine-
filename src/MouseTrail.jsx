import React, { useEffect, useState } from 'react';

const MouseTrail = () => {
    const [sparkles, setSparkles] = useState([]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const newSparkle = {
                id: Date.now(),
                x: e.clientX,
                y: e.clientY,
                size: Math.random() * 5 + 2,
                color: `hsl(${Math.random() * 360}, 100%, 75%)`
            };
            setSparkles(prev => [...prev, newSparkle]);

            setTimeout(() => {
                setSparkles(prev => prev.filter(sparkle => sparkle.id !== newSparkle.id));
            }, 1000);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <>
            {sparkles.map(sparkle => (
                <div
                    key={sparkle.id}
                    className="sparkle"
                    style={{
                        left: sparkle.x,
                        top: sparkle.y,
                        width: sparkle.size,
                        height: sparkle.size,
                        backgroundColor: sparkle.color,
                        position: 'fixed',
                        pointerEvents: 'none',
                        borderRadius: '50%',
                        animation: 'fade-out 1s linear forwards',
                        zIndex: 9999,
                        boxShadow: `0 0 10px ${sparkle.color}`
                    }}
                />
            ))}
        </>
    );
};

export default MouseTrail;
