
import React, { useEffect, useRef, useState } from 'react';

const LandingPage = ({ onNavigate }) => {
    const canvasRef = useRef(null);
    const [showButton, setShowButton] = useState(false);
    const animationFrameId = useRef(null);

    // Use refs for animation variables to persist across renders without causing re-renders
    const frameNumberRef = useRef(0);
    const opacityRef = useRef(0);
    const secondOpacityRef = useRef(0);
    const thirdOpacityRef = useRef(0);
    const baseFrameRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const stars = 500;
        const colorrange = [0, 60, 240];
        const starArray = [];

        const getRandom = (min, max) => {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        };

        for (let i = 0; i < stars; i++) {
            const x = Math.random() * canvas.offsetWidth;
            const y = Math.random() * canvas.offsetHeight;
            const radius = Math.random() * 1.2;
            const hue = colorrange[getRandom(0, colorrange.length - 1)];
            const sat = getRandom(50, 100);
            const opacity = Math.random();
            starArray.push({ x, y, radius, hue, sat, opacity });
        }

        // Initial black background
        context.fillStyle = "#111";
        context.fillRect(0, 0, canvas.width, canvas.height);
        baseFrameRef.current = context.getImageData(0, 0, window.innerWidth, window.innerHeight);


        const drawStars = () => {
            for (let i = 0; i < stars; i++) {
                const star = starArray[i];
                context.beginPath();
                context.arc(star.x, star.y, star.radius, 0, 360);
                context.fillStyle = "hsla(" + star.hue + ", " + star.sat + "%, 88%, " + star.opacity + ")";
                context.fill();
            }
        };

        const updateStars = () => {
            for (let i = 0; i < stars; i++) {
                if (Math.random() > 0.99) {
                    starArray[i].opacity = Math.random();
                }
            }
        };

        const drawTextWithLineBreaks = (lines, x, y, fontSize, lineHeight) => {
            lines.forEach((line, index) => {
                context.fillText(line, x, y + index * (fontSize + lineHeight));
            });
        };

        const drawText = () => {
            const fontSize = Math.min(30, Math.max(16, window.innerWidth / 24));
            const lineHeight = 8;

            context.font = fontSize + "px 'Comic Sans MS', cursive, sans-serif";
            context.textAlign = "center";
            context.textBaseline = 'middle';

            // glow effect
            context.shadowColor = "rgba(45, 45, 255, 1)";
            context.shadowBlur = 8;
            context.shadowOffsetX = 0;
            context.shadowOffsetY = 0;

            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;

            if (frameNumberRef.current < 250) {
                context.fillStyle = `rgba(45, 45, 255, ${opacityRef.current})`;
                context.fillText("Xin chào đằng ấy nhá", centerX, centerY);
                opacityRef.current += 0.01;
            }
            //fades out the text by decreasing the opacity
            if (frameNumberRef.current >= 250 && frameNumberRef.current < 500) {
                context.fillStyle = `rgba(45, 45, 255, ${opacityRef.current})`;
                context.fillText("Xin chào đằng ấy nhá", centerX, centerY);
                opacityRef.current -= 0.01;
            }

            if (frameNumberRef.current === 500) {
                opacityRef.current = 0;
            }
            if (frameNumberRef.current > 500 && frameNumberRef.current < 750) {
                context.fillStyle = `rgba(45, 45, 255, ${opacityRef.current})`;

                if (window.innerWidth < 600) {
                    drawTextWithLineBreaks(["Không biết từ đâu bạn đến nhưng hôm nay là valentine và", "bạn đã lạc vào đây thì hãy cùng đi đến cuối nhó"], centerX, centerY, fontSize, lineHeight);
                } else {
                    context.fillText("Không biết từ đâu bạn đến nhưng hôm nay là valentine và bạn đã lạc vào đây thì hãy cùng đi đến cuối nhó", centerX, centerY);
                }

                opacityRef.current += 0.01;
            }
            if (frameNumberRef.current >= 750 && frameNumberRef.current < 1000) {
                context.fillStyle = `rgba(45, 45, 255, ${opacityRef.current})`;

                if (window.innerWidth < 600) {
                    drawTextWithLineBreaks(["không biết từ đâu bạn đến nhưng hôm nay là valentine và", "bạn đã lạc vào đây thì hãy cùng đi đến cuối nhó"], centerX, centerY, fontSize, lineHeight);
                } else {
                    context.fillText("không biết từ đâu bạn đến nhưng hôm nay là valentine và bạn đã lạc vào đây thì hãy cùng đi đến cuối nhó", centerX, centerY);
                }

                opacityRef.current -= 0.01;
            }

            if (frameNumberRef.current === 1000) {
                opacityRef.current = 0;
            }
            if (frameNumberRef.current > 1000 && frameNumberRef.current < 1250) {
                context.fillStyle = `rgba(45, 45, 255, ${opacityRef.current})`;
                context.fillText("Gượng đã, khoan hãy rời đi", centerX, centerY);
                opacityRef.current += 0.01;
            }
            if (frameNumberRef.current >= 1250 && frameNumberRef.current < 1500) {
                context.fillStyle = `rgba(45, 45, 255, ${opacityRef.current})`;
                context.fillText("Gượng đã, khoan hãy rời đi", centerX, centerY);
                opacityRef.current -= 0.01;
            }

            if (frameNumberRef.current === 1500) {
                opacityRef.current = 0;
            }
            if (frameNumberRef.current > 1500 && frameNumberRef.current < 1750) {
                context.fillStyle = `rgba(45, 45, 255, ${opacityRef.current})`;
                context.fillText("Nếu có ai gửi bạn đến đây thì chắc hẳn bạn rất quan trọng với họ", centerX, centerY);
                opacityRef.current += 0.01;
            }
            if (frameNumberRef.current >= 1750 && frameNumberRef.current < 2000) {
                context.fillStyle = `rgba(45, 45, 255, ${opacityRef.current})`;
                context.fillText("Nếu có ai gửi bạn đến đây thì chắc hẳn bạn rất quan trọng với họ", centerX, centerY);
                opacityRef.current -= 0.01;
            }

            if (frameNumberRef.current === 2000) {
                opacityRef.current = 0;
            }
            if (frameNumberRef.current > 2000 && frameNumberRef.current < 2250) {
                context.fillStyle = `rgba(45, 45, 255, ${opacityRef.current})`;

                if (window.innerWidth < 600) {
                    drawTextWithLineBreaks(["Đến được đây rồi à,", "thế thì đưa tay ra để mình dắt đi nhá"], centerX, centerY, fontSize, lineHeight);
                } else {
                    context.fillText("Đến được đây rồi à, thế thì đưa tay ra để mình dắt đi nhá", centerX, centerY);
                }

                opacityRef.current += 0.01;
            }
            if (frameNumberRef.current >= 2250 && frameNumberRef.current < 2500) {
                context.fillStyle = `rgba(45, 45, 255, ${opacityRef.current})`;

                if (window.innerWidth < 600) {
                    drawTextWithLineBreaks(["Đến được đây rồi à,", "thế thì đưa tay ra để mình dắt đi nhá"], centerX, centerY, fontSize, lineHeight);
                } else {
                    context.fillText("Đến được đây rồi à, thế thì đưa tay ra để mình dắt đi nhá", centerX, centerY);
                }

                opacityRef.current -= 0.01;
            }

            if (frameNumberRef.current === 2500) {
                opacityRef.current = 0;
            }
            if (frameNumberRef.current > 2500 && frameNumberRef.current < 99999) {
                context.fillStyle = `rgba(45, 45, 255, ${opacityRef.current})`;

                if (window.innerWidth < 600) {
                    drawTextWithLineBreaks(["Chúc đằng ấy một valentine thật đáng nhớ", "và luôn hạnh phúc nhó"], centerX, centerY, fontSize, lineHeight);
                } else {
                    context.fillText("Chúc đằng ấy một valentine thật đáng nhớ và luôn hạnh phúc nhó", centerX, centerY);
                }

                opacityRef.current += 0.01;
            }

            if (frameNumberRef.current >= 2750 && frameNumberRef.current < 99999) {
                context.fillStyle = `rgba(45, 45, 255, ${secondOpacityRef.current})`;

                if (window.innerWidth < 600) {
                    drawTextWithLineBreaks(["giờ thì đưa tay đây nào", ""], centerX, (centerY + 60), fontSize, lineHeight);
                } else {
                    context.fillText("giờ thì đưa tay đây nào", centerX, (centerY + 50));
                }

                secondOpacityRef.current += 0.01;
            }

            if (frameNumberRef.current >= 3000 && frameNumberRef.current < 99999) {
                context.fillStyle = `rgba(45, 45, 255, ${thirdOpacityRef.current})`;
                context.fillText("Happy Valentine's Day <3", centerX, (centerY + 120));
                thirdOpacityRef.current += 0.01;

                if (frameNumberRef.current >= 3300 && frameNumberRef.current < 99999) {
                    setShowButton(true);
                }
            }

            // Reset the shadow effect after drawing the text
            context.shadowColor = "transparent";
            context.shadowBlur = 0;
            context.shadowOffsetX = 0;
            context.shadowOffsetY = 0;
        };

        const draw = () => {
            if (baseFrameRef.current) {
                context.putImageData(baseFrameRef.current, 0, 0);
            }
            drawStars();
            updateStars();
            drawText();

            if (frameNumberRef.current < 99999) {
                frameNumberRef.current++;
            }
            animationFrameId.current = window.requestAnimationFrame(draw);
        };

        window.addEventListener("resize", function () {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            // Re-initialize baseFrame on resize
            context.fillStyle = "#111";
            context.fillRect(0, 0, canvas.width, canvas.height);
            baseFrameRef.current = context.getImageData(0, 0, window.innerWidth, window.innerHeight);
        });

        animationFrameId.current = window.requestAnimationFrame(draw);

        return () => {
            window.cancelAnimationFrame(animationFrameId.current);
        }
    }, []);

    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', overflow: 'hidden', background: '#111' }}>
            <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
            {showButton && (
                <button
                    onClick={onNavigate}
                    className="landing-button"
                >
                    đưa tay cho mình nhá! ❤
                </button>
            )}
        </div>
    );
};

export default LandingPage;
