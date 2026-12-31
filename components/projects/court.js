import rally from '@/data/rally.json';

// Mintonix's published Denmark Open g2-13-16 export, trimmed to first contact through landing.
// Each frame stores hip motion and 16 hip-relative joint deltas in centimetres.
function decode(deltas) {
    const coords = Array(51).fill(0);
    return deltas.map(frame => {
        frame.forEach((delta, i) => { coords[i] += delta; });
        return coords.map((v, i) => (v + (i < 3 ? 0 : coords[i % 3])) / 100);
    });
}

const poses = rally.poses.map(decode);
export const bones = [[0, 1, 2, 3], [0, 4, 5, 6], [0, 7, 8, 9, 10], [11, 8, 14], [11, 12, 13], [14, 15, 16]];

export const courtCorners = [[0, 0], [6.1, 0], [6.1, 13.4], [0, 13.4]];
export const courtLines = [
    ...[.46, 5.64].map(x => [[x, 0], [x, 13.4]]),
    ...[.76, 4.72, 8.68, 12.64].map(y => [[0, y], [6.1, y]]),
    [[3.05, 0], [3.05, 4.72]],
    [[3.05, 13.4], [3.05, 8.68]],
];

export const { shots, fps } = rally;
export const lastFrame = shots.at(-1).path.at(-1)[0];
const apex = shots.flatMap(shot => shot.path).reduce((best, sample) => sample[3] > best[3] ? sample : best);
export const posterFrame = apex[0];
const shotAt = frame => shots.findLastIndex(shot => shot.path[0][0] <= frame);

function interpolate(a, b, t) {
    return a.map((value, i) => value + (b[i] - value) * t);
}

export function jointsAt(player, frame) {
    const track = poses[player];
    const i = Math.floor(frame);
    const pose = interpolate(track[i], track[Math.min(i + 1, lastFrame)], frame - i);
    return Array.from({ length: 17 }, (_, j) => pose.slice(j * 3, j * 3 + 3));
}

function shuttleAt(path, frame) {
    const i = path.findIndex(p => p[0] > frame);
    if (i === -1) return path.at(-1).slice(1);
    const a = path[i - 1], b = path[i];
    return interpolate(a, b, (frame - a[0]) / (b[0] - a[0])).slice(1);
}

