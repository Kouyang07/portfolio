'use client';

import { useEffect, useRef, useState } from 'react';
import { FiBox, FiImage, FiEye, FiEyeOff, FiRotateCw, FiPause, FiPlay } from 'react-icons/fi';
import match from '@/data/denmarkDetections.json';
import { bones, courtLines, courtCorners, fps, jointsAt, shots } from './court';
import styles from './PipelineFigures.module.css';

// Denmark Open g2-13-16. Court, track and pose measurements use 1920 × 1080
// broadcast pixels. Each still corresponds to the first frame of a shot.
const { detections, poseStart, track, trackStart } = match;
const amber = '#ffb247';
const mint = '#63ffdb';
const navy = '#091526';

function Broadcast({ index, label, viewBox = '0 0 1920 1080', children }) {
    return (
        <svg viewBox={viewBox} role="img" aria-label={label}>
            <image href={`/projects/mintonix/shot-${index + 1}.webp`} width="1920" height="1080" />
            <g className={styles.overlay}>{children}</g>
        </svg>
    );
}

function Comparison({ label, children }) {
    const [visible, setVisible] = useState(true);
    return (
        <div className={styles.comparison} data-visible={visible}>
            {children}
            <button className={styles.toggle} aria-pressed={visible} aria-label={label}
                title={visible ? 'Hide overlay' : 'Show overlay'} onClick={() => setVisible(!visible)}>
                {visible ? <FiEye /> : <FiEyeOff />}
            </button>
        </div>
    );
}

// The plane homography handles floor markings. Flight samples also have height,
// so project them with the full calibrated camera matrix K[R|t].
function project(matrix, point) {
    const homogeneous = [...point, 1];
    const [u, v, w] = matrix.map(row => row.reduce((sum, value, i) => sum + value * homogeneous[i], 0));
    return [u / w, v / w];
}

const floor = point => project(match.homography, point);
const corners = courtCorners.map(floor);

