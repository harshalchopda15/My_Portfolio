import { Brain, Code2, Bot, Globe, Cpu } from "lucide-react";

export type Project = {
  id: string;
  title: string;
  type: "Team Project" | "Personal Project" | "In Progress";
  tagline: string;
  tech: string[];
  overview: string;
  myContribution: string[];
  teamContribution?: string[];
  highlights: string[];
  challenges: string[];
  links: { github: string; demo: string };
  extra?: { label: string; body: string }[];
};

export const skillGroups = [
  {
    title: "Machine Learning & Computer Vision",
    icon: Brain,
    items: ["YOLOv8", "OpenCV", "Scikit-Learn", "NumPy", "Pandas"],
    accent: "electric",
    span: "md:col-span-2",
  },
  {
    title: "Programming Languages",
    icon: Code2,
    items: ["Python", "C++", "C", "JavaScript"],
    accent: "cyber",
    span: "md:col-span-2",
  },
  {
    title: "Robotics & Embedded",
    icon: Bot,
    items: ["ROS2", "ESP32", "IoT Integration"],
    accent: "electric",
    span: "",
  },
  {
    title: "Web Development",
    icon: Globe,
    items: ["React.js", "Node.js", "Express.js", "MongoDB"],
    accent: "cyber",
    span: "",
  },
  {
    title: "Core Concepts",
    icon: Cpu,
    items: [
      "Object Detection",
      "Computer Vision",
      "Machine Learning",
      "Data Structures & Algorithms",
      "OOP",
    ],
    accent: "electric",
    span: "md:col-span-2",
  },
];

export const projects: Project[] = [

  {
    id: "adas",
    title: "ADAS Feature Development & ROS2 Integration",
    type: "Team Project",
    tagline: "Advanced Driver Assistance features on a ROS2 stack for an autonomous vehicle.",
    tech: ["ROS2", "C++", "Python", "AEB", "ACC", "LKA"],
    overview:
      "This project involved engineering a modular Advanced Driver Assistance System (ADAS) on a ROS2 architecture, built specifically for an autonomous vehicle competing in aBAJA SAEINDIA 2025. The system was designed with a strict decoupling of perception, decision-making, and actuation layers to ensure high reliability and fault isolation. By leveraging C++ and Python nodes communicating over ROS2 topics, we successfully deployed and integrated critical safety features—like Adaptive Cruise Control and Automatic Emergency Braking—achieving the low-latency processing required to go from raw sensor input to physical vehicle actuation in real-time.",
    myContribution: [
      "Served on the Software Integration Team to merge perception, decision-making, and actuation nodes into the vehicle's ROS2 stack.",
      "Conducted testing and validation for ADAS features, heavily focusing on the Adaptive Cruise Control (ACC) subsystem.",
      "Debugged runtime issues to bridge simulation behavior with actual on-vehicle physical performance."
    ],
    highlights: [
      "ROS2 node architecture with separated perception / decision / actuation",
      "Adaptive Cruise Control, Automatic Emergency Braking, Lane Keep Assist",
      "C++ and Python nodes communicating over ROS2 topics and services",
    ],
    challenges: [
      "Coordinating changes across a team working on different subsystems",
      "Bridging simulation behavior with on-vehicle behavior during integration",
    ],
    links: {},
    extra: [
      {
        label: "Competition Connection",
        body: "Contributed to Team Abhyuday Racing for aBAJA SAEINDIA 2025. The team achieved AIR 5 overall and AIR 1 in the ACC Dynamic Event.",
      },
    ],
  },
  {
    id: "cropai",
    title: "Crop.AI",
    type: "Personal Project",
    tagline: "Agricultural anomaly and tomato disease detection using a YOLOv8 model.",
    tech: ["YOLOv8", "OpenCV", "Python"],
    overview:
      "An ML/CV project focused on agricultural anomaly detection. A YOLOv8 model was trained on 10 semantic classes covering tomato plant disease detection.",
    myContribution: [
      "End-to-end ownership: dataset preparation, training, validation, and inference testing",
    ],
    highlights: [
      "YOLOv8 trained on 10 semantic classes for agricultural anomalies",
      "Training on Google Colab using a Tesla T4 GPU",
      "Data augmentation and checkpoint management during training",
    ],
    challenges: [
      "Balancing class distributions across 10 categories",
    ],
    links: { github: "https://github.com/harshalchopda15/Crop.AI.git", demo: "#" },
    extra: [
      {
        label: "Machine Learning Work",
        body: "Dataset preparation, YOLOv8 model training on Tesla T4, validation runs, and an inference pipeline with checkpoint management and data augmentation.",
      },
    ],
  },
  {
    id: "doorbell",
    title: "IoT Smart Doorbell & Cloud Monitoring",
    type: "Personal Project",
    tagline: "ESP32-based smart doorbell with on-device CV and cloud notifications.",
    tech: ["ESP32", "OpenCV", "C++", "REST", "ImgBB", "Blynk"],
    overview:
      "An embedded / edge computing project combining ESP32 firmware with OpenCV facial recognition and cloud integrations. The device captures events on a hardware interrupt, runs an async HTTP server, and pushes images and notifications to the cloud.",
    myContribution: [
      "ESP32 firmware including async HTTP server and hardware interrupt handling",
      "OpenCV-based facial recognition flow for event filtering",
      "REST integrations with ImgBB (image hosting) and Blynk (mobile notifications)",
      "Fault tolerance and network recovery handling",
    ],
    highlights: [
      "Async HTTP server on ESP32 for low-latency event handling",
      "Hardware interrupt-driven capture path",
      "Edge computing: OpenCV facial recognition close to the sensor",
      "Cloud integrations via ImgBB and Blynk REST APIs",
    ],
    challenges: [
      "Reliable behavior under flaky Wi-Fi: reconnect and recovery logic",
      "Keeping firmware responsive while running networking and recognition together",
    ],
    links: { github: "https://github.com/harshalchopda15/IoT-Biometric-Doorbell.git"},
  },
];

export const achievements = [
  {
    year: "2025",
    title: "aBAJA SAEINDIA 2025",
    role: "Software Integration Team Member",
    description:
      "Responsible for testing, validation and integration of ADAS features as part of the team.",
    results: [
      "AIR 5 — Overall",
      "AIR 1 — ACC Dynamic Event",
      "AIR 4 — Drive By Wire Event",
      "AIR 10 — Virtual Dynamic Event",
    ],
  },
];

export const education = [
  {
    school: "GH Raisoni College of Engineering and Management, Pune",
    degree: "B.Tech, Information Technology",
    detail: "CGPA: 8.25",
    period: "2023 – Present",
  },
  {
    school: "Adarsh Junior College, Chikhli",
    degree: "HSC, Science",
    detail: "70.5%",
    period: "",
  },
  {
    school: "Adarsh Vidyalaya, Chikhli",
    degree: "SSC",
    detail: "90.5%",
    period: "",
  },
];