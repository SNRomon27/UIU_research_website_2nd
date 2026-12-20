// ==========================================================================
//  DATA FILE  -  this file holds the content of the whole site
//  This is the ONLY file group members need to edit.
//  (Design files: the .html pages, style.css and script.js. Please do not edit them.)
// ==========================================================================
//
//  WHAT TO EDIT WHERE
//  ------------------------------------------------------------------
//    1. GROUP        group name, tagline, home page text (hero, about, research areas), team banner
//    2. SUPERVISOR   supervisor's details, short bio and photo (rarely changes)
//    3. MEMBERS      add yourself here (name, role, photo)
//    4. PAPERS       4A ongoing papers   |   4B published papers
//
//  3 STEPS FOR ANY EDIT
//  ------------------------------------------------------------------
//    1. Find your section below (look for the big === banners).
//    2. Copy the TEMPLATE at the bottom of that section, paste it just above
//       the template, then delete the "//" at the start of each pasted line.
//       Keep the comma "," after the closing } or ]
//    3. Save (commit), then open the page and check that it still loads.
//       ("lastUpdated" below is set automatically when a change reaches main.)
//
//  RULES
//  ------------------------------------------------------------------
//    - This repository is PUBLIC. Write only what is fine to show to everyone.
//      For ongoing work: a title and 1-2 general lines. No methods, no results.
//    - No personal phone numbers or personal email addresses.
//    - Keep the quotes " ", commas , and brackets { } [ ] exactly as in the
//      examples. One missing comma can blank the whole page.
//    - Photos: put the picture in the "images" folder, then write the file name
//      exactly (capital/small letters matter), e.g. photo: "rahim.jpg".
//      No photo? Leave photo: "" and the initials are shown.
//    - Any field you do not need can stay empty:  ""  (or  []  for lists).
//    - hidden: true only hides an entry on the page. It is still readable in
//      this file, so never put private information here.
//    - Lines that start with // are notes or templates. They do nothing.
// ==========================================================================

