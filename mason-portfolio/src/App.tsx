import { useMemo, useState } from "react";

type Page = "home" | "about" | "projects" | "skills" | "contact";

type Project = {
  title: string;
  role: string;
  period: string;
  image: string;
  summary: string;
  bullets: string[];
  stack: string[];
  github?: string;
  video?: string;
};

export default function PortfolioWebsite() {
  const [page, setPage] = useState<Page>("home");

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ] as const;

  const skills = useMemo(
    () => ({
      "CAD & Hardware": [
        "SolidWorks",
        "Minimal PCB Design",
        "Embedded Systems (ESP32, MTCH6301)",
        "Tolerance Analysis",
        "Rapid Prototyping",
        "FPGA Design",
        "NVIDIA Jetson Orin Nano",
      ],
      Tools: ["Microsoft Office Suite", "Google Suite", "Git", "GitHub"],
      Languages: ["C++", "Python", "SQL", "R"],
      "Libraries & Frameworks": [
        "TensorFlow",
        "Matplotlib",
        "NumPy",
        "SciPy",
        "OpenCV",
        "Scikit-Learn",
        "Pandas",
        "PyTorch",
        "Hugging Face",
        "TensorRT",
        "CUDA",
        "ONNX",
      ],
      Certifications: [
        "SolidWorks Mechanical Associates",
        "Python",
        "TensorFlow",
        "Machine Learning Models",
        "Deep Learning",
      ],
    }),
    []
  );

  const projects = useMemo<Project[]>(
    () => [
      {
        title: "Jetson Edge Vision Pipeline",
        role: "Edge AI / Computer Vision Engineer",
        period: "May 2026 – August 2026",
        image: "/images/jetson.jpg",
        summary:
          "Developed and optimized a real-time object detection pipeline on an NVIDIA Jetson Orin Nano using YOLOv8, TensorRT, CUDA, and OpenCV, achieving approximately 30 FPS with INT8 inference on embedded hardware.",
        bullets: [
          "Deployed a YOLOv8n object detection model on an NVIDIA Jetson Orin Nano for real-time edge inference.",
          "Converted the model through ONNX and optimized TensorRT engines using FP16 and INT8 precision.",
          "Improved end-to-end pipeline performance to approximately 30 FPS through inference and post-processing optimization.",
          "Built a real-time USB camera pipeline using OpenCV and GStreamer.",
          "Profiled inference latency, power consumption, and thermals to evaluate embedded deployment performance.",
        ],
        stack: [
          "Python",
          "Jetson Orin Nano",
          "YOLOv8",
          "TensorRT",
          "CUDA",
          "ONNX",
          "OpenCV",
          "PyCUDA",
          "Edge AI",
        ],
        github: "https://github.com/mtbuffum/jetson-edge-vision-pipeline",
        video: "https://drive.google.com/file/d/1KDJiy1WzHKc1CJWs9nQXt64h87lVQ0z1/view",
      },
      {
        title: "Wobbler Engine CAD Project",
        role: "Mechanical Design Engineer",
        period: "September 2024 – December 2024",
        image: "/images/wobbler.jpg",
        summary:
          "Designed and manufactured a functional wobbler engine through collaborative teamwork, leveraging SolidWorks CAD modeling, machining tools, and tolerance analysis.",
        bullets: [
          "Modeled assemblies and motion in SolidWorks.",
          "Performed tolerance analysis on key moving interfaces.",
          "Fabricated components with lathes and milling machines.",
          "Iteratively refined the design through rapid prototyping and fit-checks.",
        ],
        stack: ["SolidWorks", "Tolerance Analysis", "Manufacturing", "Rapid Prototyping"],
      },
      {
        title: "Biomimetic Skin Capacitive Sensor",
        role: "Research Engineer",
        period: "August 2025 – Present",
        image: "/images/skin.jpeg",
        summary:
          "Developing a human-like artificial skin using silicone/EcoGel composites, conductive wiring, MTCH6301 mutual capacitance sensing, and ESP32 integration for robotic tactile sensing.",
        bullets: [
          "Designed multi-layer skin structures for tactile sensing.",
          "Implemented mutual capacitance sensing circuits.",
          "Integrated the system with ESP32 over I²C.",
          "Improved flexibility and signal stability through iterative prototyping.",
        ],
        stack: ["ESP32", "MTCH6301", "Embedded Systems", "Sensors", "I²C"],
      },
      {
        title: "First Year Engineering Project",
        role: "Electrical Engineer",
        period: "January 2025 – February 2025",
        image: "/images/flood.jpg",
        summary:
          "Created an interactive flood risk exhibit using embedded systems programmed in C++, simulating environmental conditions in real time.",
        bullets: [
          "Designed an embedded interactive exhibit.",
          "Programmed microcontroller logic in C++.",
          "Tested and debugged for reliability and safety.",
          "Worked in a cross-disciplinary team with rapid iteration.",
        ],
        stack: ["C++", "Embedded Systems", "Prototyping", "System Testing"],
      },
      {
        title: "C++ Lion King Game Design",
        role: "Computer Engineer",
        period: "November 2024 – December 2024",
        image: "/images/lion.png",
        summary:
          "Developed a modular, object-oriented C++ game with interactive elements and player behavior analysis.",
        bullets: [
          "Built the game using object-oriented design principles.",
          "Used modular architecture for maintainability.",
          "Analyzed player behavior to refine gameplay.",
          "Improved reliability through debugging and testing.",
        ],
        stack: ["C++", "OOP", "Game Design", "Debugging"],
      },
      {
        title: "ESP32-Based Weight Scale Project",
        role: "Lead Engineer",
        period: "November 2024 – December 2024",
        image: "/images/scale.jpg",
        summary:
          "Engineered a smart scale with ESP32 + HX711 sensors, Python-based analysis, and cloud logging to connect embedded sensing with real-time monitoring.",
        bullets: [
          "Integrated ESP32 and HX711 for precision weight sensing.",
          "Analyzed sensor sensitivity and performance in Python.",
          "Built a housing system for stable operation.",
          "Logged measurements to Google Sheets for monitoring.",
        ],
        stack: ["ESP32", "HX711", "Python", "Sensors", "Cloud Logging"],
      },
      {
        title: "Smart Email Assistant",
        role: "AI/ML Engineer",
        period: "May 2025 – June 2025",
        image: "/images/Email.jfif",
        summary:
          "Built an AI-powered assistant that classifies email intent, analyzes tone, and generates personalized replies using TensorFlow, Keras, Gmail API, and GPT-4.",
        bullets: [
          "Created a modular ML pipeline for email automation.",
          "Built intent classification and sentiment analysis components.",
          "Used a Bidirectional LSTM for improved contextual understanding.",
          "Visualized accuracy and error patterns for iteration.",
        ],
        stack: ["TensorFlow", "Keras", "Gmail API", "OpenAI API", "Matplotlib"],
      },
      {
        title: "NBA Point Calculator",
        role: "ML Engineer",
        period: "January 2025 – February 2025",
        image: "/images/nba.png",
        summary:
          "Created a predictive model using linear regression, NumPy, Pandas, and scikit-learn to forecast NBA player point totals from historical stats.",
        bullets: [
          "Cleaned and engineered player data features.",
          "Built regression models with scikit-learn and NumPy.",
          "Implemented gradient descent from scratch.",
          "Compared model behavior across different implementations.",
        ],
        stack: ["Python", "NumPy", "Pandas", "Scikit-Learn", "Regression"],
      },
      {
        title: "Attention Detection System",
        role: "Computer Vision Engineer",
        period: "January 2026",
        image: "/images/attention.png",
        summary:
          "Developed a real-time attention detection system using computer vision and facial landmark analysis to determine user focus from webcam input. Leveraged facial geometry and Eye Aspect Ratio (EAR) metrics to classify attention states for applications in human-computer interaction.",
        bullets: [
          "Built a real-time pipeline using OpenCV and MediaPipe Face Mesh to extract facial landmarks and track eye movements from live webcam video.",
          "Implemented Eye Aspect Ratio (EAR) calculations to detect blinks and sustained eye closure for attention classification.",
          "Designed modular Python components for video capture, feature extraction, and classification to improve maintainability.",
          "Developed thresholding and temporal smoothing logic to reduce noise and false positives.",
          "Visualized real-time metrics and overlays on video frames for debugging and validation.",
          "Optimized for low-latency performance enabling real-time inference on consumer hardware.",
        ],
        stack: ["Python", "OpenCV", "MediaPipe", "Computer Vision", "Real-Time Systems"],
      },
      {
        title: "Face Recognition System",
        role: "Computer Vision Engineer",
        period: "June 2025 – July 2025",
        image: "/images/face.png",
        summary:
          "Developed a face recognition system using a Siamese CNN with triplet loss, FaceNet fine-tuning, OpenCV video capture, and real-time automation.",
        bullets: [
          "Built a real-time webcam-based verification pipeline.",
          "Fine-tuned FaceNet for robust embeddings.",
          "Visualized embeddings and false positive rates.",
          "Added post-recognition automation for personalized actions.",
        ],
        stack: ["PyTorch", "TensorFlow", "OpenCV", "FaceNet", "Computer Vision"],
      },
      {
        title: "SLAM Handheld Device",
        role: "Computer Engineer",
        period: "January 2026 – April 2026",
        image: "/images/slam.jpeg",
        summary:
          "Developed a real-time visual-inertial SLAM system using monocular vision and IMU fusion for motion estimation and 3D mapping.",
        bullets: [
          "Implemented Shi-Tomasi + Lucas-Kanade feature tracking.",
          "Used Essential matrix estimation and pose recovery with RANSAC.",
          "Fused IMU data with visual estimates using a complementary filter.",
          "Built triangulation, mapping, and visualization modules.",
        ],
        stack: ["Python", "OpenCV", "Sensor Fusion", "IMU", "SLAM"],
      },
      {
        title: "IoT Sensor Dashboard System",
        role: "Embedded Systems Engineer",
        period: "March 2026",
        image: "/images/iot.jpg",
        summary:
          "Designed and deployed a real-time IoT monitoring system using an ESP32, multiple environmental sensors, Wi-Fi streaming, and a ThingSpeak dashboard. Achieved 1st place in the IEEE Design Competition.",
        bullets: [
          "Collected CO, humidity, and pressure data in real time.",
          "Built a live cloud dashboard with dynamic graphs.",
          "Used sampling and averaging to reduce noise.",
          "Validated readings against expected environmental baselines.",
        ],
        stack: ["ESP32", "ThingSpeak", "IoT", "Sensors", "Wi-Fi"],
      },
    ],
    []
  );

  const PageWrapper = ({
    eyebrow,
    title,
    description,
    children,
  }: {
    eyebrow: string;
    title: string;
    description: string;
    children: React.ReactNode;
  }) => (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <div className="mb-10">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-blue-300">{eyebrow}</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{description}</p>
      </div>
      {children}
    </section>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.18),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.12),transparent_25%)]" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <button
            onClick={() => setPage("home")}
            className="text-left text-lg font-semibold tracking-wide transition hover:text-blue-300"
          >
            Mason Buffum
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setPage(item.id)}
                  className={`rounded-2xl px-4 py-2 text-sm transition ${
                    active ? "bg-white text-slate-950" : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {page === "home" && (
        <PageWrapper
          eyebrow="Portfolio"
          title="Electrical + Computer Engineering, AI, and real-world system design"
          description="A portfolio built around the projects and skills highlighted on my resume, spanning embedded systems, robotics sensing, computer vision, CAD, and machine learning."
        >
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-blue-300">
                Computer & Electrical Engineering Student
              </p>
              <h2 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
                Hi, I’m Mason Buffum.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                I’m an Electrical and Computer Engineering student at the University of Colorado Boulder
                with minors in Computer Science and Quantum Engineering. I enjoy building intelligent systems
                that connect embedded hardware, perception, and software into practical engineering
                solutions.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  onClick={() => setPage("projects")}
                  className="rounded-2xl bg-white px-5 py-3 font-medium text-slate-950 transition hover:-translate-y-0.5"
                >
                  View Projects
                </button>
                <button
                  onClick={() => setPage("contact")}
                  className="rounded-2xl border border-white/15 px-5 py-3 font-medium text-white transition hover:bg-white/5"
                >
                  Contact Me
                </button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-400">Focus</p>
                  <p className="mt-2 font-semibold">AI + Embedded Systems</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-400">Interests</p>
                  <p className="mt-2 font-semibold">Computer Vision + Robotics</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-400">Education</p>
                  <p className="mt-2 font-semibold">CU Boulder</p>
                </div>
              </div>
            </div>

            <div>
              <img
                src="/images/mason.JPG"
                alt="Mason Buffum"
                className="aspect-[4/5] w-full rounded-[2rem] border border-white/10 object-cover"
              />
            </div>
          </div>
        </PageWrapper>
      )}

      {page === "about" && (
        <PageWrapper
          eyebrow="About"
          title="Who I am"
          description="I’m interested in the space where hardware, software, and intelligent systems meet especially projects involving sensing, perception, prototyping, and engineering workflows that move from concept to implementation."
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
              <h3 className="text-2xl font-semibold">Background</h3>
              <p className="mt-4 leading-8 text-slate-300">
                University of Colorado Boulder student pursuing a B.S. in Electrical and Computer
                Engineering, with minors in Computer Science and Quantum Engineering. My work has focused on
                computer vision, embedded systems, AI/ML-driven perception, and end-to-end technical
                project development.
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
              <h3 className="text-2xl font-semibold">What I like building</h3>
              <p className="mt-4 leading-8 text-slate-300">
                I enjoy building projects that blend sensors, control logic, machine learning, and
                full-stack monitoring. That includes tactile sensing systems, SLAM pipelines, smart
                embedded devices, predictive models, and interactive engineering prototypes.
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 md:col-span-2">
              <h3 className="text-2xl font-semibold">What this site is designed to show</h3>
              <p className="mt-4 leading-8 text-slate-300">
                This portfolio is centered only on the engineering projects and technical skills listed
                on my resume. The goal is to clearly present my background, let each project stand on
                its own, and give each one a visual section so the site feels personal and credible when
                shared with recruiters and engineering teams.
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <h3 className="text-2xl font-semibold">Hobbies</h3>
            <p className="mt-4 text-slate-300 leading-8">
              Outside of engineering, I enjoy staying active and spending time with the people around me.
              I regularly lift weights, go hiking, and play basketball. I also value spending time with
              friends and family, which helps me stay balanced and motivated in both my personal and
              professional life.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {["Weight Lifting", "Hiking", "Basketball", "Time with Family & Friends"].map((hobby) => (
                <span
                  key={hobby}
                  className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-2 text-sm text-slate-200"
                >
                  {hobby}
                </span>
              ))}
            </div>
          </div>

          {/* Image Side */}
          <div>
            <img
              src="/images/hobbies.jpeg"
              alt="Hobbies"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover border border-white/10"
            />
          </div>

        </div>
        </PageWrapper>
      )}

      {page === "projects" && (
        <PageWrapper
          eyebrow="Projects"
          title="Selected engineering projects"
          description="Each project includes an image section CAD renders, prototype photos, dashboards, plots, code, or demo stills."
        >
          <div className="grid gap-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-6 md:grid-cols-[1fr_1.1fr] md:p-8"
              >
                <div>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-auto rounded-[1.5rem] border-4 border-white/10 object-cover"
                  />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl font-semibold md:text-3xl">{project.title}</h3>
                    <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-blue-200">
                      {project.role}
                    </span>
                  </div>

                  <p className="mt-3 text-sm uppercase tracking-[0.2em] text-slate-400">
                    {project.period}
                  </p>
                  <p className="mt-4 text-lg leading-8 text-slate-300">{project.summary}</p>

                  <div className="mt-5 grid gap-2">
                    {project.bullets.map((bullet) => (
                      <div key={bullet} className="flex gap-3 text-slate-300">
                        <span className="mt-2 h-2 w-2 rounded-full bg-blue-300" />
                        <p className="leading-7">{bullet}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-sm text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {(project.github || project.video) && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-2xl border border-white/15 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
                        >
                          View GitHub
                        </a>
                      )}

                      {project.video && (
                        <a
                          href={project.video}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-2xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-400"
                        >
                          Watch Demo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </PageWrapper>
      )}

      {page === "skills" && (
        <PageWrapper
          eyebrow="Skills"
          title="Technical skills highlighted on my resume"
          description="These are grouped directly from the categories on my resume so the site stays aligned with your application materials."
        >
          <div className="grid gap-6 md:grid-cols-2">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
                <h3 className="text-2xl font-semibold">{category}</h3>
                <div className="mt-5 flex flex-wrap gap-3">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </PageWrapper>
      )}

      {page === "contact" && (
        <PageWrapper
          eyebrow="Contact"
          title="Let’s connect"
          description="This page gives recruiters and collaborators a simple way to reach you and find your professional profiles."
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
              <h3 className="text-2xl font-semibold">Contact Information</h3>
              <div className="mt-6 grid gap-4 text-slate-300">
                <a
                  href="mailto:mtbuffum@icloud.com"
                  className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-4 transition hover:bg-slate-800"
                >
                  mtbuffum@icloud.com
                </a>
                <a
                  href="https://www.linkedin.com/in/mason-buffum-a3b43a341/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-4 transition hover:bg-slate-800"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/mtbuffum"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-4 transition hover:bg-slate-800"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10 p-8">
              <h3 className="text-2xl font-semibold">Master Resume</h3>
              <div className="flex items-center justify-center rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10 p-8">
                <a
                  href="/resume.pdf"
                  download
                  className="rounded-2xl bg-white px-8 py-4 text-lg font-semibold text-slate-950 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                >
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </PageWrapper>
      )}
    </div>
  );
}