function Marker({ point: [x, y], radius = 16, color = amber }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${radius / 16})`}>
            <circle r="17" fill="none" stroke={navy} strokeOpacity=".75" strokeWidth="7" />
            <circle r="17" fill={color} fillOpacity=".15" stroke={color} strokeWidth="4" />
            <circle r="4" fill={color} />
        </g>
    );
}

export function CourtMapping() {
    return (
        <figure className={styles.panel}>
            <Comparison label="Court and scoreboard overlay">
                <Broadcast index={0} label="The scoreboard and four calibrated court corners at the serve.">
                    <rect width="1920" height="1080" fill={navy} opacity=".28" />
                    <rect x="66" y="38" width="377" height="111" rx="13" fill="none" stroke={amber} strokeWidth="7" />
                    <polygon points={corners.join(' ')} fill={mint} fillOpacity=".10" stroke={mint} strokeWidth="10" />
                    {courtLines.map((line, i) => (
                        <polyline key={i} points={line.map(floor).join(' ')} fill="none" stroke={mint} strokeWidth="6" />
                    ))}
                    {corners.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="19" fill={amber} stroke={navy} strokeWidth="6" />)}
                    <g className={styles.dimensions} fontSize="46" fontWeight="600" fill="white" textAnchor="middle">
                        <g transform="translate(960 986)">
                            <rect x="-90" y="-36" width="180" height="72" rx="16" fill={navy} />
                            <text y="16">6.1 m</text>
                        </g>
                        <g transform="translate(1366 688)">
                            <rect x="-108" y="-36" width="216" height="72" rx="16" fill={navy} />
                            <text y="16">13.4 m</text>
                        </g>
                    </g>
                </Broadcast>
            </Comparison>
        </figure>
    );
}

// COCO provides five facial points. Use just the nose for the head.
const imageBones = [[0, 5, 7, 9], [0, 6, 8, 10], [5, 6, 12, 11, 5], [11, 13, 15], [12, 14, 16]];

function ImageSkeleton({ points }) {
    return (
        <g>
            {imageBones.map((indices, i) => (
                <polyline key={i} points={indices.map(index => points[index]).join(' ')}
                    fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
            ))}
            {Array.from(new Set(imageBones.flat())).map(i => (
                <circle key={i} cx={points[i][0]} cy={points[i][1]} r={i === 0 ? 10 : 6} stroke="#14243b" strokeWidth="2.5" fill={amber} />
            ))}
        </g>
    );
}

function Rotatable({ label, children }) {
    const [angle, setAngle] = useState(20);
    const drag = useRef(null);

    function rotate(event) {
        if (!event.isPrimary || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
        const offset = (event.clientX - drag.current.x) / event.currentTarget.clientWidth;
        const next = drag.current.angle + Math.round(360 * offset);
        setAngle((next % 360 + 360) % 360);
    }

    function onKeyDown(event) {
        const keys = { ArrowLeft: -10, ArrowDown: -10, ArrowRight: 10, ArrowUp: 10 };
        if (event.key === 'Home') setAngle(0);
        else if (event.key === 'End') setAngle(360);
        else if (event.key in keys) setAngle((angle + keys[event.key] + 360) % 360);
        else return;
        event.preventDefault();
    }

    return (
        <div className={styles.rotation} role="slider" tabIndex={0}
            aria-label={label} aria-valuemin={0} aria-valuemax={360}
            aria-valuenow={angle} aria-valuetext={`${angle} degrees`}
            onPointerDown={event => {
                if (!event.isPrimary || event.button !== 0) return;
                drag.current = { x: event.clientX, angle };
                event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={rotate} onKeyDown={onKeyDown}>
            {children(angle * Math.PI / 180)}
            <span className={styles.hint}><FiRotateCw aria-hidden /> Drag to rotate</span>
        </div>
    );
}

function PoseView({ pose, angle }) {
    const [hipX, hipY] = pose[0];
    const c = Math.cos(angle), s = Math.sin(angle);
    // Rotate about the player's vertical axis, retaining the jump height.
    const points = pose.map(([x, y, z]) => {
        const side = (x - hipX) * c + (y - hipY) * s;
        const depth = (y - hipY) * c - (x - hipX) * s;
        return [200 + 119 * side, 340 - 117 * z + 18 * depth];
    });

    return (
        <svg viewBox="0 0 400 400" aria-hidden="true">
            <ellipse cx="200" cy="340" rx="68" ry="8" fill="#263c53" />
            {bones.map((indices, i) => (
                <polyline key={i} points={indices.map(index => points[index]).join(' ')}
                    fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            ))}
            {[2, 3, 5, 6, 12, 13, 15, 16].map(i => (
                <circle key={i} cx={points[i][0]} cy={points[i][1]} r="6" fill={mint} />
            ))}
            <circle cx={points[9][0]} cy={points[9][1]} r="14" fill={mint} />
        </svg>
    );
}

export function PlayerPose() {
    const [index, setIndex] = useState(shots[7].path[0][0] - poseStart);
    const [playing, setPlaying] = useState(false);
    const last = detections.length - 1;
    useEffect(() => {
        if (!playing) return;
        if (index === last) {
            setPlaying(false);
            return;
        }
        const timer = setTimeout(() => setIndex(index + 1), 1000 / (fps * .25));
        return () => clearTimeout(timer);
    }, [index, last, playing]);

    const { box: [left, top, right, bottom], joints } = detections[index];
    // Eight columns of 400 px square crops from (670, 100) in the source video.
    const imagePoint = ([x, y]) => [x - 670, y - 100];
    return (
        <figure className={styles.panel}>
            <Comparison label="2D joint overlay">
                <div className={styles.pose}>
                    <svg viewBox="0 0 400 400" role="img" aria-label="2D joints detected on Axelsen during the jump smash.">
                        <image href="/projects/mintonix/pose.webp" width="3200" height="1600"
                            x={-400 * (index % 8)} y={-400 * Math.floor(index / 8)} />
                        <g className={styles.overlay}>
                            <rect x={left - 670} y={top - 100} width={right - left} height={bottom - top}
                                stroke={amber} strokeWidth="2" strokeDasharray="7 4" fill={navy} fillOpacity=".32" />
                            <ImageSkeleton points={joints.map(imagePoint)} />
                        </g>
                    </svg>
                    <Rotatable label="Rotate 3D pose">
                        {angle => <PoseView pose={jointsAt(1, poseStart + index)} angle={angle} />}
                    </Rotatable>
                </div>
            </Comparison>
            <figcaption className={styles.scrub}>
                <button aria-label={playing ? 'Pause pose' : 'Play jump smash in slow motion'} onClick={() => {
                    if (index === last) setIndex(0);
                    setPlaying(!playing);
                }}>{playing ? <FiPause /> : <FiPlay />}</button>
                <input type="range" aria-label="Jump smash frame" min="0" max={last} value={index}
                    aria-valuetext={`Frame ${index + 1} of ${last + 1}`}
                    onChange={event => { setPlaying(false); setIndex(Number(event.target.value)); }} />
                <span>Frame {index + 1} / {last + 1}</span>
            </figcaption>
        </figure>
    );
}

function Trail({ points, color, width = 6, dashed = false }) {
    return (
        <g fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dashed ? '16 13' : undefined}>
            <polyline points={points.join(' ')} stroke={navy} strokeOpacity=".65" strokeWidth={width * 1.8} />
            <polyline points={points.join(' ')} stroke={color} strokeWidth={width} />
        </g>
    );
}

export function Contacts() {
    const sample = shots[5].path[0][0] - trackStart;
    return (
        <figure className={styles.panel}>
            <Comparison label="Shuttle tracking overlay">
                <Broadcast index={5} viewBox="380 224 928 522"
                    label="The shuttle changes direction at Axelsen’s racket during a net shot.">
                    <Trail points={track.slice(sample - 14, sample + 1)} color={mint} />
                    <Trail points={track.slice(sample, sample + 15)} color={amber} dashed />
                    <Marker point={track[sample]} radius={19} />
                </Broadcast>
            </Comparison>
        </figure>
    );
}

// Show the same measured path in the broadcast camera and on a rotatable court.
// Projecting each sample at z = 0 gives its position directly below the shuttle.
const smash = shots[7];
const flight = smash.path.map(([, x, y, z]) => [x, y, z]);
const footprint = flight.map(([x, y]) => [x, y, 0]);
const speed = Math.round(smash.speed * 3.6);
const height = flight[0][2].toFixed(2);
const clearance = Math.round(smash.clearance * 100);
const camera = point => project(match.projection, point);

function FlightPath({ projectPoint, scale = 1 }) {
    const path = flight.map(projectPoint);
    const ground = footprint.map(projectPoint);
    return (
        <g>
            <polygon points={[...path, ...ground.slice().reverse()].join(' ')} fill={amber} fillOpacity=".2" />
            <polyline points={ground.join(' ')} fill="none" stroke={navy} strokeOpacity=".6" strokeWidth={9 * scale} />
            <polyline points={ground.join(' ')} fill="none" stroke={mint}
                strokeWidth={6 * scale} strokeDasharray={`${16 * scale} ${12 * scale}`} />
            {path.slice(0, -1).map(([x, y], i) => (
                <line key={i} x1={x} y1={y} x2={ground[i][0]} y2={ground[i][1]}
                    stroke="white" strokeOpacity={i ? .7 : 1} strokeWidth={(i ? 3 : 5) * scale} />
            ))}
            <Trail points={path} color={amber} width={10 * scale} />
            <Marker point={path[0]} radius={26 * scale} />
            <Marker point={path.at(-1)} radius={24 * scale} color={mint} />
        </g>
    );
}

function SmashCourt({ angle }) {
    const c = Math.cos(angle), s = Math.sin(angle);
    // Leave room above the highest contact point as the court turns.
    const tilt = Math.PI / 9;
    function view([x, y, z = 0]) {
        // At 90° the court faces the broadcast camera, with +x to the right.
        const side = (x - 3.05) * s - (y - 6.7) * c;
        const depth = (x - 3.05) * c + (y - 6.7) * s;
        return [320 + 35 * side, 221 + 35 * (Math.sin(tilt) * depth - Math.cos(tilt) * z)];
    }
    const net = [[0, 6.7], [0, 6.7, 1.55], [6.1, 6.7, 1.55], [6.1, 6.7]];
    return (
        <svg viewBox="0 0 640 360" aria-hidden="true">
            <g stroke="#c1ece3" strokeWidth="1.5">
                <polygon points={courtCorners.map(view).join(' ')} fill="#136958" />
                {courtLines.map((line, i) => (
                    <polyline key={i} points={line.map(view).join(' ')} />
                ))}
                <polyline points={net.map(view).join(' ')} stroke="white" strokeWidth="2.5" fill={navy} fillOpacity=".48" />
            </g>
            <FlightPath projectPoint={view} scale={.35} />
        </svg>
    );
}

export function Flight() {
    const [in3D, setIn3D] = useState(false);
    return (
        <figure className={styles.panel}>
            <div className={styles.flight}>
                {in3D ? (
                    <Rotatable label="Rotate 3D flight">
                        {angle => <SmashCourt angle={angle} />}
                    </Rotatable>
                ) : (
                    <Comparison label="Fitted flight overlay">
                        <Broadcast index={7} label={`Axelsen's smash starts ${height} m above the court at approximately ${speed} km/h. The dashed line follows its projection on the floor.`}>
                            <FlightPath projectPoint={camera} />
                        </Broadcast>
                        <span className={`${styles.overlay} ${styles.height}`}>{height} m</span>
                        <span className={`${styles.overlay} ${styles.speed}`}>≈ {speed} km/h</span>
                    </Comparison>
                )}
                {in3D && <span className={styles.clearance}>{clearance} cm above the net</span>}
                <button className={styles.view} onClick={() => setIn3D(!in3D)}>
                    {in3D ? <FiImage aria-hidden /> : <FiBox aria-hidden />}
                    {in3D ? 'Photo' : 'View in 3D'}
                </button>
            </div>
        </figure>
    );
}

