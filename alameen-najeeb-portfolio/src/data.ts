import { Project, SkillCategory, Certification, TimelineEvent } from './types';

// Projects stack mapping
export const PROJECTS_DATA: Project[] = [
  {
    id: 'allu-player',
    title: 'Allu Player',
    subtitle: 'Music Streaming & Playlist Aggregator',
    description: 'An elite, cross-platform music streaming and playlist aggregation deck. Features reactive playback state models, real-time Spotify playlist imports, custom audio visualizer controls, local user caches, and adaptive client dashboards.',
    tech: ['React', 'Tailwind CSS', 'Vite', 'HTML5 Audio API', 'Spotify Client API', 'Netlify'],
    features: [
      'Real-time Spotify playlist injection and parse filtering',
      'Unified HTML5 media engine with custom audio playback states',
      'Advanced client-side search indexing across dynamically loaded tracks',
      'Optimized list-view interfaces with local user state synchronization',
      'Highly responsive UI, matching desktop and mobile layouts flawlessly'
    ],
    category: 'ai_web',
    terminalCommand: 'play allu',
    liveUrl: 'https://ytmplayer.netlify.app/'
  },
  {
    id: 'mwrs',
    title: 'Machine & Worker Rental System (MWRS)',
    subtitle: 'AI-Powered Resource Hub',
    description: 'An intelligent machinery rental and worker hiring ecosystem leveraging AI vision networks and secure transaction rails. Optimizes structural equipment allocation and staffing flows.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Python', 'MySQL', 'OpenCV', 'TensorFlow'],
    features: [
      'AI Image Search & Verification (OpenCV/TensorFlow)',
      'Encrypted client-server authentication filters',
      'Real-time web chat socket connectivity',
      'Automated order management and GPS shipment tracking',
      'Unified SMS messaging and notification APIs'
    ],
    category: 'ai_web',
    terminalCommand: 'scan mwrs'
  },
  {
    id: 'bike-booking',
    title: 'Bike Service Booking System',
    subtitle: 'Enterprise Scheduling Engine',
    description: 'A dynamic online booking platform for high-end automotive service stations. Maximizes booking distribution and mechanics tracking through a modern reactive interface.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    features: [
      'Dynamic real-time slot scheduling calculations',
      'Interactive workshop loading charts',
      'SMS diagnostic status alerts',
      'Integrated payment gateways and receipt printing',
      'Fully modular service history logging'
    ],
    category: 'ai_web',
    terminalCommand: 'scan bike'
  },
  {
    id: 'dragon-hunter',
    title: 'Dragon Hunter - Bug Bounty Scanner',
    subtitle: 'Automated Penetration Suite',
    description: 'An automated vulnerability assessment and reconnaissance orchestrator built specifically for red-team operations and rapid bug bounty intelligence gathering.',
    tech: ['Bash', 'Nmap', 'Curl', 'Gobuster', 'Subfinder', 'Grep'],
    features: [
      'Double-blind SQL Injection parameter testing',
      'Cross-Site Scripting (XSS) DOM evaluation',
      'Subdomain enumeration using API scanning (Subfinder)',
      'High-speed directory map crawling (Gobuster)',
      'Automated Markdown security incident report compiler'
    ],
    category: 'cyber',
    terminalCommand: 'hack dragon-hunter'
  }
];

// Education and Experience Timeline Mapping
export const TIMELINE_DATA: TimelineEvent[] = [
  {
    period: '2025 - Present',
    title: 'Master of Computer Applications (MCA)',
    institution: 'Amrita Vishwa Vidyapeetham',
    description: 'Specializing in secure full-stack software development structures, large dynamic database topologies, cloud infrastructures, and neural systems.',
    details: ['Focus: Cryptographic algorithms, Web Application Scanners, Multi-threaded systems.', 'Grade Point: First Class with Distinction']
  },
  {
    period: '2022 - 2025',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'MG University',
    description: 'Built foundational paradigms of object-oriented programming, network architectures, memory organization models, and assembly logic.',
    details: ['Capstone: Machine Wise worker allocation systems.', 'Core Subjects: Unix admin, Shell programming, C, Database Management Systems.']
  },
  {
    period: '2020 - 2022',
    title: 'Higher Secondary Education',
    institution: 'State Board Institute',
    description: 'Acquired advanced expertise in discrete computer mathematics, physics foundations, and logic gate architectures.',
    details: ['Main concentrations: Advanced calculus, linear algebra, structured database queries.']
  },
  {
    period: '2010 - 2020',
    title: 'ICSE Secondary Education',
    institution: 'Auxilium English Medium School, Palluruthy, Kochi',
    description: 'Rigorous analytical education focused on language, logic, procedural programming foundations, and critical physics principles.',
    details: ['Excellent scores in computer science labs and logical formulation modules.']
  }
];

