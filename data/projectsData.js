export const notableProjects = [
    {
        id: "drvn",
        name: "DRVN",
        type: "Application",
        date: "April 2024",
        tech: ["Expo", "TypeScript", "Supabase", "Backblaze"],
        image: "/projects/drvn.jpg",
        imageFit: "contain",
        summary:
            "A mobile application for athletes that uses a custom LLM pipeline to analyze weaknesses and plan goals, with social discovery powered by graph connectivity.",
        highlights: [
            "Built custom LLM pipeline for athlete weakness analysis & goal planning",
            "Created custom friend suggestion algorithm based on graph connectivity",
            "Set up CI/CD pipeline for OTA and automatic builds",
        ],
        details: [
            {
                title: "Overview",
                body: "DRVN is an Expo-based mobile application designed for athletes who want structured feedback and a clearer path from performance data to actionable goals. The product combines AI analysis, social discovery, and a production-minded mobile release pipeline.",
            },
            {
                title: "LLM pipeline for weakness analysis & goal planning",
                body: "I built a custom LLM pipeline that turns athlete signals into weakness analysis and goal planning outputs. The system is structured so prompts, context, and post-processing can evolve without rewriting the full app surface—keeping analysis useful while remaining maintainable as models and product needs change.",
            },
            {
                title: "Graph-based friend suggestions",
                body: "Social discovery is driven by a custom friend suggestion algorithm based on graph connectivity. Instead of shallow popularity ranking, the approach models relationships and shared context so recommendations feel relevant to how athletes actually connect.",
            },
            {
                title: "CI/CD for OTA and automatic builds",
                body: "To keep shipping reliable, I set up a CI/CD pipeline for over-the-air updates and automatic builds. That reduced release friction for Expo iterations and made production updates more repeatable across environments.",
            },
        ],
    },
    {
        id: "mintonix",
        name: "Mintonix",
        type: "Research",
        date: "March 2024",
        tech: ["Python", "OpenCV", "MatplotLib", "PyTorch"],
        image: "/projects/bplfmv.png",
        summary:
            "Computer vision research for badminton: SOTA shuttle detection, monocular 3D reconstruction, rally analysis, and an 81× camera calibration speedup.",
        highlights: [
            "Built custom SOTA TrackNet for badminton shuttle detection (98.29 Acc)",
            "Achieved 3d player pose & shuttle reconstruction using monocular video",
            "Engineered custom rally dynamic analysis engine for game state data",
            'Optimized Farin D. et al. "Robust Camera Calibration for Sports Videos using Court Models" by 81x',
        ],
        externalUrl: "https://github.com/Kouyang07/BSAFMV",
        details: [
            {
                title: "Overview",
                body: "Mintonix is a research project focused on extracting high-value game understanding from monocular badminton video. The stack spans detection, 3D reconstruction, rally dynamics, and calibration performance—turning raw footage into structured sports analytics data.",
            },
            {
                title: "SOTA TrackNet shuttle detection",
                body: "I built a custom state-of-the-art TrackNet model for badminton shuttle detection, reaching 98.29 accuracy. Shuttle tracking is especially hard because the object is small, fast, and frequently occluded; the model pipeline was tuned specifically for that domain.",
            },
            {
                title: "Monocular 3D pose & shuttle reconstruction",
                body: "Using monocular video, I achieved 3D player pose and shuttle reconstruction. That means recovering spatially meaningful trajectories and body configurations without multi-camera rigs—critical for practical deployment on standard match footage.",
            },
            {
                title: "Rally dynamic analysis engine",
                body: "I engineered a custom rally dynamics analysis engine that converts detection and reconstruction outputs into game-state data. The goal was not only to see where the shuttle is, but to describe how a rally evolves over time for downstream analysis.",
            },
            {
                title: "Camera calibration optimization",
                body: 'I optimized Farin D. et al. "Robust Camera Calibration for Sports Videos using Court Models" by 81×. Faster, robust calibration unlocked practical iteration on court-aligned reconstruction and made large-scale video processing far more feasible.',
            },
        ],
    },
    {
        id: "burble",
        name: "Burble",
        type: "Ecommerce Website",
        date: "October 2023",
        tech: [
            "Next.js",
            "Java",
            "Spring Boot",
            "Stripe",
            "Mailgun",
            "Framer Motion",
            "Tailwind CSS",
        ],
        image: "/projects/burble-ecommerce.png",
        summary:
            "A full-stack ecommerce experience with a polished Next.js storefront and a Spring Boot backend for orders, payments, and notifications.",
        highlights: [
            "Built a full-stack ecommerce website using Next.js and Tailwind CSS",
            "Deployed Spring Boot based backend for order processing and notifications",
        ],
        externalUrl: "https://www.burble.world/",
        details: [
            {
                title: "Overview",
                body: "Burble is a full-stack ecommerce website for a clothing brand. The frontend prioritizes motion and clean product browsing, while the backend owns order processing, payment integration, and transactional communication.",
            },
            {
                title: "Next.js storefront",
                body: "I built the storefront with Next.js, Tailwind CSS, and Framer Motion. The focus was a fast, visually polished shopping experience—product presentation, responsive layout, and interaction details that still stay performant.",
            },
            {
                title: "Spring Boot order backend",
                body: "On the backend, I deployed a Spring Boot service for order processing and notifications. Stripe handles payments, and Mailgun supports transactional email so customers and operations stay in sync as orders move through the system.",
            },
        ],
    },
    {
        id: "frc",
        name: "FIRST Robotics Competition",
        type: "Robotics",
        date: "November 2022",
        tech: ["Java", "Robotics", "Computer Vision"],
        image: "/projects/robotics.png",
        summary:
            "Competition robotics software spanning holonomic trajectory planning, on-robot vision, shot optimization, and legal state management.",
        highlights: [
            "Created custom physics-constrained holonomic drive train trajectory system that supports all permutation of paths",
            "Enabled 2d positioning of game element using Arducam OV9281 & Orange PI 5 through custom vision processing pipeline",
            "Engineered custom vector based shot trajectory optimizer that supports shoot on the move and customizable shot profile",
            "Implemented graph-based state machine for robot state management to ensure state legality",
        ],
        externalUrl: "https://github.com/WheatleyRobotics/",
        details: [
            {
                title: "Overview",
                body: "For FIRST Robotics Competition, I worked on core robot software systems that couple control theory, computer vision, and safe state management. The software needed to be reliable under match pressure while supporting flexible autonomous and teleop strategies.",
            },
            {
                title: "Physics-constrained holonomic trajectories",
                body: "I created a custom physics-constrained holonomic drivetrain trajectory system that supports all permutations of paths. The planner respects real robot limits so generated paths are not just geometric—they remain executable on the field.",
            },
            {
                title: "Vision pipeline for 2D game-element positioning",
                body: "I enabled 2D positioning of game elements using an Arducam OV9281 and Orange Pi 5 through a custom vision processing pipeline. That closed the loop between perception and control for field-aware robot behavior.",
            },
            {
                title: "Shot trajectory optimizer",
                body: "I engineered a vector-based shot trajectory optimizer with support for shoot-on-the-move and customizable shot profiles. The system lets strategy adapt mid-match without abandoning physics-consistent aiming.",
            },
            {
                title: "Graph-based state machine",
                body: "I implemented a graph-based state machine for robot state management to ensure state legality. By encoding legal transitions explicitly, the robot avoids invalid mode combinations that could break mechanisms or violate intended control flow.",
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