const { n: replyCount, replies } = match.responses['Viktor Axelsen'];
const smashCount = replies.find(reply => reply.type === 'smash').count;
const replyColors = { smash: amber, drop: mint, clear: '#7cbaff', drive: '#b5a2ef' };

function StrokeDirection({ path, color }) {
    // Place a chevron on the first stretch of flight, inside the photo crop.
    const [[x, y], [nextX, nextY]] = path;
    const angle = Math.atan2(nextY - y, nextX - x) * 180 / Math.PI;
    return (
        <g transform={`translate(${x} ${y}) rotate(${angle})`}>
            <path d="M112 -14 L128 0 L112 14" stroke={color} strokeWidth="7" strokeLinecap="round"
                strokeLinejoin="round" fill="none" />
        </g>
    );
}

export function Patterns() {
    return (
        <figure className={styles.panel}>
            <div className={styles.sequence}>
                {[6, 7].map(i => {
                    const lift = i === 6;
                    const shot = shots[i];
                    const path = shot.path.map(([, ...point]) => camera(point));
                    const color = lift ? mint : amber;
                    return (
                        <div key={i}>
                            <Broadcast index={i} viewBox={lift ? '528 305 530 530' : '589 55 530 530'}
                                label={lift ? 'Shi lifts the shuttle from the net into the backcourt.' : 'Axelsen smashes down from the backcourt.'}>
                                <Trail points={path} color={color} width={6} />
                                <StrokeDirection path={path} color={color} />
                                <Marker point={path[0]} color={color} radius={15} />
                            </Broadcast>
                            <div className={styles.stroke}>
                                <strong>{lift ? 'Shi' : 'Axelsen'} · {shot.type}</strong>
                                <span>{lift ? `${shot.apex.toFixed(2)} m peak` : `${speed} km/h launch`}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
            <figcaption className={styles.responses}>
                <div>Axelsen’s {replyCount} replies to lifts <strong>{Math.round(100 * smashCount / replyCount)}% smashes</strong></div>
                <div className={styles.distribution} aria-hidden="true">
                    {replies.map(({ type, count }) => (
                        <span key={type} style={{ flex: count, backgroundColor: replyColors[type] }} />
                    ))}
                </div>
                <div className={styles.counts}>
                    {replies.map(({ type, count }) => (
                        <span key={type}><i style={{ backgroundColor: replyColors[type] }} />{type} {count}</span>
                    ))}
                </div>
            </figcaption>
        </figure>
    );
}
