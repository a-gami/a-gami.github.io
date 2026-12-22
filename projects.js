// ============================================================
//  YOUR CONTENT — edit this file to update the site.
//  To add a project, copy one { ... } block and change the text.
//
//  id        short name used in the web address (#id) and to find
//            the project's photos in photos.js
//  year      start year; only a fallback now. Cards are grouped and ordered by
//            the END of "dates" (newest first; "present" on top). Seasons end:
//            Spring = May, Summer = Aug, Fall = Dec.
//  dates     text shown on the card (optional)
//  category  which Experience filters show it: "Work Experience",
//            "Projects", "Leadership" (any combination)
//  image     the preview thumbnail; any photo from the gallery,
//            e.g. "images/gce/04.jpg" ("" shows a plain tile)
//  imagePos  optional: which part of the thumbnail to keep when
//            cropped, e.g. "left", "top", "30% center"
//  imageFit  "logo" shows the whole image on white, uncropped
//  imageCredit  attribution for a borrowed photo (shown in the footer)
//  banner    optional wide image shown at the top of the detail view
//  sections  extra headed sections in the detail view: [{ heading, text, bullets }]
//  slides    images of a slide deck, shown as a scrollable viewer in the detail view
//  videos    [{src, poster, title, caption}] shown above the photos in the detail view
//  links     buttons in the detail view, e.g. [{ label: "Site", url: "https://…" }]
// ============================================================

const PROFILE = {
  name: "Ava Gami",
  title: "Electrical Engineer",
  tagline:
    "Electrical engineering student at Northeastern University (B.S. May 2027) with a passion for problem-solving and hands-on design.\n\nFrom schematic to installation, I design embedded systems, power electronics, test hardware, and analog particle detectors. I am driven by a love for learning, and I thrive in environments where I have autonomy and face difficult problems.\n\nPlease reach out anytime!",
  // Shown small above your name. Use "" to hide it, or e.g. "Boston, MA".
  location: "",   // line above your name; leave empty to hide it
  email: "avatgami@gmail.com", // shown with a click-to-copy button
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ava-gami/" },
    // Put resume.pdf next to index.html, then remove the // below:
    // { label: "Resume (PDF)", url: "resume.pdf" },
  ],
  skills: [
    "Altium Designer",
    "KiCad",
    "LTspice",
    "Analog & mixed-signal design",
    "Power electronics",
    "PCB bring-up & debugging",
    "Soldering & reflow",
    "Oscilloscope & VNA",
    "DAQ (CAEN CoMPASS, FSUDAQ)",
    "PCB X-ray inspection",
    "Python",
    "C/C++ & Arduino",
    "MATLAB",
    "Onshape / SolidWorks",
    "3D printing & laser cutting",
  ],
};

// Filter buttons on the Experience tab (after "All").
const CATEGORIES = ["Work Experience", "Projects", "Leadership"];

// ---------------- Research tab ----------------
// To show an ORCID link, set this to "https://orcid.org/0009-0003-6177-9222"
const ORCID = "";

const PUBLICATIONS = [
  {
    authors: "J. D. Kalow, …, A. Gami, …, A. N. Knaian",
    title:
      "The MuFusE large-volume diamond anvil cell for exploring muon-catalyzed fusion at higher pressures and temperatures",
    venue: "Review of Scientific Instruments 97, 093904 (2026)",
    link: "https://doi.org/10.1063/5.0337239",
    note: "",
  },
  {
    authors: "D. Mayer, …, A. Gami, …, A. N. Knaian",
    title:
      "Detectors and data acquisition for muon-catalyzed fusion events in the MuFusE diamond anvil cell",
    venue: "Submitted to Nuclear Instruments and Methods in Physics Research Section A · arXiv:2612.35231 (2026)",
    link: "https://arxiv.org/abs/2612.35231",
    note: "",
  },
];