// Certifications Listing mapped to futuristic neon values and real cryptographic credentials
export const CERTIFICATIONS_DATA: Certification[] = [
  {
    title: 'Advent of Cyber 2025',
    issuer: 'TryHackMe',
    year: '2025',
    glowColor: 'cyan',
    credentialId: 'THM-5PQVY2EBD9',
    verificationUrl: 'https://tryhackme.com/p/alameennajeeb',
    description: 'TryHackMe certificate of accomplishment commemorating the successful completion of 24 daily hands-on interactive rooms simulating active network compromise, cloud security, binary exploitation, and threat landscape modeling.',
    skillsTested: [
      'Cloud Environment Intrusion Safeguards',
      'Log Defense Forensics Mapping',
      'Active Directory Compromise Checks',
      'Industrial Control System Safeguards',
      'Binary Code De-compilation Analysis'
    ],
    certType: 'thm_2025',
    recipient: 'Alameen najeeb',
    date: '24th December 2025',
    signatoryName1: 'Ashu Savani',
    signatoryTitle1: 'CTO',
    signatoryName2: 'Ben Spring',
    signatoryTitle2: 'CEO',
    specialText: 'has completed 24 cyber security challenges'
  },
  {
    title: 'Advent of Cyber 2024',
    issuer: 'TryHackMe',
    year: '2024',
    glowColor: 'green',
    credentialId: 'THM-UHY17IFLL1',
    verificationUrl: 'https://tryhackme.com/p/alameennajeeb',
    description: 'TryHackMe certificate of completion celebrating continuous learning, tenacious problem solving, and cybersecurity mastery across 24 critical attack/defense simulations.',
    skillsTested: [
      'Threat Event Timeline Assembly',
      'Industrial Scada Defenses',
      'Defensive Log Parameterization',
      'Memory Hijack Prevention',
      'API Defensive Sanitation'
    ],
    certType: 'thm_2024',
    recipient: 'Alameen najeeb',
    date: '25th December 2024',
    signatoryName1: 'Ashu Savani',
    signatoryTitle1: 'CTO',
    signatoryName2: 'Ben Spring',
    signatoryTitle2: 'CEO',
    specialText: 'has completed 24 cyber security challenges'
  },
  {
    title: 'Ethical Hacking Essentials (EHE)',
    issuer: 'EC-Council',
    year: '2024',
    glowColor: 'cyan',
    credentialId: '341992',
    verificationUrl: 'https://aspen.eccouncil.org/',
    description: 'EC-Council official Certificate of Achievement validating essential cybersecurity framework alignments, reconnaissance methodologies, scanning topologies, threat vector auditing, and target mitigations.',
    skillsTested: [
      'Ethical Hacking Paradigms',
      'Target Footprinting & OSINT',
      'Infrastructure Scanning Protocols',
      'Web Application Exploits',
      'Malicious Payload Detection Keys'
    ],
    certType: 'ecc_achievement',
    recipient: 'Alameen',
    date: '06th Jul 2024',
    signatoryName1: 'Jay Bavisi',
    signatoryTitle1: 'President'
  },
  {
    title: 'SQL Injection Attacks',
    issuer: 'EC-Council',
    year: '2024',
    glowColor: 'purple',
    credentialId: '281405',
    verificationUrl: 'https://aspen.eccouncil.org/',
    description: 'Dedicated EC-Council Certificate of Achievement focusing on programmatic parameters, SQL database structural inspection, blind and error-based exploit vectors, and secure code sanitations.',
    skillsTested: [
      'SQL Parameterization defense-in-depth',
      'In-Band & Out-of-Band Database Exfiltration',
      'Blind & Union SQL payload mapping',
      'Database Privilege Enumeration Prevention',
      'Input Validation & RegEx Filters'
    ],
    certType: 'ecc_achievement',
    recipient: 'Alameen',
    date: '03rd Jan 2024',
    signatoryName1: 'Jay Bavisi',
    signatoryTitle1: 'President'
  },
  {
    title: 'Introduction to Dark Web, Anonymity, and Cryptocurrency',
    issuer: 'EC-Council',
    year: '2024',
    glowColor: 'green',
    credentialId: '281593',
    verificationUrl: 'https://aspen.eccouncil.org/',
    description: 'Specialist certification exploring Tor onion network routing architecture, cryptography foundations, decentralized digital currency traces, and hidden service discovery workflows.',
    skillsTested: [
      'Onion Router Packet Routing Metrics',
      'Tor Anonymity & Privacy Policies',
      'Blockchain Ledger Coin Trace Foraging',
      'Metadata Cleansing Protection Keys',
      'Cyber Forensic Darknet Recon'
    ],
    certType: 'ecc_achievement',
    recipient: 'Alameen',
    date: '03rd Jan 2024',
    signatoryName1: 'Jay Bavisi',
    signatoryTitle1: 'President'
  },
  {
    title: 'Ethical Hacking Associate',
    issuer: 'REDTEAM 360',
    year: '2024',
    glowColor: 'purple',
    credentialId: 'RT360-EHA-2024',
    verificationUrl: 'https://redteam360.com/',
    description: 'REDTEAM 360 professional cybersecurity course completion validating system posture auditing, penetration script execution, perimeter intrusion defenses, and social engineering safeguards.',
    skillsTested: [
      'Red Team Penetration Controls',
      'System Hacking & Payload Deployments',
      'Network Target Perimeter Scans',
      'Active Exploits Mitigation',
      'Security Operations Center (SOC) Logs'
    ],
    certType: 'redteam360',
    recipient: 'Alameen Najeeb',
    date: '06 February 2024',
    signatoryName1: 'Jaizal Ali',
    signatoryTitle1: 'Founder & Director'
  },
  {
    title: 'Introduction to Ethical Hacking',
    issuer: 'offenso Hackers Academy',
    year: '2023',
    glowColor: 'green',
    credentialId: 'OFF-IEH-324',
    verificationUrl: 'https://offenso.academy/',
    description: 'Comprehensive foundational security certificate validating standard target system scanning, active port enumeration mechanics, access controls, and administrative defenses.',
    skillsTested: [
      'Penetration Framework Basics',
      'Active Asset Discovery Surveys',
      'Footprinting Tools Execution',
      'Administrative Access Fortifications',
      'Common Vulnerability Index (CVD) Mapping'
    ],
    certType: 'offenso',
    recipient: 'ALAMEEN NAJEEB',
    date: '24-03-2023',
    signatoryName1: 'Farhan Bin Fazil',
    signatoryTitle1: 'Advisory Board Member'
  }
];

// Skill Progress Mapping
export const DETAILED_SKILLS: SkillCategory[] = [
  {
    title: 'Programming Foundations',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'Java', level: 85 },
      { name: 'C Programming', level: 80 },
      { name: 'Embedded C', level: 75 },
      { name: 'Bash Scripting', level: 90 },
      { name: 'SQL Protocols', level: 92 },
    ]
  },
  {
    title: 'Cybersecurity Vectors',
    skills: [
      { name: 'Penetration Testing', level: 90 },
      { name: 'Burp Suite Scanner', level: 85 },
      { name: 'OWASP Top 10 Security', level: 95 },
      { name: 'Vulnerability Assessment', level: 90 },
      { name: 'Wireshark packet forensic', level: 80 },
      { name: 'Network exploitation', level: 85 },
    ]
  },
  {
    title: 'Web & Architectural Frameworks',
    skills: [
      { name: 'Django (Python)', level: 88 },
      { name: 'ASP.NET Core', level: 80 },
      { name: 'Express / Node.js', level: 85 },
      { name: 'React SPA', level: 90 },
      { name: 'MySQL / PostgreSQL Database', level: 92 },
    ]
  }
];
