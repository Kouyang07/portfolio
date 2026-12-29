export const notableProjects = [
    {
        id: "mintonix",
        name: "Mintonix",
        type: "Computer Vision · U-M Fuel Jumpstart Award",
        date: "March 2024",
        tech: ["PyTorch", "YOLO11", "MotionBERT", "TrackNetV5", "OpenCV", "TensorRT", "CoreML", "Next.js", "Backblaze B2"],
        image: "/projects/bplfmv.png",
        summary:
            "3D reconstruction for badminton from broadcast, phone and multi-angle video: rallies, 3D player pose, shuttle flights and per-shot analytics, live at mintonix.io.",
        highlights: [
            "Built Dyno to run broadcast, phone & multi-angle video on rented RTX 5090s & Macs: 100+ pro matches, 125+ hours",
            "Split rallies via TrackNetV5 tracking (98.29%) & VLM scoreboard reads; synced multi-angle video by audio & shuttle rays",
            "Found contacts with no labels via sparse switching (Ozay et al.) & 3D change-point search, reaching 0.90 F1",
            "Fit drag-and-gravity 3D flights for speed, apex & net clearance, classifying 11 shot types at 81% vs. 75% BST",
            "Launched mintonix.io with per-shot 3D replays, cutting viewing time 68% (1:25:20 to 27:29)",
        ],
        externalUrl: "https://mintonix.io",
        details: [
            {
                title: "Overview",
                body: "Mintonix turns badminton video into 3D: it finds every rally, lifts both players and the shuttle into court coordinates, splits each rally into individual shots and serves the result as per-shot 3D replays and analytics. It won a U-M Fuel Jumpstart Award.",
            },
            {
                title: "Infrastructure & input",
                body: "I built Dyno to run broadcast, phone and multi-angle video on rented RTX 5090s and Macs, covering 100+ professional matches and 125+ hours of footage. Dyno logs every run to Backblaze B2 and destroys idle machines, keeping GPU spend traceable and low. BWF scrapes run on GitHub Actions with presigned uploads, and video is served from a Backblaze CDN on Cloudflare.",
            },
            {
                title: "Court calibration",
                body: "I calibrate cameras from VLM-named court landmarks, reaching 3.1 px error on broadcast and 3.7 px on phone video, after a first 81x speedup of Farin et al.'s court-model calibration.",
            },
            {
                title: "Rallies",
                body: "Rallies are split using TrackNetV5 shuttle tracking (98.29%) together with VLM scoreboard reads. Multi-angle video is synced by audio and by shuttle rays.",
            },
            {
                title: "Players",
                body: "Player pose is lifted to 3D with YOLO11 and MotionBERT. VLM airborne checks and multi-view triangulation fix the ~1 m errors that jump smashes otherwise cause.",
            },
            {
                title: "Hits",
                body: "Racket-shuttle contacts are found with no labels, using sparse switching (after Ozay et al.) and a 3D change-point search, reaching 0.90 F1. A 3D optimizer then locates each contact point, yielding per-shot speed and height.",
            },
            {
                title: "Shuttle & shots",
                body: "Each shot is fit as a drag-and-gravity 3D flight for speed, apex and net clearance, and a gradient-boosted classifier labels 11 shot types at 81% against 75% for BST.",
            },
            {
                title: "Product",
                body: "mintonix.io ships per-shot 3D replays showing each shot's speed, height, net clearance and landing location, cutting viewing time 68% (1:25:20 to 27:29). Shot-pattern analytics (common responses, rally-ending rates) are shown only at 8+ occurrences for reliability.",
            },
        ],
    },
    {
        id: "frc",
        name: "FRC Team 2872 & FTC Team 26427",
        type: "Robotics · Lead Programmer & Captain",
        date: "November 2022 – June 2026",
        tech: ["Java", "WPILib", "AdvantageKit", "PathPlanner", "Sleipnir", "PhotonVision", "Orange Pi 5"],
        image: "/projects/robotics.png",
        summary:
            "Led programming for 4 FRC seasons and the founding FTC season: on-robot vision, driverless pickup, shot optimization and a graph-based state machine.",
        highlights: [
            "Developed 6D AprilTag localization & game-piece recognition on Arducam OV9281 & Orange Pi 5, enabling fully autonomous play",
            "Clustered field-projected detections with DBSCAN & EMA tracking (8-frame miss tolerance), enabling driverless pickup",
            "Solved min-flight-time shots in Sleipnir (RK4, entry-angle limits) into a 146-entry table, enabling real-time aiming",
            "Designed a 22-state graph state machine with BFS routing, coordinating three mechanisms without collisions",
        ],
        externalUrl: "https://github.com/WheatleyRobotics/",
        details: [
            {
                title: "Overview",
                body: "I led programming for FRC Team 2872 for 4 seasons and for the founding season of FTC Team 26427. Awards: Dean's List Semifinalist 2025, Innovation in Control 2025, Creativity 2026, Regional 1st Place 2023 and Quality 2023.",
            },
            {
                title: "Vision & localization",
                body: "I developed 6D AprilTag localization and game-piece recognition on an Arducam OV9281 and Orange Pi 5, enabling fully autonomous play.",
            },
            {
                title: "Driverless pickup",
                body: "Detections are projected to the field with a pinhole model, clustered with DBSCAN and tracked with EMA centroids (8-frame miss tolerance). Clusters are scored by ball count against distance across 3 field zones, so the robot picks the best pickup target. A simulated camera (640x480, 63° FOV, pixel noise, 2–40% dropout) let us test pickup without the robot.",
            },
            {
                title: "Shooting on the move",
                body: "I wrote a trajectory vector generator with nonlinear-drag shot solving and velocity correction. Min-flight-time shots are solved in Sleipnir (RK4, entry-angle limits) into a 146-entry lookup table for real-time aiming, and a drag model fit to real flywheel exit speeds calibrates the solver to the real robot.",
            },
            {
                title: "Graph-based state machine",
                body: "I designed a 22-state graph state machine with BFS routing, coordinating three mechanisms without collisions.",
            },
            {
                title: "Autos & FTC",
                body: "A dashboard auto builder (up to 4 scores, elevator pre-raised by path time) lets the team change autos without code. On FTC I programmed Limelight auto-align, odometry auto-aim and distance-fit RPM and hood angle for auto-aimed shots across distances.",
            },
            {
                title: "Cyberbot",
                body: "I launched Cyberbot, a Java Discord bot on Cloudflare R2 that merges pit and match scouting with Statbotics EPA and The Blue Alliance data.",
            },
        ],
    },
    {
        id: "drvn",
        name: "DRVN",
        type: "Sports Logging & Journaling App",
        date: "April 2024",
        tech: ["React Native", "Expo", "TypeScript", "Supabase", "OpenCV", "Backblaze"],
        image: "/projects/drvn.jpg",
        imageFit: "contain",
        summary:
            "An iOS and Android app for athlete logging and journaling, with LLM weakness analysis, goal planning and graph-based friend suggestions.",
        highlights: [
            "Shipped an iOS/Android app to Cornell players & former national-team athletes, who have recorded 131 logs",
            "Built LLM weakness analysis & goal planning plus graph-based friend suggestions",
        ],
        details: [
            {
                title: "Overview",
                body: "DRVN is an iOS and Android app for athletes to log training and get structured feedback. It is used by Cornell players and former national-team athletes, who have recorded 131 logs so far.",
            },
            {
                title: "LLM weakness analysis & goal planning",
                body: "I built an LLM pipeline that turns an athlete's logs into weakness analysis and goal planning, with prompts, context and post-processing kept separate so each can change without rewriting the app.",
            },
            {
                title: "Graph-based friend suggestions",
                body: "Friend suggestions come from graph connectivity between athletes rather than popularity ranking.",
            },
            {
                title: "Release pipeline",
                body: "A CI/CD pipeline handles over-the-air updates and automatic builds for the Expo app.",
            },
        ],
    },
    {
        id: "fractal",
        name: "Fractal",
        type: "Internal Dev Tool",
        date: "2026",
        tech: ["Next.js", "Tailwind CSS", "Radix UI"],
        summary:
            "A staged agentic development workspace, from idea to monitoring, where an agent clarifies intent before a coding agent builds.",
        highlights: [
            "Built an internal staged workspace (idea to monitoring) where an agent clarifies intent before a coding agent builds",
        ],
        externalUrl: "https://github.com/Kouyang07/fractal",
        details: [
            {
                title: "Overview",
                body: "Fractal is an internal workspace that takes a feature through stages from idea to monitoring. An agent first clarifies intent with me, and only then does a coding agent build it.",
            },
        ],
    },
];

export function getProjectById(id) {
    return notableProjects.find((project) => project.id === id) ?? null;
}

export function getAllProjectIds() {
    return notableProjects.map((project) => project.id);
}