window.SITE = {

  // Set automatically (Dhaka date) each time something is merged into main. Shown in the page footer. Do not edit by hand.
  lastUpdated: "2026-12-16",


  // ========================================================================
  //  1. GROUP  (title area at the top of the page; rarely changes)
  // ========================================================================
  group: {
    name: "SDIC Lab",   // short name: menu bar, browser tab and footer
    fullName: "Semiconductor Devices and Integrated Circuits Laboratory",
    tagline: "Semiconductor Devices and Integrated Circuits Laboratory (SDIC Lab), Department of Electrical and Electronic Engineering, UIU.",
    interests: [
      // "Topic one",
      // "Topic two"
    ],
    // ---- Home page hero. Words between ** ** are shown in bold, e.g. "Designing **low-power** circuits" ----
    heroTitle: "**Semiconductor Devices** and **Integrated Circuits** Lab (SDIC)",
    heroText: "From **nanoscale transistors** to **analog, mixed-signal and RF circuits** and **biomedical sensors**.",

    // ---- Home page: "Research focus" statement. ** ** = bold ----
    focusStatement: "Our research spans **semiconductor devices** and **integrated circuits**, from the transistor to the chip.",

    // ---- Home page: background picture behind the hero banner (a file inside "images") ----
    heroImage: "",   // empty: the animated chip drawing is used instead. Put a file name here to show a picture behind it.

    // ---- Home page: hero slider (3 slides work best). title "" = use the group name. ----
    heroSlides: [
      { intro: "welcome to", title: "", text: "Department of Electrical and Electronic Engineering, United International University", button: "Learn more", link: "#about" },
      { intro: "our research", title: "Devices and integrated circuits", text: "Semiconductor devices and analog, mixed-signal, digital and RF integrated circuits.", button: "Explore research", link: "ongoing.html" },
      { intro: "meet our", title: "Research team", text: "The supervisor and members of the group.", button: "Meet the team", link: "team.html" }
    ],

    // ---- Home page: About section ----
    aboutHeadline: "Semiconductor Devices and Integrated Circuits Laboratory (SDIC Lab)",
    about: [
      "SDIC Lab is a research group in the Department of Electrical and Electronic Engineering at United International University. Our work spans nanoscale semiconductor devices, analog, mixed-signal, digital and RF integrated circuits, and front-end circuits for biomedical sensors and biosensors.",
      "Our members work together on circuit design and analysis, from the first idea and simulation through to writing up the results for publication.",
      "Explore our ongoing research, meet our team members, and read our publications on this website."
    ],

    // ---- Home page: "Our Research" section ----
    researchIntro: "Our research spans semiconductor devices and integrated circuits. The main topics are:",
    // Cards link to the Ongoing Research page. "image" is optional: a file name inside the "images" folder.
    areas: [
      { title: "Analog & Mixed-Signal IC Design", text: "Low-voltage, low-power amplifiers and front-ends, such as OTAs, chopper and CDS circuits, that connect real-world signals to electronics." },
      { title: "Digital IC Design", text: "Logic and switching behaviour, from comparing new transistors as digital switches to digital building blocks." },
      { title: "RF & Microwave IC Design", text: "Radio-frequency circuits such as low-noise amplifiers (LNAs) for wideband wireless communication." },
      { title: "Semiconductor Devices", text: "Modelling and design of nanoscale transistors, such as FinFETs, gate-all-around and tunnel FETs, and new channel materials." },
      { title: "Biomedical Sensors & Biosensors", text: "Sensors and analog front-ends for biomedical signals, from fetal ECG monitoring to point-of-care sensing." }
    ],

    // ---- Home page: "Affiliations" (logos are optional: a file name inside "images") ----
    affiliations: [
      { name: "United International University", logo: "", url: "https://www.uiu.ac.bd" },
      { name: "Department of Electrical and Electronic Engineering", logo: "logos/eee.png", url: "https://eee.uiu.ac.bd/" }
    ],

    // ---- Home page: "Join the group" box next to the contact details ----
    join: {
      title: "Join SDIC Lab",
      text: "We welcome motivated students and researchers who are interested in semiconductor devices or integrated circuit design. If you would like to join, please get in touch with the supervisor.",
      button: "Get in touch"
    },

    // ---- Footer: "Designed by ..." Each name opens that person's profile pop-up.
    //      "name" must match the member's name exactly; "show" is the short name displayed. Add or remove people freely. ----
    credits: {
      label: "Designed by",
      people: [
        { name: "Md. Towhidur Rahaman Nahid", show: "Nahid" },
        { name: "M. Samaun Nour Romon", show: "Romon" },
        { name: "Md. Raghib Shahiriyar Hossen Rifat", show: "Raghib" }
      ]
    },

    // ---- Publications page: how many papers appear at first and each time the visitor scrolls down ----
    publicationsPerLoad: 3,

    // ---- Team page banner ----
    teamSubtitle: "Researchers working on semiconductor devices and integrated circuits.",
    teamBanner: "team-banner.svg",   // picture behind "Meet the team": a file inside "images". Replace with a real team photo, e.g. "team.jpg"

    // Optional, off for now:
    showWhere: false          // true = show "Department..., University" above the title
  },


  // ========================================================================
  //  2. SUPERVISOR  (rarely changes)
  // ========================================================================
  pi: {
    name: "Dr. Md. Iqbal Bahar Chowdhury",
    authorName: "Md. Iqbal Bahar Chowdhury",   // spelling used in author lists, so it is highlighted. Do not change.
    title: "Professor",
    department: "Department of Electrical and Electronic Engineering",
    university: "United International University",
    email: "iqbal@eee.uiu.ac.bd",
    // bio can be one string or a list of paragraphs (like the Team page of a lab website).
    // Biography written from his UIU faculty profile (https://eee.uiu.ac.bd/faculty/iqbal/). Personal phone number deliberately not included.
    bio: [
      "Dr. Md. Iqbal Bahar Chowdhury is a Professor in the Department of Electrical and Electronic Engineering at United International University (UIU), Dhaka, and the supervisor of the Semiconductor Devices and Integrated Circuits Laboratory (SDIC Lab). He received his B.Sc. Engg. (1996), M.Sc. Engg. (2000) and Ph.D. (2011) in Electrical and Electronic Engineering from the Bangladesh University of Engineering and Technology (BUET), Dhaka.",
      "He began his academic career in 1999 as a Lecturer at Ahsanullah University of Science and Technology, then taught at the University of Asia Pacific, Dhaka, where he became an Assistant Professor and also served as Head of the Department of Computer Science and Engineering, before joining the Department of Electrical and Electronic Engineering at UIU in 2013.",
      "His publications cover semiconductor device modeling, including solar cells, bipolar and heterojunction transistors and MOSFETs. Recent work with his group spans low-voltage analog and RF circuit design and nanoscale device-based sensors. He has served as a reviewer for IEEE Transactions on Electron Devices, the International Journal of Integrated Electronics, the Journal of Institute Engineers, Bangladesh, and international conferences such as ICDRET."
    ],
    // Profile icons on the Team page (leave "" to show a greyed-out icon).
    linkedin: "https://www.linkedin.com/in/dr-md-iqbal-bahar-chowdhury-b307021b/",
    uiu: "https://eee.uiu.ac.bd/faculty/iqbal/",
    // Optional extra link buttons on the Team page, e.g. { label: "Google Scholar", url: "https://..." }
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=E80fvbkAAAAJ&hl=en" },
      { label: "ResearchGate", url: "https://www.researchgate.net/profile/Iqbal-Chowdhury-2" }
    ],
    photo: "ibcsir.jpg"       // file inside the "images" folder
  },


  // ========================================================================
  //  3. MEMBERS  (the supervisor is added automatically at the top)
  //     Only "name" is required. role, bio, interest and photo can be "".
  //     "bio" is a short biography shown on the Team page (falls back to "interest").
  //     Optional: linkedin: "https://www.linkedin.com/in/..." shows a LinkedIn icon (greyed out when empty).
  //     Optional: email: "name@example.com" shows an email icon (hidden when empty). This repository is PUBLIC.
  //     Optional: uiu: "https://..." shows a UIU profile icon.
  //     Optional: links: [{ label: "ORCID", url: "https://..." }] adds link buttons to the profile.
  //     Optional: status: "alumni" moves the person to the Alumni list (name and role only).
  // ========================================================================
  members: [

    // ---- Add new members ABOVE the template below (keep the comma) ----

    // The Team page banner mosaic uses the first six members of this list by position (it shows their photos).
    { name: "Mohammad Johirul Islam", role: "Senior Research Associate", group: "Research Associates", bio: [
      "Muhammad Johirul Islam is a Senior Research Associate at United International University (UIU), Dhaka, Bangladesh, with more than a decade of experience in academic research and industrial engineering. His expertise spans semiconductor device physics, nanoscale electronics, biosensors, photovoltaic technologies, low-power integrated circuits, and industrial instrumentation. He received his B.Sc. degree in Electrical and Electronic Engineering from United International University in 2015.",
      "He began his research career at the Bangladesh University of Engineering and Technology (BUET), where he served as an Undergraduate Research Assistant from 2014 to 2015 under the supervision of Md. Hasibul Alam, former Assistant Professor in the Department of Electrical and Electronic Engineering (EEE) at BUET and currently a Front End Process Integration Engineer at Intel Corporation in Hillsboro, Oregon, United States. During this period, he investigated III–V multijunction solar cells using SILVACO TCAD and COMSOL Multiphysics. From 2016 to 2017, he worked as a Graduate Research Assistant at United International University (UIU) under the supervision of Professor Dr. Iqbal Bahar Chowdhury, where he received a UIU research grant and conducted research on metal–insulator–semiconductor (MIS) solar cells, quantum-well photovoltaic structures, and semiconductor device simulation.",
      "From February 2018 to December 2020, he transitioned to industry at The Royal Utilisation Services (Pvt.) Ltd. as an Instrumentation Engineer, Project Engineer, Documentation Engineer, and Tendering Engineer. His professional contributions included engineering coordination, instrumentation and control system development, technical documentation, tender preparation, procurement support, installation, testing, and commissioning of industrial infrastructure. He gained experience in gas transmission and distribution networks, custody transfer metering systems, high-pressure gas pipelines, gas regulating stations, wellhead compression facilities, natural gas processing plants, aviation fuel pipeline systems, and power generation facilities. He also contributed to multidisciplinary engineering and EPC activities for industrial infrastructure projects in Bangladesh and Sri Lanka.",
      "Returning to UIU in late 2020 as a Senior Research Associate. His current research focuses on advanced semiconductor devices, ultra-low-power biosensors, nanoscale sensing systems, and electronic technologies for biomedical applications. His research interests include ion-sensitive field-effect transistors (ISFETs), tunnel field-effect transistors (TFETs), graphene nanoribbon devices, III–V semiconductor devices, SiGe heterojunction bipolar transistors, high-k dielectric structures, and low-power integrated sensing circuits.",
      "A major focus of his research is the development of highly sensitive and energy-efficient semiconductor-based biosensors for point-of-care diagnostics, wearable electronics, and portable biomedical systems. He has investigated graphene nanoribbon ISFETs and vertical TFET-based ISFETs, exploring device geometry, semiconductor material selection, electrostatic control, dielectric engineering, and charge-sensitive transduction to improve sensing performance while reducing power consumption.",
      "His research experience also encompasses analog and mixed-signal integrated circuits, including operational transconductance amplifiers, low-noise amplifiers, ECG analog front ends. In addition, he has conducted research on photovoltaic technologies, including III–V multijunction solar cells, MIS solar cells, and quantum-well photovoltaic structures. His technical expertise includes SILVACO TCAD, Synopsys Sentaurus TCAD, Cadence Virtuoso and Spectre, COMSOL Multiphysics, and MATLAB.",
      "Muhammad Johirul Islam has authored and co-authored more than 50 research articles and research works, along with three book chapters. His publications cover semiconductor devices, biosensors, photovoltaic technologies, electronic circuits, and computational modeling, with contributions published through internationally recognized publishers, including ACS Publications, AIP Publishing, Springer Nature, Wiley, and IOP Publishing etc. He also serves as a peer reviewer for more than 20 international journals in semiconductor devices, nanotechnology, materials science, electronics, and applied physics.",
      "His long-term research vision is to advance low-power semiconductor devices and intelligent sensing platforms for affordable biomedical and environmental monitoring. He is particularly interested in multidisciplinary research integrating semiconductor physics, emerging materials, computational modeling, and electronic circuit design to develop next-generation biosensors and portable diagnostic technologies. He also aims to contribute to strengthening semiconductor and sensor research capabilities in Bangladesh through technological development and international academic collaboration."
    ], linkedin: "https://www.linkedin.com/in/johirul/", links: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=sdKbcQ8AAAAJ&hl=en&oi=ao" },
      { label: "ResearchGate", url: "https://www.researchgate.net/profile/Muhammad-Islam-24?ev=hdr_xprf" },
      { label: "Web of Science", url: "https://www.webofscience.com/wos/author/record/HSC-7256-2023" },
      { label: "ORCID", url: "https://orcid.org/0000-0001-8694-6187" }
    ], photo: "team/mohammad-johirul-islam.jpg" },

    // Photos are in images/team. Each member opens a full profile page (profile.html) from "View profile".
    { name: "Rifatuzzaman Apu", role: "Research Assistant", bio: "Rifatuzzaman Apu received his B.Sc. degree in Electrical and Electronic Engineering from United International University (UIU), Bangladesh. He is currently a Research Assistant in the Department of Electrical and Electronic Engineering at UIU, specializing in CMOS analog and mixed-signal IC design. His research experience includes the design, simulation, and physical layout of OTAs, LNAs, biomedical analog front-ends, a 45-nm CMOS-based fetal ECG monitoring system with machine-learning-based health assessment, a 45-nm CMOS-based leadless pacemaker, and RF circuits. He has also designed a double-balanced Gilbert mixer using the IHP SG13G2 130-nm RF CMOS technology. His technical expertise includes Cadence Virtuoso, Xschem, Xyce, and Ngspice. His research interests include low-power analog ICs, RFICs, biomedical circuits, and sensor interfaces.", linkedin: "https://www.linkedin.com/in/rifatuzzaman-apu-69230229a/", email: "rifatuzzamanapu@gmail.com", links: [{ label: "Google Scholar", url: "https://scholar.google.com/citations?user=FwOe0kAAAAAJ&hl=en" }, { label: "ResearchGate", url: "https://www.researchgate.net/profile/Rifatuzzaman-Apu?ev=hdr_xprf" }], photo: "team/rifatuzzaman-apu.jpg" },
    { name: "M. Samaun Nour Romon", role: "Undergraduate Researcher", bio: "M. Samaun Nour Romon is a final-year B.Sc. student in Electrical and Electronic Engineering at United International University (UIU), Dhaka, Bangladesh. His research focuses on edge-deployed computer vision, machine learning anomaly detection, and VLSI circuit design. Currently, he is developing an intelligent multi-camera surveillance and access-control system leveraging YOLO11 and trajectory tracking on embedded platforms (Raspberry Pi 5, ESP32), mentored by Dr. Siddique Md. Lutful Kabir. His broader technical interests span RTL design and verification (Verilog HDL) and physical layout design in Cadence Virtuoso. Alongside his research, he serves as President of the UIU Electrical and Electronic Club (UIUEEC).", linkedin: "https://www.linkedin.com/in/msamaun27/", email: "samaun.romon@gmail.com", photo: "team/samaun-nour-romon.jpg" },
    { name: "Md. Towhidur Rahaman Nahid", role: "Undergraduate Researcher", bio: [
      "Md. Towhidur Rahaman Nahid is an undergraduate student in the Department of Electrical and Electronic Engineering with research interests in Embedded Systems, Robotics, Artificial Intelligence, VLSI, and Analog Circuit Design. His work focuses on integrating machine learning with embedded systems to develop intelligent and efficient hardware-based solutions. Alongside embedded system research, he is actively involved in chip design and analog circuit development, with particular interests in low-power and low-noise circuit design.",
      "His current research activities span both embedded intelligence and integrated circuit design, where he explores hardware-software integration, efficient computing architectures, and innovative electronic systems. He also has experience working on various power electronics projects and developing practical engineering solutions."
    ], linkedin: "https://www.linkedin.com/in/md-towhidur-rahaman-nahid-267653259/", email: "towhidnahidcf@gmail.com", photo: "team/towhidur-rahaman-nahid.jpg" },
    { name: "Md. Raghib Shahiriyar Hossen Rifat", role: "Undergraduate Researcher", bio: "Raghib Shahiriyar is a final-year student of Electrical and Electronic Engineering at United International University, Dhaka. His academic and professional interests include 3D design, embedded systems, PCB design, and the Internet of Things (IoT). He has experience in mechanical modeling and product design using SOLIDWORKS and Blender, alongside embedded hardware development and Flutter-based mobile application development. As a SOLIDWORKS Certified Associate (CSWA), he has also worked on commercial PCB and 3D design projects and integrated hardware-software solutions. He is committed to developing practical engineering solutions through thoughtful design, technical expertise, and continuous learning.", linkedin: "https://www.linkedin.com/in/raghib-shahiriyar/", email: "raghib2641@gmail.com", photoFull: true, photo: "team/raghib-shahiriyar-rifat.jpg" },
    { name: "Dipu Chandra Sarker", role: "Undergraduate Researcher", bio: [
      "Dipu Chandra Sarker is an undergraduate student in the Department of Electrical and Electronic Engineering with research interests in Analog and Mixed-Signal IC Design, VLSI, Biomedical Circuits, Embedded Machine Learning Systems, and Power Electronics. His work focuses on ultra-low-power analog integrated circuit design for wearable biomedical applications. He is currently designing a nano-watt, low-noise OTA in 45-nm CMOS for wearable ECG front-ends.",
      "He has hands-on experience with the full analog design flow in Cadence Virtuoso, from schematic design to post-layout verification. He is also exploring machine learning applications for intelligent embedded systems. In addition, he has worked on several hardware projects, developing practical engineering solutions."
    ], linkedin: "https://www.linkedin.com/in/dipu-chandra-sarker-879900317/", email: "dipusarkerpalash47@gmail.com", photo: "team/dipu-chandra-sarker.jpg" },


    // Template - copy it up here, then delete the // at the start of each line:
    // { name: "Full name", role: "Research student", bio: "Two or three lines about the member.", linkedin: "https://www.linkedin.com/in/...", links: [], interest: "One line about their research", photo: "full-name.jpg" },

  ],


  // ========================================================================
  //  4. PAPERS
  //     Every paper needs  type: "ongoing"  or  type: "published".
  //     The page sorts them by type, so the order in this file does not matter.
  //     Authors: write the names in the order shown on the paper.
  //     To move an ongoing paper to Published: change type to "published",
  //     delete status and description, add venue, pages, year (and links).
  // ========================================================================
  papers: [

    // ======================================================================
    //  4A. ONGOING PAPERS
    //      Required: type, title.  Optional: status, description, overview, image, authors, contributions, links.
    //      status examples: "Data collection", "Writing", "Under review", "Accepted · ICECE"
    //      description   = one line on the tile.   overview = the short abstract shown by "View details".
    //      contributions = who did what, shown by "View details", e.g.
    //        contributions: [{ name: "Rifatuzzaman Apu", role: "Circuit design and simulation" }, { name: "Md. Iqbal Bahar Chowdhury", role: "Supervision" }]
    // ======================================================================

    // ---- Add new ongoing papers ABOVE the template below (keep the comma) ----

    // Shown in this order on the Ongoing Research page (1, 2, 3, ...).
    // In titles and overviews, _{...} is written smaller and lower (subscript), e.g. "MoS_{2}", "g_{m}/I_{D}".
    {
      type: "ongoing",
      title: "A 1-V Ultra-Low-Power Recycling Current-Reuse OTA for Wearable Analog Front-End Applications",
      short: "1-V recycling current-reuse OTA",   // short name for the project index at the top of the page
      areas: ["Analog & Mixed-Signal IC Design"],   // focus areas (titles from group.areas), used by the filter buttons
      status: "Under review",
      description: "An ultra-low-power amplifier (OTA) for the analog front-ends of wearable devices.",
      overview: "An operational transconductance amplifier (OTA) that runs from a 1-V supply at ultra-low power. A recycling current-reuse structure lets the same bias current do more work, which suits battery-powered wearable devices. The amplifier is intended as a building block for wearable analog front-ends.",
      image: "project-ota.svg",
      authors: ["Rifatuzzaman Apu", "Dipu Chandra Sarker", "Mohammad Johirul Islam", "Md. Iqbal Bahar Chowdhury"],
      contributions: [],
      links: []
    },
    {
      type: "ongoing",
      title: "A 0.9-V Ultra-Low-Power Mixed-Signal Front-End in 45-nm CMOS for Fetal ECG Monitoring Using Maternal-Triggered Blanking",
      short: "Fetal ECG front-end",
      areas: ["Analog & Mixed-Signal IC Design", "Biomedical Sensors & Biosensors"],
      status: "In progress",
      description: "A 0.9-V mixed-signal front-end that picks out the fetal heartbeat from the mother's ECG.",
      overview: "A mixed-signal front-end in 45-nm CMOS, running from a 0.9-V supply, for monitoring the fetal ECG. The mother's much stronger heartbeat is used to trigger a short blanking window, so that the weaker fetal signal can be picked out. The aim is low-power, long-term monitoring during pregnancy.",
      image: "project-fecg.svg",
      authors: ["Md. Raghib Shahiriyar Hossen Rifat", "M. Samaun Nour Romon", "Md. Towhidur Rahaman Nahid", "Rifatuzzaman Apu", "Mohammad Johirul Islam", "Md. Iqbal Bahar Chowdhury"],
      contributions: [],
      links: []
    },
    {
      type: "ongoing",
      title: "A Low-Noise CDS Analog Front-End Using Subthreshold g_{m}/I_{D} Designed OTA for Sensor",
      short: "Low-noise CDS sensor front-end",
      areas: ["Analog & Mixed-Signal IC Design", "Biomedical Sensors & Biosensors"],
      status: "Accepted · ICECE",
      venue: "ICECE (Accepted)",
      description: "A low-noise sensor front-end using correlated double sampling (CDS).",
      overview: "An analog front-end for reading out sensors. Correlated double sampling (CDS) removes offset and low-frequency noise, and the amplifier (OTA) is sized with the g_{m}/I_{D} method in the subthreshold region to keep noise and power low. The paper has been accepted at ICECE.",
      image: "project-cds.svg",
      authors: ["Rifatuzzaman Apu", "Mohammad Johirul Islam", "Md. Iqbal Bahar Chowdhury"],
      contributions: [],
      links: []
    },
    {
      type: "ongoing",
      title: "Digital Switching and Analog Response of 16 nm MoS_{2} FinFETs Compared With 45 nm Silicon CMOS",
      short: "MoS_{2} FinFET vs silicon CMOS",
      areas: ["Semiconductor Devices", "Digital IC Design"],
      status: "Under review",
      description: "Comparing MoS_{2} FinFETs with silicon CMOS for digital and analog use.",
      overview: "A study of 16-nm FinFETs with a molybdenum disulfide (MoS_{2}) channel, compared with 45-nm silicon CMOS. The devices are looked at both as digital switches and for their analog behaviour.",
      image: "project-mos2-finfet.svg",
      authors: ["Rifatuzzaman Apu", "Mohammad Johirul Islam", "Md. Iqbal Bahar Chowdhury"],
      contributions: [],
      links: []
    },
    {
      type: "ongoing",
      title: "Deep-Nanoscale Electrostatic Engineering of InP Cylindrical Gate-All-Around FETs with Bilayer Gate Dielectrics",
      short: "InP cylindrical GAA FET",
      areas: ["Semiconductor Devices"],
      status: "Under review",
      description: "Indium phosphide gate-all-around transistors with a two-layer gate dielectric.",
      overview: "A device study of cylindrical gate-all-around (GAA) FETs with an indium phosphide (InP) channel at deep-nanoscale sizes. It looks at how a two-layer (bilayer) gate dielectric shapes the electrostatics of the channel.",
      image: "project-inp-gaa.svg",
      authors: ["Dipu Chandra Sarker", "Md. Mazharul Islam Chowdhury", "Omar Faysal Ornob", "Zihadul Islam Shihab", "Rifatuzzaman Apu", "Mohammad Johirul Islam", "Md. Iqbal Bahar Chowdhury"],
      contributions: [],
      links: []
    },
    {
      type: "ongoing",
      title: "A 14 nm In_{0.53}Ga_{0.47}As Gate-All-Around FET With an Al_{2}O_{3}/HfO_{2} Stacked Gate and a Dual-κ Underlap Spacer",
      short: "14-nm InGaAs GAA FET",
      areas: ["Semiconductor Devices"],
      status: "Writing",
      description: "Underlaps and a dual-κ spacer stop electrons tunnelling straight from source to drain in a 14-nm InGaAs GAA FET.",
      overview: "At a 14-nm gate, electrons can tunnel straight through the short source-to-drain barrier of an In_{0.53}Ga_{0.47}As gate-all-around FET. Quantum-transport (NEGF) simulations show that 3-nm undoped underlaps under a dual-κ spacer, with an Al_{2}O_{3}/HfO_{2} gate stack, bring the subthreshold swing down from 65.4 to 60.33 mV/dec, close to the ideal limit. The model is ballistic and trap-free, so the figures are best-case estimates.",
      image: "project-ingaas-gaa.svg",
      authors: ["Sanjit Debnath Srijon", "Md. Jahidul Islam Akash", "Md. Raghib Shahiriyar Hossen Rifat", "M. Samaun Nour Romon", "Md. Towhidur Rahaman Nahid", "Md. Iqbal Bahar Chowdhury"],
      contributions: [],
      links: []
    },

    {
      type: "ongoing",
      title: "A 45-nm CMOS Chopper-Stabilized Low-Noise Amplifier for High-Sensitivity Measurement of Low-Frequency Biomedical Signals",
      short: "Chopper-stabilized LNA",
      areas: ["Analog & Mixed-Signal IC Design", "Biomedical Sensors & Biosensors"],
      status: "Under review",
      description: "A chopper-stabilized low-noise amplifier for slow, weak biomedical signals.",
      overview: "A low-noise amplifier in 45-nm CMOS for measuring weak, low-frequency biomedical signals. Chopper stabilization moves the signal away from the amplifier's offset and 1/f noise before it is amplified, then brings it back, so that very slow signals can be measured with high sensitivity.",
      image: "project-chopper-lna.svg",
      authors: ["Mohammad Johirul Islam", "Rifatuzzaman Apu", "Md. Iqbal Bahar Chowdhury"],
      contributions: [],
      links: []
    },

    {
      type: "ongoing",
      title: "A Compact, Low-Power, Highly-Sensitive Analog Front End Circuit for Blood-Glucose-Level Measurement",
      short: "Glucose-sensing analog front end",
      areas: ["Analog & Mixed-Signal IC Design", "Biomedical Sensors & Biosensors"],
      status: "Under review",
      description: "A small, low-power analog front end that reads the tiny signal of a blood-glucose sensor.",
      overview: "An analog front end for measuring blood-glucose level. The aim is a circuit that is compact and low in power, so that it suits portable and wearable glucose monitoring, while staying sensitive enough to read the very small signal coming from the glucose sensor.",
      image: "project-glucose-afe.svg",
      authors: ["Md. Shahed Amin", "Mohammad Johirul Islam", "Rifatuzzaman Apu", "Md. Iqbal Bahar Chowdhury"],
      contributions: [],
      links: []
    },

    // Template - copy it up here, then delete the // at the start of each line:
    // {
    //   type: "ongoing",
    //   title: "Paper title",
    //   short: "Short name",
    //   areas: ["Analog & Mixed-Signal IC Design"],
    //   status: "Writing",
    //   description: "One line about the topic, shown on the tile.",
    //   overview: "Two or three general lines shown by View details. No results before publication.",
    //   image: "project-name.jpg",
    //   authors: ["Member name", "Member name", "Md. Iqbal Bahar Chowdhury"],
    //   contributions: [],
    //   links: []
    // },


    // ======================================================================
    //  4B. PUBLISHED PAPERS
    //      Required: type, title, year.  Optional: date, kind, venue, pages, description, image, authors, url, links.
    //      They appear on the Publications page, newest year first.
    // ======================================================================

    // ---- Add new published papers ABOVE the template below (keep the comma) ----

    // Newest first. "url" is where a click on the paper's card goes (the publisher's page, via its DOI).
    // "description" is the short text shown on the cards (home page and Publications page).
    // Details below were checked against each paper's DOI record (Crossref).

    // Research Square PREPRINT (version 1, not yet in a journal).
    {
      type: "published",
      title: "A BDPR-Feedback-Based LNA with Programmable RF Metrics in Real-World Settings for Wideband Wireless Communication Systems",
      venue: "Research Square (preprint, version 1)",
      pages: "",
      year: 2026,
      date: "2026-10-14",
      kind: "Preprint",
      description: "A low-voltage (0.6 V), low-power low-noise amplifier for 1.8-4.0 GHz wideband wireless systems, with a tunable bulk-driven pseudo-resistor feedback. Simulations show a 1.66 dB noise figure and 14.18 dB gain at 3.6 GHz while using 6 mW.",
      image: "papers/researchsquare-bdpr-lna.jpg",   // first page of the preprint
      authors: ["Md. Iqbal Bahar Chowdhury", "Rifatuzzaman Apu", "Muhammad Johirul Islam", "Ho Soonmin"],
      url: "https://doi.org/10.21203/rs.3.rs-11078284/v1",
      links: [{ label: "DOI", url: "https://doi.org/10.21203/rs.3.rs-11078284/v1" }]
    },

    {
      type: "published",
      title: "Optimized rGO/NiCoFe2O4 nanocomposites synthesized via sol\u2013gel auto-combustion for supercapacitor applications",
      venue: "Scientific Reports, vol. 16, no. 1",
      pages: "Art. 25554",
      year: 2026,
      date: "2026-06-04",
      kind: "Journal article",
      description: "Composition-tuned rGO/NiCoFe2O4 nanocomposites made by a modified Hummers' method and sol\u2013gel auto-combustion. In 3 M KOH the optimized RNC80 sample reaches a specific capacitance of 275 F/g (GCD) and 250 F/g (CV).",
      image: "papers/scientific-reports-rgo-nicofe2o4.jpg",   // first page of the paper
      authors: ["Sajid Naeem", "Novman Nabeel", "Prabhpreet Kaur", "Alok Jain", "Kailash Chandra Juglan", "Dilawar Husain", "Ho SoonMin", "Md. Iqbal Bahar Chowdhury"],
      url: "https://doi.org/10.1038/s41598-026-56424-6",
      links: [{ label: "DOI", url: "https://doi.org/10.1038/s41598-026-56424-6" }]
    },

    {
      type: "published",
      title: "A Subpicowatt Vertical Tunnel FET pH Sensor with Near-Nernstian Sensitivity for Point-of-Care Diagnostics",
      venue: "ACS Applied Electronic Materials, vol. 8, no. 8",
      pages: "pp. 3530-3543",
      year: 2026,
      date: "2026-04-13",
      kind: "Journal article",
      description: "A vertical tunnel FET pH sensor that works at subpicowatt power and responds close to the ideal Nernstian limit, aimed at point-of-care diagnostics.",
      image: "papers/acs-aem-tunnel-fet-ph-sensor.jpg",   // figures from the paper's supporting information (the paper PDF was not available)
      imageAlt: "Device schematic, circuit and simulation plots from the paper's supporting information",   // optional description of the picture for screen readers
      authors: ["Muhammad Johirul Islam", "Md. Iqbal Bahar Chowdhury"],
      url: "https://doi.org/10.1021/acsaelm.6c00117",
      links: [{ label: "DOI", url: "https://doi.org/10.1021/acsaelm.6c00117" }]
    },

    {
      type: "published",
      title: "A 0.9 V, Ultra-Low-Power OTA with Low NEF and High CMRR for Batteryless Biomedical Front-Ends",
      venue: "Electronics (MDPI), vol. 14, no. 22",
      pages: "Art. 4520",
      year: 2025,
      date: "2025-11-19",
      kind: "Journal article",
      description: "An ultra-low-power operational transconductance amplifier for batteryless biomedical front-ends. Post-layout simulations in 45 nm CMOS at 0.9 V show 49.3 nW power, 144.9 dB CMRR and a noise efficiency factor of 1.023.",
      image: "papers/electronics-ota-batteryless.jpg",   // first page of the paper
      authors: ["Md. Zubair Alam Emon", "Rifatuzzaman Apu", "Mohamed B. Elamien"],
      url: "https://doi.org/10.3390/electronics14224520",
      links: [{ label: "DOI", url: "https://doi.org/10.3390/electronics14224520" }]
    },

    // Template - copy it up here, then delete the // at the start of each line:
    // {
    //   type: "published",
    //   title: "Paper title",
    //   venue: "Journal or conference name",
    //   pages: "pp. 1-4",
    //   year: 2027,
    //   date: "2027-03-15",              // optional, used for sorting and shown as month and year
    //   kind: "Journal article",         // or "Preprint", "Conference paper", ... (used for the filter on the Publications page)
    //   description: "One or two short lines about the paper.",
    //   image: "papers/paper-name.jpg",   // thumbnail of the first page of the paper (optional)
    //   imageAlt: "First page of the paper",   // optional: what the picture shows, for screen readers
    //   authors: ["Md. Iqbal Bahar Chowdhury", "Member name", "Member name"],
    //   url: "https://doi.org/...",   // where a click on the card goes (publisher's page)
    //   links: [{ label: "DOI", url: "https://doi.org/..." }]
    // },

  ]
};
