export const notableProjects = [
    {
        id: 'mintonix',
        name: 'Mintonix',
        type: 'Computer vision · U-M Fuel Jumpstart Award',
        date: 'March 2024',
        tech: ['PyTorch', 'YOLO11', 'MotionBERT', 'TrackNetV5', 'OpenCV', 'TensorRT', 'CoreML', 'Next.js', 'Backblaze B2'],
        caption: 'Explore the Denmark Open semifinal and replay an eight-shot rally in 3D.',
        summary: 'I built Mintonix to turn a badminton broadcast into a searchable match. Explore Viktor Axelsen’s point-winning smash in 3D, then pick another rally by its score.',
        externalUrl: 'https://www.mintonix.io/watch/denmark-open-2025-ms-sf',
        steps: [
            {
                title: 'Find the court and the rallies',
                summary: 'I match the painted lines to a court of known dimensions, read the scoreboard and track the shuttle with TrackNetV5.',
                reason: 'The lines give the camera a real-world scale. The score and shuttle motion tell me when a point is live, so the viewer can skip breaks and avoid counting replays twice.',
                note: 'A vision-language model identifies the court landmarks. When I project the fitted court back onto the image, the error is 3.1 pixels for broadcasts and 3.7 pixels for phone footage. For multiple cameras, I synchronize the sound first and refine the timing using the shuttle’s position in each view.',
            },
            {
                title: 'Reconstruct the players',
                summary: 'YOLO11 locates each player’s joints in the video. MotionBERT estimates their depth across frames, and I place the resulting skeletons on the court.',
                reason: 'Knowing where a player can reach helps locate the next hit. During a jump smash, treating the player’s feet as if they were on the floor can shift the estimate by about a metre.',
                note: 'I flag airborne frames and correct the player’s position through the jump. When several cameras see the same joint, I can use the intersection of their viewing directions to place it in 3D.',
            },
            {
                title: 'Detect each contact',
                summary: 'I look for abrupt changes in the shuttle’s motion and classify each contact as a racket hit, a net touch or a landing.',
                reason: 'The racket can hit the shuttle between video frames. Finding that instant tells me where one shot ends and the next begins, even if the camera missed the impact.',
                note: 'I combine a sparse switching method based on work by Ozay and colleagues with a search for breaks in the fitted 3D flight. The detector reached an F1 score of 0.90 on held-out data without training on hand-labeled contacts.',
            },
            {
                title: 'Fit the shuttle’s 3D flight',
                summary: 'Between each pair of contacts, I fit a path under gravity and air resistance. I compare it with the tracked pixels and the players’ reach.',
                reason: 'A single camera loses depth. Fitting the flight lets me estimate how high a lift climbed, how fast a smash left the racket and how close it came to the net.',
                note: 'I refine the contact positions together with the path. A candidate flight must line up with the video when projected back into the camera. With several angles, I can also fit the path to points triangulated directly from those views.',
            },
            {
                title: 'Identify strokes and patterns',
                summary: 'I use the shuttle’s speed, height and direction to classify each shot, then count how each player responds.',
                reason: 'Axelsen usually answered a lift with a smash. Knowing that helps Shi prepare early. His lift stayed in the air for 2.33 seconds, and Axelsen’s smash reached the floor in just half a second.',
                note: 'My gradient-boosted classifier reached 81% accuracy across 11 shot types, compared with 75% for the BST baseline. I show a pattern only after at least eight examples. The shot viewer reports the model’s probability for each call.',
            },
        ],
    },
    {
        id: 'frc',
        name: 'FRC Team 2872 & FTC Team 26427',
        shortName: 'FIRST Robotics',
        type: 'Robotics · Lead programmer & captain',
        date: 'November 2022 – June 2026',
        tech: ['Java', 'WPILib', 'AdvantageKit', 'PathPlanner', 'Sleipnir', 'PhotonVision', 'Orange Pi 5'],
        image: '/projects/robotics.png',
        imageAlt: 'Team 2872’s competition robot in the workshop',
        caption: 'Four seasons programming the Wheatley CyberCats’ robots, from a cone gripper to a turret that aims on the move.',
        summary: 'I led programming for four seasons with the Wheatley CyberCats. Our robots went from placing a single cone to aiming a turret while driving.',
        externalUrl: 'https://github.com/WheatleyRobotics/',
        seasons: [
            {
                year: 2026,
                game: 'Rebuilt',
                title: 'Whirlpool',
                image: '/projects/frc/rebuilt.webp',
                alt: 'Whirlpool, Team 2872’s 2026 robot with a rotating shooter and a clear hopper full of yellow fuel balls',
                repo: 'Rebuilt',
                result: 'Creativity Award',
                features: [
                    ['Fuel collection', 'The intake pivots down to the floor, where a spinning roller sweeps yellow balls into the hopper. A feedback loop adjusts motor power to keep the roller up to speed when several balls arrive at once.'],
                    ['Route planning', 'My software maps the balls in each camera image onto the field, then ranks nearby groups by size and distance. For example, four balls beat three even if the larger group is two metres farther away.'],
                    ['Shooting on the move', 'When Whirlpool drives right, the ball carries that sideways motion with it. My code subtracts the shooter’s velocity from the target launch velocity, making the turret aim slightly left so the driver can keep moving.'],
                ],
            },
            {
                year: 2025,
                game: 'Reefscape',
                title: 'Orca',
                image: '/projects/frc/orca.webp',
                alt: 'Orca’s tall elevator and transparent intake funnel above red 2872 bumpers',
                repo: 'Reefscape',
                result: 'Innovation in Control Award',
                features: [
                    ['Reef alignment', 'Orca used its cameras to locate itself relative to AprilTags, square markers on the field. Its swerve drive let each wheel steer independently, so Orca could slide sideways to line up with a branch while facing the reef.'],
                    ['Four scoring levels', 'A funnel guided each plastic tube, called coral, into a pivoting dispenser. When the operator chose a level, my code moved the elevator and tilted the dispenser in a sequence that kept both clear of the intake.'],
                    ['Algae pickup', 'A floor roller fed large balls called algae into the gripper. Orca could also pull balls off the reef, where a sustained rise in motor current told the software the gripper had caught one.'],
                    ['Endgame climb', 'A motorized winch lifted Orca off the floor at the end of the match. An 80-amp current limit controlled how hard the motor could pull under the robot’s full weight.'],
                ],
            },
            {
                year: 2024,
                game: 'Crescendo',
                title: 'Staccato',
                image: '/projects/frc/staccato.webp',
                alt: 'Staccato on a stand in the pit with its angled shooter and red 2872 bumpers',
                repo: 'Crescendo',
                features: [
                    ['Automatic pickup', 'A camera tracked the foam ring, called a note, and my code steered Staccato toward it. When a sensor inside the feeder detected the note, the rollers stopped, leaving it ready to shoot.'],
                    ['Vision-guided shots', 'Staccato calculated its distance to the goal from its estimated field position. A motor turned a threaded shaft called a lead screw to tilt the flywheel shooter to the right angle for that distance.'],
                    ['Stage climb', 'The operator controlled the left and right climbing motors with separate joysticks. That let them adjust each side to catch the sloping chain under the stage, then lift Staccato off the floor.'],
                ],
            },
            {
                year: 2023,
                game: 'Charged Up',
                title: 'Skeeter',
                image: '/projects/frc/skeeter.webp',
                alt: 'Skeeter’s extended arm and red claw above its blue 2872 bumpers',
                repo: 'ChargedUp',
                result: 'Regional finalist · Quality Award',
                features: [
                    ['Six-motor tank drive', 'On each side of Skeeter, two Falcon motors followed a third motor’s commands. Driving both sides forward powered the robot up the ramp. Reversing one side let it turn in place.'],
                    ['Cone and cube placement', 'A pneumatic claw used compressed air to grip cones and cubes. To place a cone on the highest peg, my code waited for position sensors on both the arm and elevator to confirm they were in place before releasing it.'],
                    ['Automatic balancing', 'A navX sensor measured Skeeter’s tilt on the rocking platform. The steeper the tilt, the faster Skeeter drove to shift its weight. As the platform approached level, the robot slowed down.'],
                ],
            },
        ],
        details: [
            {
                title: 'FTC Team 26427',
                paragraphs: [
                    'I led programming for Team 26427’s first season in the FIRST Tech Challenge. I used a Limelight camera to align the robot and odometry to keep track of the direction to the target. I fit flywheel speed and hood angle to shooting distance so the driver could aim from different positions.',
                ],
            },
            {
                title: 'Scouting between matches',
                paragraphs: [
                    'I built Cyberbot, a Java Discord bot, to bring the scouting team’s pit notes and match observations together with Statbotics EPA and The Blue Alliance data. The team could look up a robot’s capabilities alongside its match history in the same conversation.',
                ],
            },
        ],
    },
    {
        id: 'drvn',
        name: 'DRVN',
        type: 'Mobile development · Sports journaling',
        date: 'April 2024',
        tech: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'OpenCV', 'Backblaze'],
        image: '/projects/drvn.jpg',
        imageAlt: 'DRVN screens for entering a training session, reviewing trends and sharing a log with friends',
        caption: 'An iOS and Android training journal that turns athletes’ reflections into practice goals.',
        summary: 'I built DRVN so athletes could record what happened at practice, see which problems kept coming back and decide what to work on next.',
        details: [
            {
                title: 'What to remember after practice',
                paragraphs: [
                    '“My backhand kept floating long” is a useful note to have before the next session. A week later, it helps to know whether that happened during drills, a match or a lesson with a coach.',
                    'In DRVN, athletes can tag the type of session and the techniques they worked on, rate effort and enjoyment separately, and write a longer reflection. The tags make sessions comparable. The reflection captures the specific thing the athlete felt or observed.',
                ],
            },
            {
                title: 'Turning observations into a goal',
                paragraphs: [
                    'A single entry gives a snapshot. Several entries can show a pattern. I built a language-model workflow that reads training logs, identifies recurring weaknesses and helps the athlete plan goals.',
                    'For example, if several entries mention missing long on the backhand, a useful practice goal would be to track depth during the next backhand drill. The athlete can then write down what changed and compare it with earlier sessions.',
                    'I kept the code that gathers journal entries separate from the prompts and the code that formats the result. That lets me change the feedback an athlete sees without changing how they log a session.',
                ],
            },
            {
                title: 'Finding training partners',
                paragraphs: [
                    'Athletes can share a session with their circle and give each other props. I used the connections between athletes to suggest friends. A player connected to someone you already train with can surface even with a small following.',
                ],
            },
            {
                title: 'Getting updates onto two platforms',
                paragraphs: [
                    'I shipped the app on iOS and Android with React Native and Expo. My release pipeline handles automatic builds and over-the-air updates, so compatible changes can reach both platforms between store releases.',
                    'Players at Cornell and former national-team athletes are among the people who have used DRVN. Together, users have recorded 131 training logs.',
                ],
            },
        ],
    },
    {
        id: 'fractal',
        name: 'Fractal',
        image: '/projects/fractal.png',
        imageAlt: 'Fractal board with 20 ideas across five stages from Idea to Monitoring. Two cards need attention.',
        type: 'Developer tools',
        date: '2026',
        tech: ['Next.js', 'Tailwind CSS', 'Radix UI'],
        caption: 'A local workspace where I can refine a feature with one agent and hand the design to a coding agent.',
        summary: 'I built Fractal to keep a feature’s original intent, design decisions, code changes and release plan together as it moves between me and different AI agents.',
        externalUrl: 'https://github.com/Kouyang07/fractal',
        details: [
            {
                title: 'What does “done” mean?',
                paragraphs: [
                    'Take a request like “let me export a training log.” It leaves a few questions open. Is the export for one session or an entire season? Does it include private reflections? Is the reader a coach or another app?',
                    'Fractal starts with a conversation about the idea. An agent asks questions and records the answers in a document I can review. I can accept it, put it aside or reject it. Accepting an idea gives the design agent a concrete starting point.',
                ],
            },
            {
                title: 'Passing a design to the coding agent',
                paragraphs: [
                    'I split the workflow into five stages. Each produces a document that the next stage can read. The idea becomes a design, the design leads to an implementation report, and that report informs the shipping and monitoring plans.',
                    'The coding agent works from the approved design. Fractal streams its activity into the workspace and saves the run locally. If I come back later, I can compare what the agent did with the version of the design it received.',
                ],
            },
            {
                title: 'Keeping a reliable local record',
                paragraphs: [
                    'I store each feature in its own directory, with separate files for conversations, decisions and agent runs. During a busy run, activity events can arrive faster than the filesystem needs to record them. I batch updates over 250-millisecond intervals and serialize writes per run so an older update can’t overwrite a newer one.',
                ],
            },
            {
                title: 'Following a feature after release',
                paragraphs: [
                    'I can approve a shipping plan and leave the feature there until it actually ships. Marking it shipped creates a monitoring plan. Fractal can then check logs or run commands at intervals and save the latest result. I can extend the observation period or close the feature when I’m satisfied.',
                ],
            },
        ],
    },
];

export function getProjectById(id) {
    return notableProjects.find(project => project.id === id) ?? null;
}

export function getAllProjectIds() {
    return notableProjects.map(project => project.id);
}
