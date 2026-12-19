import { useEffect, useRef } from "react";

const WIDTH = 480;
const HEIGHT = 350;
const ROWS = 42;

// Each strand travels through the same swell at a slightly different angle.
function waveY(x, row, time) {
    const phase = x * Math.PI * 2 + row * 1.15 + 0.32 * Math.sin(time + row);
    const swell = (62 + 9 * Math.cos(time - row)) * Math.sin(phase);
    const ripple = 13 * Math.sin(phase * 2 - time + row);
    return HEIGHT / 2 + (0.5 - x) * 45 + row * 51 + swell + ripple;
}

function drawWave(ctx, time) {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    const ink = ctx.createLinearGradient(0, 0, WIDTH, 0);
    ink.addColorStop(0, "#00cbea00");
    ink.addColorStop(0.23, "#00bcd9");
    ink.addColorStop(0.52, "#008afa");
    ink.addColorStop(0.75, "#365cef");
    ink.addColorStop(1, "#00bfe900");
    ctx.strokeStyle = ink;

    for (let i = 0; i <= ROWS; i++) {
        const row = (i / ROWS) * 2 - 1;
        const weight = 1 - row * row;
        ctx.globalAlpha = 0.13 + 0.59 * weight;
        ctx.lineWidth = 0.6 + 0.65 * weight;
        ctx.beginPath();
        for (let x = 0; x <= WIDTH; x += 2) {
            ctx.lineTo(x, waveY(x / WIDTH, row, time));
        }
        ctx.stroke();
    }
    ctx.globalAlpha = 1;
}

export default function WaveGraphic() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let frame;

        function resize() {
            const scale = window.devicePixelRatio || 1;
            canvas.width = Math.round(canvas.clientWidth * scale);
            canvas.height = Math.round(canvas.clientHeight * scale);
            ctx.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
            drawWave(ctx, 0);
        }

        function animate(milliseconds) {
            drawWave(ctx, milliseconds / 2400);
            frame = requestAnimationFrame(animate);
        }

        function updateMotion() {
            cancelAnimationFrame(frame);
            if (motion.matches) drawWave(ctx, 0);
            else frame = requestAnimationFrame(animate);
        }

        const observer = new ResizeObserver(resize);
        observer.observe(canvas);
        resize();
        updateMotion();
        motion.addEventListener("change", updateMotion);

        // Stop drawing when React removes this component.
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            motion.removeEventListener("change", updateMotion);
        };
    }, []);

    return <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} aria-hidden="true" />;
}
