export interface ExperienceItem {
  position: string;
  company: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  active?: boolean;
}

export interface ProjectItem {
  id: number;
  number: string;
  title: string;
  category: string;
  technologies: string;
  image: string;
  summary: string;
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface ArsenalTool {
  name: string;
  category: string;
  icon: string;
  note: string;
}

export interface AwardItem {
  title: string;
  issuer: string;
  detail: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export interface CertificateDocument {
  id: string;
  tier: "flagship" | "specialized" | "cloud" | "foundation";
  tierLabel: string;
  title: string;
  category:
  | "Law Enforcement"
  | "Security & Pentesting"
  | "Govt & Leadership"
  | "Cloud & AI"
  | "Diplomas";
  badgeLabel: string;
  issuer: string;
  signedBy: string;
  date: string;
  credentialId?: string;
  description: string;
  fileUrl: string;
  fileType: "pdf" | "image";
  verifyUrl?: string;
}

export interface FieldEngagementItem {
  id: string;
  domain: "Defense" | "Law Enforcement";
  badge: string;
  title: string;
  authority: string;
  location: string;
  project: string;
  date?: string;
  description: string;
  image: string;
  opsecNote?: string;
}

export interface WriteupItem {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  tags: string[];
  diagram: string;
  codeTitle: string;
  codeLanguage: string;
  codeSnippet: string;
  sections: {
    heading: string;
    points: string[];
  }[];
}

export interface LinkedInRecommendation {
  id: string;
  name: string;
  initials: string;
  avatar?: string;
  linkedinUrl?: string;
  verifiedLinkedIn?: boolean;
  roleTag: string;
  orgBadge: string;
  headline: string;
  affiliation: string;
  date: string;
  relationship: string;
  quote: string[];
}

export const config = {
  developer: {
    name: "Samir",
    fullName: "Samir Raja",
    alias: "cyber07",
    title: "Cyber Security Researcher & Digital Forensics Analyst",
    description:
      "BCA Cyber Security student with hands-on experience in law enforcement digital forensics, network packet analysis, and custom security tool development. Published researcher in VoIP/WebRTC network forensics building OSINT and forensic utilities used in police workflows.",
    education: "BCA (Cyber Security) — Noida International University (Jul 2025 – May 2028)",
    coursework:
      "C, Python, Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks",
    resumeUrl: "/Samir-Raja-Resume.pdf",
    pantherUrl: "https://shafiyabad-portal.vercel.app/",
  },
  social: {
    github: "https://github.com/samir07niu",
    email: "samircyber0007@gmail.com",
    location: "Greater Noida, Uttar Pradesh, India",
  },
  affiliations: [
    "Defence Cyber Agency (DCyA · TechSangam 2026)",
    "Uttar Pradesh Police (APCSIP-2026)",
    "UPSIFS · TechSangam 2026",
    "Indian Army Signals Demo (J&K)",
    "OPSWAT Academy",
    "Amazon Web Services (AWS)",
    "MyGov (MeitY, Govt. of India)",
    "NASA Open Science",
    "FutureCrime Summit 2026",
  ],
  about: {
    title: "About Me",
    description: `I am Samir Raja, a BCA (Cyber Security) student at Noida International University (NIU), Greater Noida, with hands-on experience in law enforcement digital forensics, network packet analysis, and custom security tool engineering.

During my on-site cybersecurity internship with Uttar Pradesh Police (APCSIP-2026, Amroha), I engineered custom forensic and investigation tools deployed directly into active law enforcement workflows and received an Official Letter of Appreciation from the Superintendent of Police (IPS), Amroha. Alongside handling cybercrime operations, VAPT, and Red Team simulations at X Cyber Squad, I lead campus developer enablement as an AWS Student Builder Campus & Group Leader and published VoIP/WebRTC network forensics research on Medium.`,
  },
  coreDomains: [
    {
      code: "01",
      title: "Digital Forensics & Law Enforcement Triage",
      detail:
        "Custom forensic investigation tooling, evidence triage, and OSINT workflows built for active law enforcement operations.",
    },
    {
      code: "02",
      title: "Network Forensics & WebRTC Analysis",
      detail:
        "Packet sniffing, protocol dissection with Scapy and Wireshark, and mapping VoIP/WebRTC relay paths (O.D.I.N.).",
    },
    {
      code: "03",
      title: "VAPT, Red Teaming & Mobile Research",
      detail:
        "Cybercrime operations, vulnerability assessment, Red Team simulations, and custom APK-based mobile exploitation research.",
    },
    {
      code: "04",
      title: "Edge-AI & Security Tool Engineering",
      detail:
        "Developing Python/C utilities, FastAPI backends, Kotlin edge nodes (KAVACH X), and remote diagnostic systems.",
    },
  ],
  flagship: {
    badge: "Flagship OSINT Framework",
    title: "NetWatch OSINT Suite",
    tagline:
      "Modular Forensic & OSINT Framework automating 50–100 simultaneous target scans",
    description:
      "Built under expert mentorship to extract actionable metadata—including meeting codes and investigative logs—from dead links while automating 50–100 simultaneous target scans for forensic triage and OSINT workflows.",
    image: "/images/project-1.webp",
    audience: "Law Enforcement Workflows · OSINT Analysts · Forensic Triage",
    modules: [
      {
        code: "M-01",
        title: "Dead-Link Metadata Extraction",
        detail:
          "Extracts residual metadata, meeting codes, and investigative logs from dead or archived links.",
      },
      {
        code: "M-02",
        title: "50–100 Parallel Target Scans",
        detail:
          "Automates 50–100 simultaneous target scans to accelerate digital footprint correlation.",
      },
      {
        code: "M-03",
        title: "Modular Forensic Architecture",
        detail:
          "Engineered in Python under expert mentorship for repeatable investigative pipelines.",
      },
    ],
    repoUrl: "https://github.com/samir07niu",
  },
  awards: [
    {
      title: "DIG Recognition — TechSangam 2026 Cybersecurity Summit",
      issuer: "Shri Ashish Tiwari, IPS — DIG, Technical Services HQ, Lucknow",
      detail:
        'Presented with the book "Securing Bharat Against All Cyber Threats" by Shri Ashish Tiwari, IPS at UPSIFS, Lucknow.',
    },
    {
      title: "Official Letter of Appreciation (IPS)",
      issuer: "Shri Lakhan Singh Yadav, IPS — SP, Amroha",
      detail:
        "Awarded for technical contributions to national digital security during Uttar Pradesh Police (APCSIP-2026).",
    },
    {
      title: "Certificate of Appreciation (Ex-IPS) — FutureCrime Summit 2026",
      issuer: "Prof. Triveni Singh (Ex-IPS) · Chief Mentor, FCRF",
      detail:
        "Awarded at Bharat Mandapam, New Delhi (Aug 6–7, 2026) for dedicated support and contributions to FutureCrime Summit 2026.",
    },
    {
      title: "FutureCrime Summit 2026 Appreciation Award (IPS)",
      issuer: "Ritvik Srivastava, IPS — SP, Dhanbad",
      detail:
        "Received FutureCrime Summit 2026 appreciation trophy & recognition from IPS Ritvik Srivastava (SP Dhanbad) at Bharat Mandapam, New Delhi.",
    },
    {
      title: "1st Prize (Best Innovation) — AI & Automation",
      issuer: "Code Odyssey Hackathon 2026",
      detail:
        "Secured 1st place in the AI & Automation track for building Project Kavach (KAVACH X).",
    },
    {
      title: "1st Prize — National Science Day 2026 Ideathon",
      issuer: "Lead Architect · Project Valkyrie",
      detail:
        "Awarded 1st place as Lead Architect for designing Project Valkyrie.",
    },
    {
      title: "Best Cyber Content Creator Award (APCSIP-2026)",
      issuer: "DSP Anjali Kataria · Amroha Police (U.P. Police)",
      detail:
        "Awarded Certificate of Appreciation & Best Content Creator recognition by DSP Anjali Kataria during the Amroha Police Cyber Security Internship Program 2026.",
    },
  ] as AwardItem[],
  certifications: [
    {
      name: "OSForensics Triage Certification (OSFTC)",
      issuer: "PassMark / Digital Forensics (Listed on Resume)",
    },
  ] as CertificationItem[],
  verifiedCertificates: [
    /* ================= TIER 1: HIGHEST PRESTIGE & FLAGSHIP VALUE ================= */
    {
      id: "amroha-police-completion",
      tier: "flagship",
      tierLabel: "Top Tier · Law Enforcement",
      title:
        "Amroha Police Cyber Security Internship Program 2026 (APCSIP-2026)",
      category: "Law Enforcement",
      badgeLabel: "Internship Completion",
      issuer: "Uttar Pradesh Police · Amroha Police (U.P.)",
      signedBy: "Shri Lakhan Singh Yadav (Superintendent of Police, Amroha)",
      date: "June 2026",
      credentialId: "Intern ID: APCSIP/2026/836",
      description:
        "Official completion certificate for the Amroha Police Cyber Security Internship Program 2026 recognizing on-site dedication and operational contributions.",
      fileUrl: "/certificates/amroha-police-internship-completion.jpg",
      fileType: "image",
    },
    {
      id: "up-police-odin",
      tier: "flagship",
      tierLabel: "Top Tier · Law Enforcement",
      title:
        "Letter of Project Recognition — O.D.I.N. (Tactical Forensic Suite)",
      category: "Law Enforcement",
      badgeLabel: "Project Recognition",
      issuer: "Uttar Pradesh Police · APCSIP-2026 (Amroha)",
      signedBy: "Lakhan Singh Yadav, IPS (Superintendent of Police, Amroha)",
      date: "22 June 2026",
      credentialId: "Ref: APCSIP/2026/LOR/836 · Intern ID: 836",
      description:
        "Formal recognition for developing O.D.I.N. — Offensive Digital Intelligence Network (Tactical Forensic Suite) under APCSIP-2026 in Cyber Security.",
      fileUrl: "/certificates/up-police-apcsip-odin-recognition.pdf",
      fileType: "pdf",
    },
    {
      id: "opswat-icip",
      tier: "flagship",
      tierLabel: "Top Tier · Global Security Cert",
      title:
        "Introduction to Critical Infrastructure Protection (ICIP) — 0.50 CPE",
      category: "Security & Pentesting",
      badgeLabel: "OPSWAT Certified",
      issuer: "OPSWAT Academy",
      signedBy: "Benny Czarny (CEO) & Irfan Shakeel (VP Training)",
      date: "16 October 2026 (Valid till Oct 2027)",
      credentialId: "Certificate ID: oc4fQCcYsw",
      description:
        "Industry-recognized OPSWAT Academy credential covering Critical Infrastructure Protection (CIP) and OT/ICS cybersecurity standards.",
      fileUrl: "/certificates/opswat-icip.jpg",
      fileType: "image",
      verifyUrl: "https://learn.opswatacademy.com/certificate/oc4fQCcYsw",
    },
    {
      id: "aws-group-leader",
      tier: "flagship",
      tierLabel: "Top Tier · Global Cloud Leadership",
      title: "Official Appointment — AWS Student Builder Group Leader",
      category: "Cloud & AI",
      badgeLabel: "Official Appointment",
      issuer: "Amazon Web Services (AWS)",
      signedBy: "Jess Gilmore (AWS Student Builder Groups, Seattle, USA)",
      date: "21 September 2026",
      credentialId: "Noida International University",
      description:
        "Official appointment letter from Amazon Web Services HQ certifying Samir Raja as an AWS Student Builder Group Leader.",
      fileUrl: "/certificates/aws-student-builder-group-leader.pdf",
      fileType: "pdf",
    },
    {
      id: "mygov-campus-ambassador",
      tier: "flagship",
      tierLabel: "Top Tier · Govt. of India",
      title: "MyGov Campus Ambassador — Ministry of Electronics & IT (MeitY)",
      category: "Govt & Leadership",
      badgeLabel: "Govt. of India",
      issuer: "MyGov · Ministry of Electronics & Information Technology",
      signedBy: "Akash Tripathi, IAS (CEO, MyGov)",
      date: "Official Appointment",
      credentialId: "MeitY · Azadi Ka Amrit Mahotsav · G20",
      description:
        "Certified as a MyGov Campus Ambassador by MeitY, Government of India, contributing to national digital outreach initiatives.",
      fileUrl: "/certificates/mygov-campus-ambassador.jpg",
      fileType: "image",
    },
    {
      id: "fcrf-futurecrime-2026",
      tier: "flagship",
      tierLabel: "Top Tier · National Summit",
      title: "Certificate of Appreciation — FutureCrime Summit 2026",
      category: "Govt & Leadership",
      badgeLabel: "Appreciation",
      issuer: "Future Crime Research Foundation (FCRF)",
      signedBy: "Prof. Triveni Singh, Ex-IPS (Chief Mentor, FCRF)",
      date: "6–7 August 2026",
      credentialId: "Bharat Mandapam, Pragati Maidan, New Delhi",
      description:
        "Awarded for valuable contribution and dedicated support at FutureCrime Summit 2026 held at Bharat Mandapam, New Delhi.",
      fileUrl: "/certificates/futurecrime-summit-2026-fcrf.pdf",
      fileType: "pdf",
    },

    /* ================= TIER 2: SPECIALIZED OFFENSIVE SECURITY & GLOBAL SCIENCE ================= */
    {
      id: "redteam-op-mgmt",
      tier: "specialized",
      tierLabel: "High Value · Offensive Security",
      title: "Introduction to Red Team Operation Management",
      category: "Security & Pentesting",
      badgeLabel: "Red Team Leaders",
      issuer: "Red Team Leaders",
      signedBy: "Joao A Santos (Founder & Instructor)",
      date: "18 July 2026",
      credentialId: "ID: 66a4e2f987142ecb",
      description:
        "Verified completion covering Red Team operation planning, adversary simulation management, and engagement lifecycle.",
      fileUrl: "/certificates/redteam-operation-management.jpg",
      fileType: "image",
      verifyUrl:
        "https://courses.redteamleaders.com/completion/66a4e2f987142ecb",
    },
    {
      id: "cappriciosec-ceh",
      tier: "specialized",
      tierLabel: "High Value · 42-Hr Pentesting",
      title: "Cybersecurity & Ethical Hacking (42 Hours Practical Training)",
      category: "Security & Pentesting",
      badgeLabel: "CappricioSec University",
      issuer: "CappricioSec University (MSME Regd.)",
      signedBy: "Karthikeyan V (Founder & CEO)",
      date: "27 March 2026",
      credentialId: "ID: 386492ffd326e55b5546",
      description:
        "42-hour hands-on curriculum covering Linux, Go, Python, Social Engineering, Wi-Fi, Web/API/Mobile App Pentesting, Active Directory, RF & IoT Hacking.",
      fileUrl: "/certificates/cappriciosec-ceh.jpg",
      fileType: "image",
    },
    {
      id: "nasa-open-science",
      tier: "specialized",
      tierLabel: "High Value · NASA Achievement",
      title: "NASA Open Science Essentials — Certificate of Achievement",
      category: "Govt & Leadership",
      badgeLabel: "NASA SMD",
      issuer: "National Aeronautics and Space Administration (NASA)",
      signedBy: "Dr. Nicola Fox (NASA Associate Administrator)",
      date: "17 August 2026",
      credentialId: "Science Mission Directorate",
      description:
        "Awarded by NASA's Science Mission Directorate for completing the Open Science Essentials curriculum and contributing to open science.",
      fileUrl: "/certificates/nasa-open-science-essentials.jpg",
      fileType: "image",
    },
    {
      id: "red-team-biohacking",
      tier: "specialized",
      tierLabel: "Specialized · Red Team",
      title: "Biohacking Essentials — Certificate of Completion",
      category: "Security & Pentesting",
      badgeLabel: "Red Team Leaders",
      issuer: "Red Team Leaders",
      signedBy: "Joao A Santos (Founder & Instructor)",
      date: "16 August 2026",
      credentialId: "ID: 5c9920f6349a6167",
      description:
        "Technical course completion in Biohacking Essentials covering offensive hardware/bio-interface security fundamentals.",
      fileUrl: "/certificates/biohacking-essentials-redteamleaders.pdf",
      fileType: "pdf",
      verifyUrl:
        "https://courses.redteamleaders.com/completion/5c9920f6349a6167",
    },
    {
      id: "dg-interns-hub",
      tier: "specialized",
      tierLabel: "Industry Internship · 3 Months",
      title: "Certificate of Internship in Cybersecurity (3 Months)",
      category: "Security & Pentesting",
      badgeLabel: "MSME Recognized",
      issuer: "DG Interns Hub (MSME)",
      signedBy: "Dhruv Dolasiya (Founder)",
      date: "1 Aug 2026 – 31 Oct 2026",
      credentialId: "Completed with Outstanding Remarks",
      description:
        "3-month Cybersecurity internship completed with outstanding remarks covering practical security operations and assessments.",
      fileUrl: "/certificates/dg-interns-hub-cybersecurity.jpg",
      fileType: "image",
    },

    /* ================= TIER 3: CLOUD, AI AGENTS & DATABASE ================= */
    {
      id: "aws-bedrock-mcp",
      tier: "cloud",
      tierLabel: "Cloud & AI Agents",
      title:
        "Integrating Amazon Bedrock Agents with MCP Servers (Strands Agents SDK)",
      category: "Cloud & AI",
      badgeLabel: "AWS Training",
      issuer: "Amazon Web Services (AWS) Training & Certification",
      signedBy: "AWS Training & Certification",
      date: "12 October 2026",
      description:
        "Technical completion covering Amazon Bedrock agent architectures integrated with Model Context Protocol (MCP) servers.",
      fileUrl: "/certificates/aws-bedrock-mcp-strands.jpg",
      fileType: "image",
    },
    {
      id: "aws-claude-platform",
      tier: "cloud",
      tierLabel: "Cloud & AI",
      title: "Introduction to Claude Platform on AWS",
      category: "Cloud & AI",
      badgeLabel: "AWS Training",
      issuer: "Amazon Web Services (AWS) Training & Certification",
      signedBy: "AWS Training & Certification",
      date: "13 October 2026",
      description:
        "Completion certificate covering foundation model integration and workflows on the AWS Claude platform.",
      fileUrl: "/certificates/aws-claude-platform.jpg",
      fileType: "image",
    },
    {
      id: "aws-sbcl-6week",
      tier: "cloud",
      tierLabel: "Cloud Leadership",
      title: "AWS SBCL 6-Week Campus Programme — Completion Certificate",
      category: "Cloud & AI",
      badgeLabel: "AWS SBCL",
      issuer: "Amazon Web Services (AWS) · Dept. of CS/IT, NIU",
      signedBy: "Under guidance of Chandrika Kamble",
      date: "2026",
      credentialId: "Noida International University",
      description:
        "Completed the 6-week AWS Student Builder Campus Leader programme driving cloud and AI awareness on campus.",
      fileUrl: "/certificates/aws-sbcl-6week-completion.pdf",
      fileType: "pdf",
    },
    {
      id: "mongodb-core",
      tier: "cloud",
      tierLabel: "Database Architecture",
      title: "MongoDB Overview: Core Concepts and Architecture",
      category: "Cloud & AI",
      badgeLabel: "Credly Verified",
      issuer: "MongoDB, Inc.",
      signedBy: "Raghu Viswanathan (VP, Education, MongoDB)",
      date: "28 July 2026",
      credentialId: "Credly Badge: 39f4821d-b855-4c08-bd1e-9d1aa7553371",
      description:
        "Verified MongoDB skill badge covering document database architecture, indexing, and core concepts.",
      fileUrl: "/certificates/mongodb-core-architecture.jpg",
      fileType: "image",
      verifyUrl:
        "https://www.credly.com/badges/39f4821d-b855-4c08-bd1e-9d1aa7553371",
    },

    /* ================= TIER 4: FOUNDATIONAL 12-MONTH DIPLOMAS ================= */
    {
      id: "stp-web-dev",
      tier: "foundation",
      tierLabel: "12-Month Diploma · Grade A",
      title: "Diploma in Web Development Course (12 Months — Grade A)",
      category: "Diplomas",
      badgeLabel: "MSME · ISO 9001:2015",
      issuer: "STP Computer Education (Regd. Ministry of MSME, GoI)",
      signedBy: "Director Signature & Stamp",
      date: "Aug 2024 – Aug 2025 (Issued 17 Aug 2025)",
      credentialId: "Diploma No. 408487 · Reg No. 287004",
      description:
        "12-month foundational diploma in Web Development completed with Grade A.",
      fileUrl: "/certificates/stp-web-dev-diploma.jpg",
      fileType: "image",
    },
    {
      id: "stp-adca",
      tier: "foundation",
      tierLabel: "12-Month Diploma · Grade A",
      title: "ADCA (Advanced Diploma in Computer Applications — Grade A)",
      category: "Diplomas",
      badgeLabel: "MSME · ISO 9001:2015",
      issuer: "STP Computer Education (Regd. Ministry of MSME, GoI)",
      signedBy: "Director Signature & Stamp",
      date: "Dec 2024 – Dec 2025 (Issued 18 Dec 2025)",
      credentialId: "Diploma No. 416199 · Reg No. 708167",
      description:
        "12-month Advanced Diploma in Computer Applications completed with Grade A.",
      fileUrl: "/certificates/stp-adca-diploma.jpg",
      fileType: "image",
    },
  ] as CertificateDocument[],
  fieldEngagements: [
    {
      id: "upsifs-rear-admiral-sanjay-sachdeva",
      domain: "Defense",
      badge: "Director General, DCyA · Indian Navy",
      title:
        "Interaction with Rear Admiral Sanjay Sachdeva, NM — DG, Defence Cyber Agency",
      authority:
        "Rear Admiral Sanjay Sachdeva, NM · Senior Flag Officer, Indian Navy & DG, Defence Cyber Agency (DCyA)",
      location:
        "UPSIFS (U.P. State Institute of Forensic Science), Lucknow",
      project:
        "TechSangam 2026 Cybersecurity Summit — National Cyber Defense Forum",
      date: "TechSangam 2026",
      description:
        "Privileged to meet Rear Admiral Sanjay Sachdeva, NM, Senior Officer in the Indian Navy and Director General of the Defence Cyber Agency (DCyA), during TechSangam 2026 at UPSIFS, Lucknow — a defining milestone supporting national cyber defense and security research.",
      image: "/gallery/upsifs-rear-admiral-sanjay-sachdeva-dcya.jpg",
    },
    {
      id: "futurecrime-brigadier-diven-makhija",
      domain: "Defense",
      badge: "Senior Defense Leadership · Bharat Mandapam",
      title:
        "Interaction with Brigadier Diven Makhija (Indian Army) at FutureCrime Summit 2026",
      authority: "Brigadier Diven Makhija · Senior Officer, Indian Army",
      location: "Bharat Mandapam (Auditorium-1), Pragati Maidan, New Delhi",
      project:
        "FutureCrime Summit 2026 — National Defense & Cyber Security Forum",
      date: "6–7 August 2026",
      description:
        "Privileged to meet and exchange perspectives on national cyber defense and emerging security challenges with Brigadier Diven Makhija, Senior Officer in the Indian Army, at FutureCrime Summit 2026, Bharat Mandapam.",
      image: "/gallery/futurecrime-brigadier-diven-makhija.jpg",
    },
    {
      id: "jammu-army-kavach-demo",
      domain: "Defense",
      badge: "Defense Demonstration · J&K",
      title:
        "Live Demonstration of Project Kavach (KAVACH X) to Indian Army Officers",
      authority: "Indian Army (Corps of Signals) · Officer Japjeet Singh",
      location: "University of Jammu, Jammu & Kashmir",
      project: "Project Kavach (Autonomous Edge-AI & Incident Forensics)",
      description:
        "Conducted a live technical walkthrough of Project Kavach—an edge-AI ANPR surveillance and incident forensics architecture—for Indian Army personnel including Officer Japjeet Singh at the University of Jammu.",
      image: "/gallery/kavach-jammu-army-demo.jpg",
      opsecNote: "Faces redacted per defense operational security protocol",
    },
    {
      id: "jammu-army-kavach-handshake",
      domain: "Defense",
      badge: "Field Briefing · University of Jammu",
      title:
        "Technical Interaction & Appreciation with Indian Army Officials (J&K)",
      authority: "Indian Army (Corps of Signals) · Officer Japjeet Singh",
      location: "University of Jammu, Jammu & Kashmir",
      project: "Project Kavach — Defense & Field Forensics Architecture",
      description:
        "Engaged with Indian Army Signals officers following the Project Kavach technical briefing at the University of Jammu, discussing real-world edge-AI surveillance and field deployment requirements.",
      image: "/gallery/kavach-jammu-army-handshake.jpg",
      opsecNote: "Identities masked per defense operational security protocol",
    },
    {
      id: "upsifs-dig-ashish-tiwari",
      domain: "Law Enforcement",
      badge: "DIG Recognition · TechSangam 2026",
      title:
        'Receiving "Securing Bharat Against All Cyber Threats" from Shri Ashish Tiwari, IPS (DIG)',
      authority:
        "Shri Ashish Tiwari, IPS · DIG, Technical Services Headquarters, Lucknow",
      location:
        "UPSIFS (U.P. State Institute of Forensic Science), Lucknow",
      project:
        'TechSangam 2026 Cybersecurity Summit — "Securing Bharat Against All Cyber Threats"',
      date: "TechSangam 2026",
      description:
        'Honored to receive the book "Securing Bharat Against All Cyber Threats" directly from Shri Ashish Tiwari, IPS (DIG, Technical Services Headquarters, Lucknow) during the TechSangam 2026 Cybersecurity Summit at UPSIFS.',
      image: "/gallery/upsifs-dig-ashish-tiwari-ips.jpg",
    },
    {
      id: "futurecrime-bharat-mandapam",
      domain: "Law Enforcement",
      badge: "National Summit · Bharat Mandapam",
      title:
        "Appreciation from Prof. Triveni Singh (Ex-IPS) at FutureCrime Summit 2026",
      authority: "Prof. Triveni Singh (Ex-IPS) · Chief Mentor, FCRF",
      location: "Bharat Mandapam, Pragati Maidan, New Delhi",
      project: "FutureCrime Summit 2026 — Cybercrime & Digital Security",
      date: "6–7 August 2026",
      description:
        "Received the official FutureCrime Summit 2026 Certificate of Appreciation directly from Prof. Triveni Singh (Ex-IPS, Chief Mentor, FCRF) at Bharat Mandapam, New Delhi.",
      image: "/gallery/futurecrime-bharat-mandapam-triveni-singh.jpg",
    },
    {
      id: "futurecrime-ips-ritvik-srivastava",
      domain: "Law Enforcement",
      badge: "IPS Appreciation · Bharat Mandapam",
      title:
        "FutureCrime Summit 2026 Appreciation from IPS Ritvik Srivastava (SP Dhanbad)",
      authority: "Ritvik Srivastava, IPS · Superintendent of Police, Dhanbad",
      location: "Bharat Mandapam, Pragati Maidan, New Delhi",
      project: "FutureCrime Summit 2026 — FCRF Recognition Award",
      date: "6–7 August 2026",
      description:
        "Honored with the FutureCrime Summit 2026 Appreciation Award presented by IPS Ritvik Srivastava (SP, Dhanbad) at Bharat Mandapam, New Delhi.",
      image: "/gallery/futurecrime-ips-ritvik-srivastava.jpg",
    },
    {
      id: "amroha-sp-appreciation-letter",
      domain: "Law Enforcement",
      badge: "SP Appreciation Letter · APCSIP-2026",
      title:
        "Receiving Official Letter of Appreciation (Issued by Shri Lakhan Singh Yadav, IPS — SP Amroha)",
      authority:
        "Issued by Shri Lakhan Singh Yadav, IPS (SP Amroha) · Presented by DSP Anjali Kataria & IPS Officer",
      location: "Amroha Police Cyber Cell, Uttar Pradesh",
      project:
        "APCSIP-2026 — Technical Contributions to National Digital Security",
      date: "June–July 2026",
      description:
        "Received the Official Letter of Appreciation issued by Superintendent of Police Shri Lakhan Singh Yadav, IPS (Amroha), presented jointly by DSP Anjali Kataria and visiting IPS leadership during APCSIP-2026 for engineering forensic tools deployed in police workflows.",
      image: "/gallery/amroha-police-sp-appreciation-letter.jpg",
    },
    {
      id: "amroha-dsp-anjali-kataria",
      domain: "Law Enforcement",
      badge: "Police Cyber Cell Award · APCSIP-2026",
      title:
        "Best Cyber Content Creator Award from DSP Anjali Kataria (Amroha Police)",
      authority: "DSP Anjali Kataria · Uttar Pradesh Police, Amroha",
      location: "Amroha Police Cyber Cell, Uttar Pradesh",
      project:
        "APCSIP-2026 — Ethical Cyber Awareness & Creative Content Recognition",
      date: "June–July 2026",
      description:
        "Honored with the Best Cyber Content Creator Award and Certificate of Appreciation presented by DSP Anjali Kataria during the Amroha Police Cyber Security Internship Program (APCSIP-2026) for impactful public cyber awareness outreach.",
      image: "/gallery/amroha-police-dsp-anjali-kataria.jpg",
    },
    {
      id: "amroha-si-inderjit",
      domain: "Law Enforcement",
      badge: "Police Cyber Cell Memento · APCSIP-2026",
      title:
        "APCSIP-2026 Internship Honor & Memento from SI Inderjit (Amroha Police)",
      authority: "SI Inderjit · Sub-Inspector, Uttar Pradesh Police (Amroha)",
      location: "Amroha Police Cyber Cell, Uttar Pradesh",
      project:
        "Amroha Police Cyber Security Internship Program 2026 (APCSIP-2026)",
      date: "June–July 2026",
      description:
        "Presented with the official Amroha Police Cyber Security Internship Program 2026 memento shield by SI Inderjit in recognition of dedicated technical contributions and operational support during the internship.",
      image: "/gallery/amroha-police-si-inderjit.jpg",
    },
    {
      id: "amroha-offer-si-inderjit",
      domain: "Law Enforcement",
      badge: "Official Selection Offer · APCSIP-2026",
      title:
        "Official APCSIP-2026 Internship Selection Letter Presented by SI Inderjit",
      authority:
        "Signed by Lakhan Singh Yadav, IPS (SP Amroha) · Presented by SI Inderjit",
      location: "Amroha Police Cyber Cell, Uttar Pradesh",
      project:
        "Offer to Join APCSIP-2026 Internship (Intern ID: APCSIP/2026/836)",
      date: "June 2026",
      description:
        'Received the official "Offer to Join APCSIP-2026 Internship" selection letter—issued by SP Amroha upon clearing the online screening test—through Sub-Inspector Inderjit at Amroha Police.',
      image: "/gallery/amroha-police-internship-offer-si-inderjit.jpg",
    },
    {
      id: "amroha-saksham-sir",
      domain: "Law Enforcement",
      badge: "Police Cyber Cell Mentorship · APCSIP-2026",
      title:
        "Field Mentorship & Cyber Cell Session with Saksham Sir (Amroha Police)",
      authority:
        "Saksham Sir & Amroha Police Cyber Cell Officers · Uttar Pradesh Police",
      location: "Amroha Police Cyber Cell, Uttar Pradesh",
      project:
        "APCSIP-2026 — Digital Forensics & Cyber Investigation Guidance",
      date: "June–July 2026",
      description:
        "Collaborated closely under the operational guidance of Saksham Sir and Amroha Police officers during APCSIP-2026—bridging live cyber cell investigative workflows with custom forensic and OSINT tooling.",
      image: "/gallery/amroha-police-saksham-sir.jpg",
    },
  ] as FieldEngagementItem[],
  experiences: [
    {
      position: "AWS Student Builder Campus & Group Leader",
      company: "Amazon Web Services (AWS)",
      period: "July 2026 – Present",
      location: "Greater Noida, Uttar Pradesh, India",
      description:
        "Driving cloud literacy and hands-on developer enablement across the university campus.",
      responsibilities: [
        "Lead technical workshops, cloud hosting drives, and interactive foundational sessions",
        "Mentor student builders on cloud deployment and practical security fundamentals",
      ],
      technologies: ["AWS", "Cloud Literacy", "Technical Workshops", "Leadership"],
      active: true,
    },
    {
      position: "Cyber Security / Cyber Crime Analyst & Operations",
      company: "X Cyber Squad",
      period: "April 2026 – Present",
      location: "Remote / India",
      description:
        "Promoted to part-time analyst role handling real-world cybercrime operations, VAPT, and Red Team simulations.",
      responsibilities: [
        "Execute real-world cybercrime operations, Vulnerability Assessment & Penetration Testing (VAPT), and Red Team simulations",
        "Developed custom APK-based security tools for mobile exploitation research",
      ],
      technologies: ["VAPT", "Red Teaming", "Cybercrime Ops", "APK Security Research"],
      active: true,
    },
    {
      position: "Cybersecurity Intern (On-site) — APCSIP-2026",
      company: "Uttar Pradesh Police",
      period: "June 2026 – July 2026",
      location: "Amroha, Uttar Pradesh, India (On-site)",
      description:
        "Awarded Official Letter of Appreciation by the Superintendent of Police (IPS), Amroha, for technical contributions to national digital security.",
      responsibilities: [
        "Engineered custom forensic and investigation tools deployed directly into active law enforcement workflows",
        "Conducted digital forensics triage and OSINT correlation for real-world cybercrime investigations",
      ],
      technologies: ["Digital Forensics", "OSINT", "Network Forensics", "Law Enforcement Triage"],
      active: false,
    },
  ] as ExperienceItem[],
  projects: [
    {
      id: 1,
      number: "01",
      title: "O.D.I.N. — Offensive Digital Intelligence Network",
      category: "Network Forensics",
      technologies: "Python, Scapy, Wireshark, WebRTC, VoIP Packet Analysis",
      image: "/images/project-4.webp",
      summary:
        "Tactical Forensic Suite recognized under UP Police APCSIP-2026: custom packet analysis utility to sniff, dissect, and map WebRTC/VoIP relay paths for forensic triage.",
      highlights: [
        "Captures and dissects live WebRTC/STUN/TURN signaling and media traffic",
        "Maps VoIP relay paths and peer IP exposure for forensic investigation",
        "Directly supports published Medium research on VoIP privacy & WebRTC forensics",
      ],
      repoUrl: "https://github.com/samir07niu",
    },
    {
      id: 2,
      number: "02",
      title: "NetWatch OSINT Suite",
      category: "OSINT & Digital Forensics",
      technologies: "Python, OSINT, Digital Forensics, Metadata Extraction",
      image: "/images/project-1.webp",
      summary:
        "Modular forensic framework built under expert mentorship to extract metadata (meeting codes, logs) from dead links and automate 50–100 simultaneous target scans.",
      highlights: [
        "Extracts investigative metadata such as meeting codes and logs from dead links",
        "Automates 50–100 simultaneous target scans for rapid OSINT correlation",
        "Built with a modular Python architecture for law enforcement & analyst workflows",
      ],
      repoUrl: "https://github.com/samir07niu",
    },
    {
      id: 3,
      number: "03",
      title: "KAVACH X (Autonomous Emergency Response & Forensics)",
      category: "Edge-AI & Forensics",
      technologies: "Kotlin, FastAPI, Python, Edge-AI, ANPR Surveillance",
      image: "/images/project-3.webp",
      summary:
        "1st Prize (Best Innovation) at Code Odyssey Hackathon 2026: Edge-AI ANPR surveillance system and incident forensics platform using Kotlin edge nodes and a FastAPI backend.",
      highlights: [
        "Won 1st Place (Best Innovation) in AI & Automation track at Code Odyssey Hackathon 2026",
        "Combines Kotlin-based edge nodes for ANPR surveillance with a FastAPI forensic backend",
        "Designed for autonomous emergency response and incident evidence logging",
      ],
      repoUrl: "https://github.com/samir07niu",
    },
    {
      id: 4,
      number: "04",
      title: "Net-Admin v1.2 (Patent Pending)",
      category: "System Security & Diagnostics",
      technologies: "Python, Socket Programming, Remote Administration, Diagnostics",
      image: "/images/project-5.webp",
      summary:
        "Patent-pending lightweight Python-based enterprise remote administration and live system diagnostic tool.",
      highlights: [
        "Patent-pending lightweight remote administration architecture in Python",
        "Real-time system telemetry and live endpoint diagnostics",
        "Built for low-overhead enterprise and lab network visibility",
      ],
      repoUrl: "https://github.com/samir07niu",
    },
    {
      id: 5,
      number: "05",
      title: "Shafiyabad Portal (Panther.OS)",
      category: "Web Platform & Portal",
      technologies: "TypeScript, React, Three.js, Node.js, Python",
      image: "/images/project-2.webp",
      summary:
        "Live interactive 3D smart-village and digital utility portal built with React, TypeScript, and Three.js.",
      highlights: [
        "Deployed live production web portal on Vercel",
        "Interactive 3D web interface powered by React and Three.js",
        "Combines community information modules with digital utility workflows",
      ],
      liveUrl: "https://shafiyabad-portal.vercel.app/",
      repoUrl: "https://github.com/samir07niu",
    },
  ] as ProjectItem[],
  writeups: [
    {
      id: "voip-webrtc-medium",
      category: "Published Research · Medium (July 2026)",
      readTime: "Published Paper",
      title:
        "Unmasking VoIP Privacy: Analyzing WebRTC Communication Paths Using Custom Network Forensics",
      summary:
        "Published research analyzing WebRTC communication paths, STUN/TURN relay behaviors, and custom packet dissection techniques (O.D.I.N.) for digital forensic triage.",
      tags: ["WebRTC", "VoIP Forensics", "Scapy", "O.D.I.N."],
      diagram: `[Peer A Client] ──(1) ICE / STUN Binding──▶ [STUN / TURN Relay Node]
       │                                              │
       └────(2) UDP/DTLS Media Path (sniffed)────────▶ [O.D.I.N. Dissector]
                                                      ▼
                                         [Relay Path & IP Timeline Log]`,
      codeTitle: "odin_stun_triage.py — Passive STUN/UDP Packet Inspection",
      codeLanguage: "python",
      codeSnippet: `from scapy.all import rdpcap, UDP, IP

STUN_MAGIC_COOKIE = b"\\x21\\x12\\xa4\\x42"

def extract_webrtc_paths(pcap_path: str) -> list[dict]:
    findings = []
    for pkt in rdpcap(pcap_path):
        if pkt.haslayer(IP) and pkt.haslayer(UDP):
            payload = bytes(pkt[UDP].payload)
            if STUN_MAGIC_COOKIE in payload[:24]:
                findings.append({
                    "src": f"{pkt[IP].src}:{pkt[UDP].sport}",
                    "dst": f"{pkt[IP].dst}:{pkt[UDP].dport}",
                    "bytes": len(payload),
                })
    return findings`,
      sections: [
        {
          heading: "Research Focus",
          points: [
            "Examines how real-time VoIP/WebRTC sessions negotiate ICE candidates, STUN bindings, and relay nodes.",
            "Demonstrates how custom packet sniffing and protocol dissection expose communication path metadata during authorized forensic triage.",
          ],
        },
        {
          heading: "Forensic Implementation (O.D.I.N.)",
          points: [
            "Built the O.D.I.N. custom network forensics utility to sniff, dissect, and map WebRTC/VoIP relay paths in real time.",
            "Published on Medium in July 2026 to share reproducible forensic analysis workflows with investigators.",
          ],
        },
      ],
    },
    {
      id: "osint-deadlinks",
      category: "OSINT Engineering",
      readTime: "4 min note",
      title:
        "Automating Multi-Target OSINT & Dead-Link Metadata Recovery with NetWatch",
      summary:
        "How modular Python pipelines extract residual meeting codes and logs from dead links while scaling across 50–100 simultaneous target scans.",
      tags: ["OSINT", "NetWatch", "Forensic Triage"],
      diagram: `[50-100 Target URLs / Dead Links]
        │
        ▼
[Concurrent Worker Pool (Bounded Queue)] ──▶ [URL & Parameter Parser]
        │                                             │
        └──────────────▶ [Consolidated Forensic JSON / Log Report]`,
      codeTitle: "netwatch_deadlink_parser.py — Concurrent Artifact Extraction",
      codeLanguage: "python",
      codeSnippet: `from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlparse, parse_qs

def parse_dead_link(raw_url: str) -> dict:
    parsed = urlparse(raw_url.strip())
    return {
        "host": parsed.netloc,
        "path_segments": [s for s in parsed.path.split("/") if s],
        "query_params": parse_qs(parsed.query),
    }

def batch_extract(urls: list[str], workers: int = 50) -> list[dict]:
    with ThreadPoolExecutor(max_workers=workers) as pool:
        return list(pool.map(parse_dead_link, urls))`,
      sections: [
        {
          heading: "1. Metadata Recovery from Dead Links",
          points: [
            "Even expired or dead links often retain identifiable structural artifacts, meeting identifiers, and referral parameters.",
            "Structured parsing isolates usable forensic indicators before running live enrichment.",
          ],
        },
        {
          heading: "2. Parallel Target Correlation",
          points: [
            "Automates 50–100 simultaneous target scans with clean rate control and consolidated logging for investigators.",
          ],
        },
      ],
    },
    {
      id: "forensics-triage",
      category: "Law Enforcement Workflows",
      readTime: "4 min note",
      title:
        "Engineering Forensics & Investigation Tools for Active Cyber Cell Workflows",
      summary:
        "Lessons from building on-site forensic utilities during APCSIP-2026 with Uttar Pradesh Police (Amroha Cyber Cell).",
      tags: ["Digital Forensics", "Wireshark", "APCSIP-2026"],
      diagram: `[Acquired Artifact] ──▶ [SHA-256 Hash Manifest] ──▶ [Read-Only Triage]
                                                             │
                                                             ▼
                                                [Deterministic Case Report]`,
      codeTitle: "evidence_integrity.py — SHA-256 Chain-of-Custody Helper",
      codeLanguage: "python",
      codeSnippet: `import hashlib
from pathlib import Path

def hash_evidence(file_path: str) -> str:
    digest = hashlib.sha256()
    with Path(file_path).open("rb") as handle:
        for chunk in iter(lambda: handle.read(65536), b""):
            digest.update(chunk)
    return digest.hexdigest()`,
      sections: [
        {
          heading: "1. Speed & Evidence Integrity",
          points: [
            "Operational police workflows require tools that produce clear, verifiable outputs without altering underlying evidence.",
            "Repeatable triage scripts reduce manual repetitive steps during high-volume incident reviews.",
          ],
        },
        {
          heading: "2. Practical Deployment Standards",
          points: [
            "Focus on lightweight Python/C execution, clean documentation, and deterministic output formats.",
          ],
        },
      ],
    },
  ] as WriteupItem[],
  contact: {
    email: "samircyber0007@gmail.com",
    github: "https://github.com/samir07niu",
    linkedin: "https://www.linkedin.com/in/samir-raja07",
    twitter: "https://x.com/samir_cyber0007",
    instagram: "https://www.instagram.com/samir.cyber07/",
  },
  skills: {
    develop: {
      title: "Forensics, OSINT & Offensive Security",
      description:
        "Digital & Network Forensics, Scapy, Wireshark, VAPT, and Red Teaming",
      details:
        "Hands-on experience across law enforcement digital forensics, WebRTC/VoIP packet dissection, multi-target OSINT automation, VAPT, and Red Team simulations.",
      tools: [
        "Digital Forensics",
        "Network Forensics",
        "OSINT",
        "Scapy",
        "Wireshark",
        "VAPT",
        "Red Teaming",
      ],
    },
    design: {
      title: "Security Engineering & Cloud",
      description:
        "Python, C, SQL, FastAPI, Kotlin Edge Nodes, and AWS Cloud Workshops",
      details:
        "Developing custom forensic utilities, patent-pending remote admin diagnostics, APK mobile research tools, edge-AI FastAPI platforms, and leading AWS campus enablement.",
      tools: [
        "Python",
        "C",
        "SQL",
        "FastAPI",
        "Kotlin",
        "Socket Programming",
        "AWS",
      ],
    },
  },
  arsenal: [
    {
      name: "Python",
      category: "Security & Automation",
      icon: "/images/python.webp",
      note: "NetWatch, O.D.I.N., Net-Admin & FastAPI",
    },
    {
      name: "Wireshark",
      category: "Packet Forensics",
      icon: "/images/wireshark.webp",
      note: "VoIP/WebRTC & deep traffic dissection",
    },
    {
      name: "Kali Linux",
      category: "Offensive Environment",
      icon: "/images/kali.webp",
      note: "VAPT, Red Teaming & mobile research",
    },
    {
      name: "Nmap",
      category: "Network Recon",
      icon: "/images/nmap.webp",
      note: "Service discovery & port auditing",
    },
    {
      name: "C Language",
      category: "Systems & OS",
      icon: "/images/c-lang.webp",
      note: "Low-level systems & DSA foundations",
    },
    {
      name: "Metasploit",
      category: "Exploitation & VAPT",
      icon: "/images/metasploit.webp",
      note: "Red team simulations & validation",
    },
    {
      name: "Linux",
      category: "Systems",
      icon: "/images/linux.webp",
      note: "OS internals, hardening & logs",
    },
    {
      name: "Bash",
      category: "Shell Automation",
      icon: "/images/bash.webp",
      note: "Rapid triage & forensic scripting",
    },
  ] as ArsenalTool[],
  linkedinRecommendations: [
    {
      id: "rec-yugal-pathak",
      name: 'Yugal Pathak "CyberYuvi"',
      initials: "YP",
      linkedinUrl: "https://www.linkedin.com/in/cyberyuvi4u",
      verifiedLinkedIn: true,
      roleTag: "Cybersecurity Mentor",
      orgBadge: "Ministry of Home Affairs (GOI) · NLSIU",
      headline:
        "DFIR Consultant · Cyber Investigations · Litigation-Ready Forensic Examiner · ISO 17025 · Risk Advisory",
      affiliation:
        "Ministry of Home Affairs (MHA), GOI · National Law School of India University · Delhi, India",
      date: "August 14, 2026",
      relationship: "Managed Samir directly",
      quote: [
        "I'm pleased to recommend Samir Raja, whom I have had the opportunity to mentor in cybersecurity.",
        "Samir has a highly innovative mindset and stands out for his ability to turn ideas into practical OSINT, cybersecurity hardware, and software projects. His curiosity, problem-solving approach, and willingness to experiment with new technologies make him a promising cybersecurity professional.",
        "I'm confident that his creativity and technical potential will take him far in the field. Highly recommended for cybersecurity, OSINT, and security R&D roles.",
      ],
    },
    {
      id: "rec-neerav-patel",
      name: "Neerav Patel",
      initials: "NP",
      linkedinUrl: "https://www.linkedin.com/in/neerav-patel",
      verifiedLinkedIn: true,
      roleTag: "X Cyber Squad Teammate",
      orgBadge: "NCRB, Ministry of Home Affairs (GOI)",
      headline:
        "Cyber Intelligence & National Security · Threat Analysis · OSINT · DFIR · Counterintelligence & Counterterrorism · Founder",
      affiliation:
        "NCRB, Ministry of Home Affairs (गृह मंत्रालय), Govt. of India · MSME Reg. Cybersecurity Firm",
      date: "October 6, 2026",
      relationship: "Worked on same team (X Cyber Squad)",
      quote: [
        "I'm pleased to recommend Samir Raja, a talented and dedicated cybersecurity professional. I had the opportunity to work with Samir on the same team and was impressed by his curiosity, technical mindset, and commitment to learning.",
        "Samir has a strong interest in digital forensics, cybercrime investigation, offensive security, OSINT, and security research. He approaches challenges with a problem-solving mindset and is always willing to learn, take responsibility, and contribute to the team.",
        "I'm confident that Samir will continue to grow and make a meaningful impact in the cybersecurity field. I highly recommend him for opportunities in cybersecurity, digital forensics, threat intelligence, and security research.",
      ],
    },
    {
      id: "rec-jasjot-kaur",
      name: "Jasjot Kaur",
      initials: "JK",
      verifiedLinkedIn: true,
      roleTag: "UP Police Internship Teammate",
      orgBadge: "UP Police Cyber Cell Team · GNA University",
      headline:
        "ISO/IEC 27001 · Cyber Security Enthusiast · Ethical Hacking · Red Teaming",
      affiliation:
        "GNA University · Hoshiarpur, Punjab, India · UP Police Internship Cohort",
      date: "July 26, 2026",
      relationship: "Worked on same team (UP Police)",
      quote: [
        "I had the opportunity to work with Samir during our internship at UP Police. He is highly focused on his work and approaches every task with dedication and professionalism. Although he is quiet by nature, he lets his work speak for itself.",
        "His strong interest in cybersecurity, attention to detail, and willingness to learn make him a strong addition to any cybersecurity team. I believe his dedication and work ethic will help him succeed in any role he pursues, and I highly recommend him for opportunities in the cybersecurity field.",
      ],
    },
  ] as LinkedInRecommendation[],
};