// Research projects (shown on the Research tab under Publications)
const RESEARCH = [
  {
    title: "Photogrammetry Tool for a Modular Drone",
    meta: "Undergraduate research · Summer 2024 – Spring 2025 · Mentor: Thomas Consi, PhD",
    summary:
      "Funded by a $750 PEAK Base Camp Award from Northeastern's Undergraduate Research and Fellowships office. I developed a photogrammetry mapping attachment for NU Robotics' modular Space Building Drone: a Raspberry Pi with a global-shutter camera captures overlapping aerial images, which OpenDroneMap stitches into maps and measurable 3D models. My toolchanger PCB lets the drone dock with and command the tool.",
    presented: "Poster presented at RISE 2025 (Research, Innovation, Scholarship, Entrepreneurship), Northeastern University",
    poster: "images/research/rise-poster.jpg",
    posterThumb: "images/research/rise-poster-thumb.jpg",
    pdf: "docs/rise-2025-poster.pdf",
  },
];

// ---------------- Coursework tab ----------------
// Line shown under the Coursework heading.
const EDUCATION = "B.S. Electrical Engineering, Northeastern University, expected May 2027 · GPA 3.96 · Dean's List · Tau Beta Pi · IEEE-HKN";

// Grouped by subject. "AP" = credit from AP exams.
const COURSES = [
  {
    group: "Electrical & Computer Engineering",
    items: [
      "EECE 5684 · Power Electronics (with lab)",
      "EECE 2530 · Fundamentals of Electromagnetics (with lab)",
      "EECE 3468 · Analysis of Random Phenomena in ECE",
      "EECE 2412 · Fundamentals of Electronics (with lab)",
      "EECE 2520 · Fundamentals of Linear Systems",
      "EECE 2540 · Fundamentals of Networks",
      "EECE 2150 · Circuits & Signals: Biomedical Applications",
      "EECE 2160 · Embedded Design: Enabling Robotics",
      "EECE 4791 · ECE Capstone 1",
      "EECE 5653 · Introduction to Quantum Engineering (Spring 2027)",
      "EECE 5647 · Nanophotonics (Spring 2027)",
      "EECE 4792 · ECE Capstone 2 (Spring 2027)",
    ],
  },
  {
    group: "Engineering",
    items: [
      "GE 1501 · Cornerstone of Engineering 1",
      "GE 1502 · Cornerstone of Engineering 2",
      "ENCP 3000 · Professional Issues in Engineering",
      "ENCP 2000 · Intro to Engineering Co-op Education",
      "GE 1000 · First-Year Seminar",
    ],
  },
  {
    group: "Mathematics",
    items: [
      "MATH 2341 · Differential Equations & Linear Algebra for Engineers",
      "MATH 2321 · Calculus 3 for Science & Engineering",
      "Calculus 1 & 2 (AP)",
      "Statistics and Software (AP)",
    ],
  },
  {
    group: "Physics, Chemistry & Biology",
    items: [
      "PHYS 1151 · Physics for Engineering 1 (with lab)",
      "PHYS 1155 · Physics for Engineering 2 (with lab)",
      "CHEM 2311 · Organic Chemistry 1 (with lab)",
      "CHEM 2313 · Organic Chemistry 2 (with lab)",
      "BIOL 2301 · Genetics & Molecular Biology (with lab)",
      "General Chemistry (AP)",
      "General Biology 1 & 2 (AP)",
    ],
  },
  {
    group: "Writing, Health & Other",
    items: [
      "ENGW 3302 · Advanced Writing in the Technical Professions",
      "ENGW 1111 · First-Year Writing",
      "HLTH 2200 · Emergency Medical Technician Training",
      "PHTH 1260 · The U.S. Healthcare System",
    ],
  },
];

