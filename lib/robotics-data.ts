export interface GradeTrack {
  id: 'g3-5' | 'g6-8' | 'g9-10' | 'g11-12';
  gradeLabel: string;
  title: string;
  focus: string;
  hardwareKit: string;
  codingLanguage: string;
  capstoneProject: string;
  learningOutcomes: string[];
  schematicNodes: Array<{ label: string; role: string }>;
}

export const GRADE_TRACKS: GradeTrack[] = [
  {
    id: 'g3-5',
    gradeLabel: 'Grades 3–5',
    title: 'Foundations: Circuits, Mechanics & Visual Coding',
    focus:
      'Students discover how electricity, switches, motors, and block-based logic work through safe, solder-free snap kits.',
    hardwareKit: 'DC Motors, LED Arrays, Buzzers, Breadboards & Simple Gear Kits',
    codingLanguage: 'Blockly / Scratch Visual Logic',
    capstoneProject: 'Smart Traffic Signal & Automated Night Lamp',
    learningOutcomes: [
      'Understand open and closed circuits safely with low-voltage 5V kits',
      'Build simple gear trains and motorized mechanical models',
      'Learn step-by-step logical sequencing and cause-and-effect thinking',
    ],
    schematicNodes: [
      { label: '5V Battery Pack', role: 'Safe low-voltage power' },
      { label: 'Light Sensor (LDR)', role: 'Detects room brightness' },
      { label: 'Logic Controller', role: 'Visual block rules' },
      { label: 'LED & Buzzer Output', role: 'Automated signal trigger' },
    ],
  },
  {
    id: 'g6-8',
    gradeLabel: 'Grades 6–8',
    title: 'Sensors, Microcontrollers & Autonomous Rovers',
    focus:
      'Middle-school learners wire ultrasonic, infrared, and temperature sensors to microcontrollers and write real control logic.',
    hardwareKit: 'Arduino Uno / Nano, Ultrasonic & IR Sensors, Servo Motors, Rover Chassis',
    codingLanguage: 'C / C++ (Arduino IDE) & Structured Flowcharts',
    capstoneProject: 'Obstacle-Avoiding Rover & Smart Classroom Irrigation System',
    learningOutcomes: [
      'Interface digital and analog sensors with microcontroller pins',
      'Program autonomous decision loops (if-else distance thresholds)',
      'Collaborate in teams of three to debug wiring and sensor calibration',
    ],
    schematicNodes: [
      { label: 'Ultrasonic Sonar', role: 'Measures distance in cm' },
      { label: 'Arduino MCU', role: 'Processes sensor input' },
      { label: 'Motor Driver (L298N)', role: 'Controls wheel speed' },
      { label: '2WD Rover Chassis', role: 'Steers around obstacles' },
    ],
  },
  {
    id: 'g9-10',
    gradeLabel: 'Grades 9–10',
    title: 'IoT Automation, PID Robotics & Robotic Arms',
    focus:
      'High-school students build Wi-Fi-connected IoT telemetry devices, high-speed line followers, and multi-axis robotic manipulators.',
    hardwareKit: 'ESP32 Wi-Fi Boards, 5-Channel IR Arrays, Multi-Servo Robotic Arms',
    codingLanguage: 'Embedded C++ & Python Basics',
    capstoneProject: 'Competition Line-Follower Bot & IoT Weather Telemetry Node',
    learningOutcomes: [
      'Build connected IoT dashboards transmitting real-time sensor logs',
      'Calibrate multi-servo inverse kinematics on desktop robotic arms',
      'Prepare prototypes for regional and national STEM robotics competitions',
    ],
    schematicNodes: [
      { label: '5-Channel IR Array', role: 'Reads track contrast' },
      { label: 'ESP32 Dual-Core', role: 'Runs PID & Wi-Fi telemetry' },
      { label: 'Servo Gripper Arm', role: 'Picks and places objects' },
      { label: 'Live Telemetry App', role: 'Displays battery & speed' },
    ],
  },
  {
    id: 'g11-12',
    gradeLabel: 'Grades 11–12',
    title: 'Applied AI, Computer Vision & Edge Robotics',
    focus:
      'Senior students train practical machine learning models, run real-time camera object detection, and integrate voice/vision AI with robotics.',
    hardwareKit: 'Raspberry Pi / Edge AI Compute, USB HD Cameras, LiDAR / IMU Modules',
    codingLanguage: 'Python, OpenCV & Applied Machine Learning',
    capstoneProject: 'AI Vision Waste-Sorting Arm & Voice-Guided Campus Assistant',
    learningOutcomes: [
      'Understand image classification, neural networks, and model training datasets',
      'Connect Python computer-vision pipelines to physical motor actuators',
      'Document real engineering portfolios suitable for university applications',
    ],
    schematicNodes: [
      { label: 'HD Vision Camera', role: 'Captures live object frames' },
      { label: 'Edge AI Compute', role: 'Runs Python vision model' },
      { label: 'Classification Logic', role: 'Identifies material type' },
      { label: 'Sorting Actuator', role: 'Directs item into bin' },
    ],
  },
];

export const SCHOOL_ROLLOUT_STEPS = [
  {
    step: '01',
    title: 'Classroom Space Audit',
    description:
      'We inspect an existing 400–600 sq. ft. classroom and design bench, power, storage, and arena layout plans.',
    timeline: 'Week 1',
  },
  {
    step: '02',
    title: 'Lab Furniture & Kits Installed',
    description:
      'Workbenches, labeled student kit bins, robotic arms, AI workstations, and safety tools are delivered and tested.',
    timeline: 'Weeks 2–3',
  },
  {
    step: '03',
    title: 'Dedicated Trainer Deployed',
    description:
      'Our vetted AI & Robotics trainer joins your campus timetable, teaching hands-on periods across grades.',
    timeline: 'Week 4',
  },
  {
    step: '04',
    title: 'Assessments & STEM Showcase',
    description:
      'Term-wise student project rubrics, annual parent exhibition, and national robotics competition mentoring.',
    timeline: 'Ongoing',
  },
];

export const ROBOTICS_FAQS = [
  {
    question: 'Does our school need to hire its own robotics teacher separately?',
    answer:
      'No. Tejas Fort Tech provides trained, background-verified AI and Robotics trainers who handle all practical instruction, lesson planning, kit maintenance, and student evaluations, either full-time on campus or on scheduled weekly teaching days.',
  },
  {
    question: 'How much classroom space is needed to set up an AI & Robotics Lab?',
    answer:
      'A standard school classroom of 400 to 600 square feet comfortably fits 10 student workbenches (accommodating 30 students in teams of 3), trainer desk, kit storage cabinets, and a robot testing mat.',
  },
  {
    question: 'Is the curriculum aligned with CBSE, ICSE, and NEP 2020 guidelines?',
    answer:
      'Yes. Our Grades 3–12 syllabus aligns directly with NEP 2020 experiential STEM goals, CBSE AI/Coding skill modules, and Atal Tinkering Lab (ATL) project benchmarks.',
  },
  {
    question: 'What happens if components or sensors get damaged during student practice?',
    answer:
      'Our annual lab maintenance plan covers component spares, kit calibration, and trainer backup support so scheduled student periods are never interrupted.',
  },
  {
    question: 'Can we start with trainers and kits before committing to full furniture renovation?',
    answer:
      'Yes. Schools can choose either a complete turnkey lab build (furniture + kits + trainers) or a modular starter setup using existing classroom tables paired with our portable kit bins and certified trainer.',
  },
];