export function drawCourt(canvas, frame, angle) {
    const ctx = canvas.getContext('2d');
    const css = getComputedStyle(canvas);
    const color = name => css.getPropertyValue('--' + name);
    const ink = color('ink');
    const floor = color('bg');
    const orange = color('orange');
    const c = Math.cos(angle), s = Math.sin(angle);
    const height = 450;
    ctx.setTransform(canvas.width / 580, 0, 0, canvas.height / height, 0, 0);
    ctx.clearRect(0, 0, 580, height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Rotate around the centre of the court. Coordinates are metres, z points up.
    const depth = ([x, y]) => (x - 3.05) * c + (y - 6.7) * s;
    // Frame the tallest lift even when the far baseline turns toward the camera.
    const top = apex[3] * .86 - depth(apex.slice(1)) * .51;
    const scale = Math.min(36, (height * .65 - 36) / top);
    const project = ([x, y, z = 0]) => [
        290 + scale * ((x - 3.05) * s - (y - 6.7) * c),
        height * 0.65 + scale * (depth([x, y]) * 0.51 - z * 0.86),
    ];

    function line(points, width, stroke = ink, alpha = 1, fill) {
        ctx.beginPath();
        for (const point of points) ctx.lineTo(...project(point));
        ctx.globalAlpha = alpha;
        if (fill) {
            ctx.fillStyle = fill;
            ctx.fill();
        }
        ctx.lineWidth = width;
        ctx.strokeStyle = stroke;
        ctx.stroke();
        ctx.globalAlpha = 1;
    }

    function dot(point, radius, fill, alpha = 1) {
        ctx.beginPath();
        ctx.arc(...project(point), radius, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    const perimeter = [...courtCorners, courtCorners[0]];
    for (let i = 5; i > 0; i--) line(perimeter.map(p => [...p, -i / 22]), 1.8, ink, 0.8);
    line(perimeter, 2, ink, 1, floor);
    for (const markings of courtLines) line(markings, 1.4);

    function net() {
        for (let i = 0; i <= 50; i++) line([[i * .122, 6.7, .79], [i * .122, 6.7, 1.55]], .7, ink, .65);
        for (let i = 0; i <= 7; i++) {
            const z = 1.55 - i * .108;
            line([[0, 6.7, z], [6.1, 6.7, z]], i ? .7 : 2.6, ink, i ? .65 : 1);
        }
        for (const x of [0, 6.1]) {
            line([[x, 6.7], [x, 6.7, 1.55]], 3);
            dot([x, 6.7], 3.5, ink);
        }
    }

    function player(joints) {
        for (const indices of bones) {
            line(indices.map(i => joints[i].slice(0, 2)), 5, ink, .085);
        }
        for (const indices of bones) line(indices.map(i => joints[i]), 4.4);
        for (const i of [0, 2, 5, 8, 12, 15]) {
            dot(joints[i], 3.6, ink);
            dot(joints[i], 1.4, floor);
        }
        dot(joints[10], 6.3, ink);

        // The export tracks joints, not rackets. Illustrate the racket along
        // the right forearm and point it toward the shuttle at contact.
        const wrist = joints[16];
        const contact = shots.find(({ path }) =>
            Math.abs(path[0][0] - frame) < 5 && (path[0][2] > 6.7) === (wrist[1] > 6.7)
        )?.path[0];
        const arm = wrist.map((v, i) => v - joints[15][i]);
        const direction = contact
            ? interpolate(arm, wrist.map((v, i) => contact[i + 1] - v), 1 - Math.abs(contact[0] - frame) / 5)
            : arm;
        const length = Math.hypot(...direction) || 1;
        const head = wrist.map((v, i) => v + .54 * direction[i] / length);
        const [x, y] = project(head);
        const [wx, wy] = project(wrist);
        const rotation = Math.atan2(y - wy, x - wx);
        line([wrist, head], 1.7);
        ctx.beginPath();
        ctx.ellipse(x, y, 5.2, 3.9, rotation, 0, 2 * Math.PI);
        ctx.fillStyle = floor;
        ctx.fill();
        ctx.stroke();
    }

    const layers = [{ distance: 0, draw: net }];
    for (const playerIndex of poses.keys()) {
        const joints = jointsAt(playerIndex, frame);
        layers.push({ distance: depth(joints[0]), draw: () => player(joints) });
    }
    layers.sort((a, b) => a.distance - b.distance).forEach(layer => layer.draw());

    const { path } = shots[shotAt(frame)];
    const shuttle = shuttleAt(path, frame);
    const ground = shuttle.slice(0, 2);
    ctx.setLineDash([3, 5]);
    line([shuttle, ground], 1.3, orange, .9);
    dot(ground, 3.5, orange);
    ctx.setLineDash([5, 5]);
    line([shuttle, ...path.filter(p => p[0] > frame).map(p => p.slice(1))], 2.2, orange);
    ctx.setLineDash([]);
    line([...path.filter(p => p[0] <= frame).map(p => p.slice(1)), shuttle], 3, orange);
    dot(shuttle, 13, orange, .16);
    dot(shuttle, 6.6, orange);

    const [x, y] = project(shuttle);
    const left = x > 445;
    ctx.textAlign = left ? 'right' : 'left';
    ctx.font = '500 17px ' + color('mono');
    ctx.fillStyle = ink;
    const label = '≈ ' + shuttle[2].toFixed(2) + ' m';
    const labelX = x + (left ? -15 : 15);
    const labelY = y < 27 ? y + 22 : y - 12;
    ctx.strokeStyle = floor;
    ctx.lineWidth = 5;
    ctx.strokeText(label, labelX, labelY);
    ctx.fillText(label, labelX, labelY);
}