// ---------------- Experience tab ----------------
const PROJECTS = [
  // ===== Work experience =====
  {
    id: "acceleron",
    year: 2026,
    dates: "Jul 2026 – present",
    title: "Electrical Engineer Co-op",
    role: "",
    org: "Acceleron Fusion · Cambridge, MA",
    category: ["Work Experience"],
    summary:
      "Sole electrical engineer, responsible for all detector electronics for a pion production experiment.",
    highlights: [
      "Designed analog SiPM detector PCBs from schematic and layout through fabrication, bring-up, and installation, with an on-board customizable channel ganging scheme, achieving a 9 ns SiPM rise time. These are our most complex and most compact SiPM-based boards",
      "Worked with optical fibers and scintillators in various shapes and formats",
      "Troubleshot, operated, and characterized kV-biased PMTs for a new gas Cherenkov detector. Learned a great deal about testing highly sensitive electronics, and greatly expanded the company's understanding of PMTs and its data on them",
      "Took an LED-based synchronization system from concept to tested hardware in 4 days, aligning 9 digitizers to within 40 ps and automatically correcting whole-sample clock jumps at every run start. Later reused the system to send 0–1 photons at a time to PMTs for characterization, showing the single-photoelectron (SPE) peak in the data",
      "Operated the full 112-channel DAQ chain during testing and beamline data collection runs",
    ],
    tags: ["SiPM", "Analog", "DAQ", "Timing"],
    image: "images/thumbs/acceleron-logo.png",
    imageFit: "logo",
    banner: "images/thumbs/acceleron-banner.png",
    links: [{ label: "Acceleron Fusion", url: "https://www.acceleron.energy" }],
    link: "",
  },
  {
    id: "nk-labs",
    year: 2025,
    dates: "Jul 2025 – May 2026",
    title: "Electronic Hardware Design Engineer Co-op",
    role: "",
    org: "NK Labs · Cambridge, MA",
    category: ["Work Experience"],
    summary:
      "Product design consultancy. Designed, ordered, tested, and shipped 11 unique PCB designs to clients.",
    highlights: [
      "Led design for a laser- and photodiode-based gas-sensing system with GaN FETs, gate drivers, and an FPGA for laser drive; precision low-ripple (<1%) adjustable laser bias voltage; TIA and 16-bit ADC with LVDS output; STM32 and PTH sensors, all under a calculated 1 W average limit",
      "Designed, brought up, and installed a low-noise buck-based power PCB generating multiple bipolar rails to power and bias electron detectors (~15 µVpp input-referred noise) and record temperatures during muon-catalyzed fusion runs on the PiE1 beamline at PSI (co-author, Rev. Sci. Instrum., 2026)",
      "Designed LED PCBs for D-T cell lighting and optical alignment, validating wavelength and intensity",
      "Characterized a custom x-ray detector with radioactive sources, oscilloscope, digitizer, and preamps",
      "Assembled and aligned an optical system (two spectrometers, one Raman, and a camera) to confirm the fusion sample cell was fully filled with D-D or D-T, then shipped it to Switzerland for the 2025 run",
      "Redesigned a temperature-control module for a manufacturer to reduce complexity and extend its service life",
      "Operated a Glenbrook PCB x-ray machine to inspect BGA reworks",
    ],
    tags: ["Analog", "Power", "PCB design"],
    image: "images/thumbs/nk-labs-logo.png",
    imageFit: "logo",
    links: [
      { label: "NK Labs", url: "https://www.nklabs.com" },
      { label: "Paper: Rev. Sci. Instrum. (2026)", url: "https://doi.org/10.1063/5.0337239" },
    ],
    link: "",
  },
  {
    id: "emt-instructor",
    year: 2025,
    dates: "May – Jun 2025",
    title: "EMT Lab Instructor",
    role: "",
    org: "Northeastern University · Boston, MA",
    category: ["Work Experience", "Leadership"],
    summary:
      "Lab instructor for Northeastern's accelerated summer EMT program.",
    highlights: [
      "Worked in a small team to teach a class of 24 students the practical skills needed to work as an EMT, including CPR, airway management, and patient assessment",
      "Mentored students as they prepared for the NREMT licensing exam",
    ],
    tags: ["Teaching", "Emergency medicine"],
    image: "images/thumbs/northeastern-logo.png",
    imageFit: "logo",
    link: "",
  },
  {
    id: "emt",
    year: 2024,
    dates: "Dec 2024 – Jun 2025",
    title: "Emergency Medical Technician",
    role: "",
    org: "Brewster Ambulance Service · Boston, MA",
    category: ["Work Experience"],
    summary:
      "Provided emergency medical care and urgent transportation for patients across the Greater Boston area, part-time during classes.",
    highlights: [
      "Delivered care in high-pressure environments, prioritizing rapid decision-making, clear communication, and patient safety while coordinating with dispatch",
      "I learned a ton about teamwork and technical communication in this job. I often spoke with my partner, dispatch, and hospitals across Massachusetts, which taught me concise communication under fire.",
    ],
    tags: ["Emergency medicine"],
    image: "images/thumbs/brewster-hq.jpg",
    banner: "images/thumbs/brewster-banner.png",
    links: [{ label: "Brewster Ambulance Service", url: "https://www.brewsterambulance.com" }],
    link: "",
  },
  {
    id: "ethos",
    year: 2023,
    dates: "Jan 2023 – Jul 2025",
    title: "Clinical Research and Design Intern",
    role: "",
    org: "Ethos · Remote (Los Angeles, CA)",
    category: ["Work Experience"],
    summary:
      "Health-tech startup building a mindful-drinking app. I supported its clinical research, study design, and product work.",
    highlights: [
      "Performed extensive literature reviews of studies on alcohol use disorder for use in app development and grant proposals",
      "Collaborated to design studies for implementation in a hospital, a health system, and multiple universities across the U.S.",
      "Analyzed app statistics to guide next steps for app design and features",
      "Collaborated with Ethos' founder through Mayo Clinic's Accelerate program to develop a machine-learning model that identifies alcohol-induced liver disease and provides targeted interventions",
    ],
    tags: ["Clinical research", "Study design"],
    image: "images/thumbs/ethos-logo.png",
    link: "",
  },

  // ===== Projects: Generate Product Development =====
  {
    id: "support-chief",
    year: 2026,
    dates: "Fall 2026",
    title: "Hardware Support Chief",
    role: "Leadership",
    org: "Generate Product Development",
    category: ["Leadership"],
    summary:
      "Mentor and technical lead across Generate's four student hardware teams, apart from a month in Switzerland with Acceleron Fusion.",
    highlights: [
      "Redesigned the schematic and layout review process, centralizing and standardizing it across teams with an Excel template that captures feedback, images, the urgency of each issue, and members' responses. Refocused reviews on growth and learning rather than just correcting designs",
      "Ran workshops, supported team leads, and mentored engineers",
    ],
    tags: ["Mentorship", "Design review"],
    image: "images/thumbs/generate-logo.png",
    imageFit: "logo",
    links: [{ label: "Generate Product Development", url: "https://generatenu.com" }],
    link: "",
  },
  {
    id: "matcha-flow",
    year: 2026,
    dates: "Spring 2026",
    title: "Matcha Flow: countertop matcha machine",
    role: "Electrical",
    org: "Generate Product Development",
    category: ["Projects"],
    summary:
      "Designed the water pumping and 1 kW heating systems for a novel countertop matcha machine. This was my first time working with AC mains power.",
    highlights: [
      "Insertion heater driven by an SSR with PWM control, protected by thermal and electrical fuses",
      "Designed in Altium; brought up the final PCB",
      "Schematics now used as examples for future Generate students",
      "Became Generate's fastest-completed project, finishing one week before the showcase",
    ],
    tags: ["Power", "AC mains", "Product dev"],
    image: "images/matcha-flow/05.jpg",
    links: [{ label: "Generate Product Development", url: "https://generatenu.com" }],
    link: "",
  },
  {
    id: "gce",
    banner: "images/thumbs/gce-banner.png",
    year: 2025,
    dates: "Fall 2025",
    title: "Semiconductor air-filter pleat-separation machine",
    role: "Electrical (team of 12)",
    org: "Generate × Great Combination Enterprise",
    category: ["Projects"],
    summary:
      "We built an automated machine for Great Combination Enterprise, a manufacturer in Taiwan, that separates the pleats of semiconductor-fab air filters. The machine reduces time spent manually separating the pleats of air filters in GCE's factory. This was Generate's first project with an overseas client.",
    highlights: [
      "Designed the power distribution board: 24 VDC in, with buck regulators producing a 12 V rail (up to 7.4 A) and a 5 V rail (up to 3 A)",
      "Designed the BLDC comb-insertion subsystem and selected its motors: three-phase BLDC driver with PWM speed and direction control, and integrated hall-sensor position feedback",
      "Implemented limit switches to detect comb position, read by the MCU through pull-ups",
      "Did layout for much of the primary NXP MCU-based control board, including the motor drivers. Reviewed the PCB's layout and provided feedback to team members",
    ],
    tags: ["Power", "Motor control", "PCB design", "Product dev"],
    image: "images/gce/09.jpg",
    links: [{ label: "Generate Product Development", url: "https://generatenu.com" }],
    link: "",
  },
  {
    id: "baselinetech",
    year: 2024,
    dates: "Fall 2024",
    title: "BaselineTech: indoor snowboarding simulator",
    role: "Electrical (team of 12)",
    org: "Generate Product Development",
    category: ["Projects"],
    summary:
      "A client product that replicates the motion of snowboarding down a slope so riders can train off-season, while recording their movement for analysis. Custom PCBs collect data from a rotary encoder, IMU, and load cells and send it over Bluetooth to a computer. I was one of three electrical engineers and designed the power management and sensing on the ESP32-based system.",
    highlights: [
      "Designed a BMI088 IMU breakout board in KiCad, programmed it over I²C in C++, and modeled the board's motion in Python",
      "Specified a rotary encoder and read it over SPI with a level shifter",
      "Integrated boost and LDO circuitry to derive rails from a 3.7 V cell",
      "Set up Bluetooth to stream data to an external computer",
    ],
    tags: ["Embedded", "Power", "PCB design", "Product dev"],
    image: "images/baselinetech/02.jpg",
    links: [{ label: "Generate Product Development", url: "https://generatenu.com" }],
    videos: [
      { src: "images/baselinetech/videos/imu-simulation.mp4", muted: true, poster: "images/baselinetech/posters/imu-simulation.jpg", title: "IMU simulation", caption: "A 3D model in Python follows the IMU board's motion in real time." },
      { src: "images/baselinetech/videos/imu-raw-data.mp4", muted: true, poster: "images/baselinetech/posters/imu-raw-data.jpg", title: "IMU raw data", caption: "Live accelerometer and gyroscope readings plotted as the board moves." },
    ],
    link: "",
  },

  // ===== Projects: clubs & leadership =====
  {
    id: "hkn",
    year: 2025,
    dates: "Sep 2025 – Apr 2026",
    title: "IEEE-HKN Corresponding Secretary",
    role: "E-Board",
    org: "IEEE-HKN, Northeastern chapter",
    category: ["Leadership"],
    summary:
      "Managed the chapter's tutoring service for undergraduate electrical and computer engineering students, and tutored myself (Spring 2025 and Spring 2026). Helped run the Spring 2026 induction ceremony.",
    highlights: [],
    tags: ["Mentorship"],
    image: "images/thumbs/hkn-logo.png",
    imageFit: "logo",
    links: [{ label: "IEEE-HKN", url: "https://hkn.ieee.org" }],
    link: "",
  },
  {
    id: "bionic-hand",
    year: 2023,
    dates: "Sep 2023 – Apr 2026",
    title: "Bionic Hand: Lead",
    role: "Lead",
    org: "Give a Hand (e-NABLE chapter), Northeastern",
    category: ["Projects", "Leadership"],
    summary:
      "Give a Hand is Northeastern's chapter of e-NABLE, a worldwide volunteer network that 3D-prints prosthetic hands for people in need. As a founding member, I helped ideate and create Bionic Hand, a new subteam within Give a Hand, and grew it to 15 people. The team designs a novel, low-cost bionic hand with custom EMG sensor PCBs. Target cost is under $300 per hand, versus $20,000–$80,000 for commercial bionic hands.",
    highlights: [
      "V1: MyoWare myoelectric sensor driving two motors via Arduino threshold detection",
      "V2: custom surface-EMG sensing PCB in KiCad",
      "Explored dielectric actuators and sEMG signal processing; collected and analyzed data from myself and other club members",
      "Through Give a Hand, 3D-printed and delivered custom prosthetic hands for children worldwide with e-NABLE",
      "Taught PCB design and ran workshops; managed budget and secured funding through university groups",
      "Guest-lectured an undergraduate class of ~40 on human-centered prosthetic design and empathy in design",
    ],
    tags: ["Biomedical", "Embedded", "Mentorship"],
    image: "images/thumbs/bionic-hand-v1r.jpg",
    links: [
      { label: "Give a Hand", url: "https://www.giveahandclub.org" },
      { label: "e-NABLE", url: "http://enablingthefuture.org" },
    ],
    videos: [
      { src: "images/bionic-hand/videos/spring-2024-demo.mp4", muted: true, poster: "images/bionic-hand/posters/spring-2024-demo.jpg", title: "Spring 2024 demo video", caption: "The first version of the hand: a MyoWare sensor and Arduino driving two motors to close the fingers." },
      { src: "images/bionic-hand/videos/hand-7685.mp4", muted: true, poster: "images/bionic-hand/posters/hand-7685.jpg", title: "Muscle-controlled hand", caption: "A club member controls the hand with the muscle signals in their forearm, using the myoware sensor." },
    ],
    link: "",
  },
  {
    id: "space-drone",
    year: 2023,
    dates: "Fall 2023 – Spring 2025",
    title: "Space Building Drone: Electrical Lead",
    role: "Electrical Team Lead",
    org: "NU Robotics",
    category: ["Projects", "Leadership"],
    summary:
      "Designed electronics for a modular quadcopter that docks with interchangeable tools. I became lead of the electrical team as a second-semester freshman and led it for three semesters. I taught new members, designed the PCB that docks the drone to its tools, and helped ideate and build new tool attachments.",
    highlights: [
      "Designed my first-ever PCB in Altium Designer, teaching myself the software and then teaching it to other members",
      "Became co-lead of the electrical team in Spring 2024, planning development with the software and mechanical leads for a club of about 20 members",
      "Designed the Modular Toolchanger v2 (MTv2), then redesigned it as MTv3 in Altium. It is an ESP32-based board that controls four servo motors over SPI to connect to tools, with an integrated buck converter accepting up to 36 V (~3.2 W during motor operation)",
      "Ordered the board partly assembled, hand-soldered the rest, and brought it up with an oscilloscope and DMM",
      "Won a $750 PEAK Base Camp Award for a photogrammetry mapping tool for the drone (details below and on the Research tab)",
      "Taught soldering and Altium to new members; served as NU Robotics' Student Activity Council representative",
    ],
    sections: [
      {
        heading: "PEAK grant: drone photogrammetry",
        text: "Awarded a $750 PEAK Base Camp Award (Summer 2024, mentor Dr. Thomas Consi) to build an imaging-based mapping attachment for the drone. Photogrammetry splices 2D photos into 3D maps, so a drone could survey hard-to-reach or hazardous areas without risking people.",
        bullets: [
          "Selected a global-shutter camera to avoid distortion from in-flight vibration, with a Raspberry Pi as the tool's computer and an SD card for image storage",
          "Processed images into maps and 3D models with OpenDroneMap (NodeODM, Docker), first proving out the pipeline on scenes at home",
          "Found that more image overlap and GPS tags cut processing time, and that images must be captured in a grid pattern",
          "Presented the work as a poster at Northeastern's RISE expo in Spring 2025",
        ],
      },
    ],
    tags: ["PCB design", "Embedded", "Robotics", "Mentorship"],
    image: "images/space-drone/17.jpg",
    link: "",
  },
  {
    id: "farmadillo",
    year: 2024,
    dates: "Jan – Apr 2024",
    title: "Farmadillo: automatic plant cover",
    role: "Electronics (team of 6)",
    org: "Forge, Sherman Center for Engineering Entrepreneurship",
    category: ["Projects"],
    summary:
      "A scalable device that covers and uncovers plants based on each plant's sunlight needs and on rainfall, to cut redundant watering and protect plants overnight. A single control box uses NFC tags to send instructions to Farmadillo plant-protection units, which cover sensitive plants based on their specific needs and limitations.",
    highlights: [
      "Hand-drew the schematic for the electronics",
      "Designed and coded (C++) the user interface with an LCD and rotary encoder",
      "Used NFC between the control box and each plant dome to identify the plant type",
      "Drew the project's cute armadillo logo",
    ],
    tags: ["Embedded", "Product dev"],
    image: "images/farmadillo/11.jpg",
    link: "",
  },
  {
    id: "cheme-car",
    year: 2023,
    dates: "Sep 2023 – Feb 2024",
    title: "Hydrogen fuel cell: NU ChemE Car",
    role: "Member",
    org: "AIChE ChemE Car",
    category: ["Projects"],
    summary:
      "Optimized a zinc and hydrochloric acid reaction that feeds hydrogen to a fuel cell powering a small \"car.\" Improved the output from ~0.8 V to ~9 V. Monitored voltage output and troubleshot the setup to determine the system's electrical output as ChemE teammates swept the reaction parameters.",
    highlights: [],
    tags: ["Power", "Testing"],
    image: "images/cheme-car/01.jpg",
    link: "",
  },

  // ===== Coursework =====
  {
    id: "rehab-stairs",
    year: 2024,
    dates: "Spring 2024",
    title: "Portable rehabilitation stairs for MaineHealth",
    role: "Team of first-year engineers",
    org: "Cornerstone of Engineering 2",
    category: ["Projects"],
    summary:
      "Our team was the first Cornerstone group selected to work with a client. We built portable rehab stairs for MaineHealth, useful in rural settings where providers travel to patients. They meet ADA dimension and JCAHO cleanliness standards. The bottom step unlocks and slides into its housing, and the wheels lower for transport and lift during use. Simple Arduino-based electronics were designed to detect a patient stepping on the stairs for class, but was not in scope for the client.",
    highlights: [],
    tags: ["Mechanical", "Biomedical", "Client work"],
    image: "images/rehab-stairs/11.jpg",
    link: "",
  },
  {
    id: "solar-filter",
    year: 2024,
    dates: "Apr 2024",
    title: "Solar filter",
    role: "Design & build",
    org: "Personal project",
    category: ["Projects"],
    summary:
      "Specced, ordered, and cut a filter, then designed and 3D-printed a cap that holds the filter with friction. Allowed me to take photos of the 2024 eclipse!",
    highlights: [],
    tags: [],
    image: "images/solar-filter/08.jpg",
    link: "",
  },
  {
    id: "sumo-robot",
    year: 2023,
    dates: "Fall 2023",
    title: "Autonomous Sumo Robot: 1st place",
    role: "Electrical & code (team of 4)",
    org: "Cornerstone of Engineering 1",
    category: ["Projects"],
    summary:
      "Designed, built, and coded an autonomous sumo robot from scratch using Arduino Unos, motors, reflectance sensors, and ultrasonic sensors. Won 1st place at the College of Engineering EXPO.",
    highlights: [
      "Handled wiring, soldering, and Arduino code (my first experience with device-to-device communication)",
      "Programmed the robot to constantly check for nearby objects in order to locate and continue to target opponents, and to check reflectance sensors to prioritize not leaving the ring",
      "Designed the robot's sensors and motors symmetrically and programmed it to drive both forward and backward, so it could locate opponents faster. The robot rotated, alternately checking its front and back sensors, to find its target first and gain an advantage in a match",
      "Designed the robot to be largely invisible to competitors' sensors, using two 45° sides to deflect sound upward and away and foam to absorb it. Most competing robots could not locate ours in the ring, letting us quickly target and push opponents out to win matches",
      "Laser-cut an acrylic chassis to fit six motors and wheels (we chose acrylic because it looks cool)",
    ],
    tags: ["Robotics", "Embedded"],
    image: "images/sumo-robot/07.jpg",
    videos: [
      { src: "images/sumo-robot/videos/comm-test.mp4", poster: "images/sumo-robot/posters/comm-test.jpg", title: "Communication test", caption: "Bench test of messages passing between the robot's two Arduino boards." },
      { src: "images/sumo-robot/videos/test-run.mp4", poster: "images/sumo-robot/posters/test-run.jpg", title: "Test run", caption: "Practice in the ring, using a water bottle as a stand-in opponent." },
      { src: "images/sumo-robot/videos/competition.mp4", poster: "images/sumo-robot/posters/competition.jpg", title: "Competition match 1", caption: "A match at the College of Engineering EXPO." },
      { src: "images/sumo-robot/videos/competition2.mp4", poster: "images/sumo-robot/posters/competition2.jpg", title: "Competition match 2", caption: "A match at the College of Engineering EXPO." },
      { src: "images/sumo-robot/videos/competition3.mp4", poster: "images/sumo-robot/posters/competition3.jpg", title: "Competition match 3", caption: "A match at the College of Engineering EXPO." },
    ],
    link: "",
  },
  {
    id: "vr-escape-island",
    year: 2022,
    dates: "Summer 2022",
    title: "VR Escape Island",
    role: "Team of 3",
    org: "Northeastern: Games in Extended Reality",
    category: ["Projects"],
    summary:
      "Ideated and built an open-world VR escape game in Unity and C#, starting from no prior experience. Players explore an island and gather the parts to rebuild a boat. Learned the basics of Unity and C#, along with fundamentals of game design and storyboarding.",
    highlights: [],
    slides: Array.from({ length: 8 }, (_, k) => `images/vr-escape-island/slides/${String(k + 1).padStart(2, "0")}.jpg`),
    slidesTitle: "Presentation",
    tags: ["Software"],
    image: "images/vr-escape-island/thumb-beach.jpg",
    link: "",
  },
  {
    id: "satmad",
    year: 2021,
    dates: "Summer 2021",
    title: "SaTMAD: study & time-management device",
    role: "Individual",
    org: "Johns Hopkins: Explore Engineering Innovation",
    category: ["Projects"],
    summary:
      "Programmed a Circuit Playground Express in MakeCode blocks to reduce student stress, as part of a summer course. Researched optimal study schedules for completing work, maintaining focus, and taking mental breaks.\nStudy mode runs Pomodoro-style timers with an LED countdown. Homework mode logs finished questions by difficulty and suggests a break once enough focused work is done, timing breaks from a combination of question difficulty and time spent on each question.",
    highlights: [],
    tags: ["Embedded", "Product dev"],
    image: "images/satmad/01.jpg",
    link: "",
  },
];
