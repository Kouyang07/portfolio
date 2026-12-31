'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiPause, FiPlay } from 'react-icons/fi';
import { drawCourt, fps, lastFrame, posterFrame } from './court';

const initialAngle = Math.PI + 0.78;

export default function Rally() {
    const canvas = useRef(null);
    const drag = useRef(null);
    const [theme, setTheme] = useState('');
    const [angle, setAngle] = useState(initialAngle);
    const [frame, setFrame] = useState(posterFrame);
    const [playing, setPlaying] = useState(false);
    const [preview, setPreview] = useState(true);

    useEffect(() => {
        const root = document.documentElement;
        const update = () => setTheme(root.dataset.theme || 'light');
        update();
        const observer = new MutationObserver(update);
        observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const ended = frame === lastFrame;
        drawCourt(canvas.current, ended ? posterFrame : frame, angle);
    }, [angle, frame, theme]);

    useEffect(() => {
        if (!playing) return;
        let last = performance.now(), request;
        function advance(now) {
            const delta = Math.min(100, Math.max(0, now - last)) * fps / 1000;
            last = now;
            setFrame(current => Math.min(lastFrame, current + delta));
            request = requestAnimationFrame(advance);
        }
        request = requestAnimationFrame(advance);
        return () => cancelAnimationFrame(request);
    }, [playing]);

    useEffect(() => {
        if (frame === lastFrame) setPlaying(false);
    }, [frame]);

    function toggle() {
        if (preview || frame === lastFrame) setFrame(0);
        setPreview(false);
        setPlaying(!playing);
    }

    function move(event) {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
        setAngle(drag.current.angle + (event.clientX - drag.current.x) * 0.01);
    }

    const action = playing ? 'Pause rally' : preview || frame === 0 ? 'Play rally' : frame === lastFrame ? 'Replay rally' : 'Resume rally';

    return (
        <figure className="demo">
            <div className="plot">
                <span aria-hidden /><span aria-hidden /><span aria-hidden /><span aria-hidden />
                <canvas ref={canvas} width="1160" height="900" tabIndex={0}
                    aria-label="Estimated badminton rally in 3D. Drag or use left and right arrows to rotate."
                    title="Drag to rotate"
                    onPointerDown={event => {
                        drag.current = { x: event.clientX, angle };
                        event.currentTarget.setPointerCapture(event.pointerId);
                    }}
                    onPointerMove={move}
                    onKeyDown={event => {
                        if (event.key === 'ArrowLeft') setAngle(angle - 0.15);
                        if (event.key === 'ArrowRight') setAngle(angle + 0.15);
                    }} />
            </div>
            <figcaption>
                <button className="play" onClick={toggle}>
                    {playing ? <FiPause /> : <FiPlay />}{action}
                </button>
                <Link href="/projects/mintonix">Mintonix <FiArrowUpRight /></Link>
            </figcaption>
        </figure>
    );
}
