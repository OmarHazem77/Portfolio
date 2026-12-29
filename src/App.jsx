import React, { useState, useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';

/* ============================================================================
   1. DESIGN DATA & AUTHENTIC PORTFOLIO CONTENT
   ============================================================================ */
const PROJECTS = [
  {
    id: '01',
    slug: 'hawen-healthcare-platform',
    title: 'HAWEN HEALTHCARE PLATFORM',
    category: 'FULLSTACK',
    year: '2026',
    role: 'Startup Project',
    summary: 'Telemedicine platform built with NestJS, Prisma ORM, PostgreSQL, and React featuring Tap Payments API integration and dual-dashboard RBAC.',
    challenge: 'Telemedicine workflows required real-time online payment processing across multiple medical service packages while keeping doctor profiles, patient records, and query latency fast and strictly isolated by role.',
    architecture: 'Architected a full-stack telemedicine platform using NestJS, Prisma ORM, and PostgreSQL paired with a responsive React frontend. Integrated Tap Payments API for real-time financial transactions and enforced JWT authentication with role-based access control across 2 dedicated user dashboards.',
    decisions: [
      'Engineered relational schemas for doctor profiles and patient records, reducing query execution time by 20%.',
      'Integrated Tap Payments API to process real-time transactions across 3 medical service packages.',
      'Implemented JWT authentication and RBAC isolating doctor and patient dashboards.'
    ],
    stack: ['NestJS', 'Prisma ORM', 'PostgreSQL', 'React', 'Tap Payments API', 'JWT'],
    liveUrl: 'https://hawen-frontend.vercel.app/',
    images: [
      { src: '/projects/hawen/01-hero.jpg', label: 'RTL ARABIC HERO — SAFE TELEMEDICINE SPACE' },
      { src: '/projects/hawen/02-services.jpg', label: 'INTEGRATED THERAPY & INSTANT CONSULTATION' },
      { src: '/projects/hawen/03-programs.jpg', label: 'SPECIALIZED CARE TRACKS & COACHING' },
      { src: '/projects/hawen/04-security.jpg', label: 'END-TO-END PRIVACY & CERTIFIED SPECIALISTS' },
      { src: '/projects/hawen/05-reviews.jpg', label: 'OUTCOME ANALYTICS — 96% IMPROVEMENT RATE' },
      { src: '/projects/hawen/06-faq.jpg', label: 'PATIENT FAQ & TECHNICAL SUPPORT' }
    ],
    outcome: 'Delivered a production-ready telemedicine platform with 20% faster database queries and secure real-time payment handling.'
  },
  {
    id: '02',
    slug: 'algor-clinic-management-system',
    title: 'ALGOR CLINIC MANAGEMENT SYSTEM',
    category: 'FULLSTACK',
    year: '2026',
    role: 'Magnet / Startup SaaS',
    summary: 'Multi-tenant clinic management SaaS supporting 3 clinical branches and 50+ active medical staff with bilingual Arabic/English UI and OWASP-resilient APIs.',
    challenge: 'Managing multi-branch clinical operations for 50+ active staff required high-throughput relational queries, strict tenant/branch isolation, and full Arabic/English localization.',
    architecture: 'Co-developed a multi-tenant SaaS platform using Angular and NestJS backed by PostgreSQL and Prisma ORM. Enforced multi-branch authorization via Passport.js and JWT, monitored server-side application logs for anomaly detection, and built a bilingual Tailwind CSS + ngx-translate interface.',
    decisions: [
      'Optimized complex clinical workflow queries in PostgreSQL/Prisma, improving data throughput by 30%.',
      'Implemented multi-branch RBAC using Passport.js and JWT resilient to OWASP Top 10 access control flaws.',
      'Built a bilingual Arabic/English frontend with Tailwind CSS and ngx-translate.'
    ],
    stack: ['Angular', 'NestJS', 'PostgreSQL', 'Prisma ORM', 'Passport.js', 'JWT', 'ngx-translate'],
    liveUrl: 'https://algor-clinic.vercel.app/',
    images: [
      { src: '/projects/algor/01-dashboard.png', label: 'CLINICAL DASHBOARD — REVENUE & MARKET INSIGHT' },
      { src: '/projects/algor/02-appointments.png', label: 'MULTI-BRANCH APPOINTMENTS MANAGEMENT' },
      { src: '/projects/algor/03-reports.jpg', label: 'ANALYTICS — APPOINTMENTS & REVENUE' },
      { src: '/projects/algor/04-invoices.png', label: 'BILLING & INVOICES LEDGER' },
      { src: '/projects/algor/05-expenses.jpg', label: 'EXPENSES & FINANCIAL CONTROL' }
    ],
    outcome: 'Supported 3 clinical branches and 50+ active medical staff with 30% higher data throughput and hardened multi-tenant security.'
  },
  {
    id: '03',
    slug: 'smartfit-ai',
    title: 'SMARTFIT-AI',
    category: 'FULLSTACK',
    year: '2025',
    role: 'Open Source Development',
    summary: 'AI-driven fitness web application using Next.js, React, Convex serverless backend (<150ms latency), Clerk auth, Google Generative AI, and Vapi voice.',
    challenge: 'Delivering real-time AI workout and voice coaching across 3 core fitness tracking modules while keeping backend latency below 150ms and onboarding seamless.',
    architecture: 'Built the frontend with Next.js, React, and Tailwind CSS, backed by a real-time serverless database on Convex. Integrated Clerk for authentication/onboarding across 100+ user accounts and combined Google Generative AI with Vapi for automated voice and workout generation.',
    decisions: [
      'Engineered a real-time serverless backend with Convex to keep application latency below 150ms.',
      'Integrated Clerk authentication and onboarding flows supporting 100+ user accounts.',
      'Combined Google Generative AI and Vapi for automated voice-guided workout generation.'
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Convex', 'Clerk', 'Google Generative AI', 'Vapi'],
    liveUrl: 'https://smartfit-ai-tau.vercel.app/',
    images: [
      { src: '/projects/smartfit/01-hero.jpg', label: 'LANDING — AI FITNESS ARCHITECTURE' },
      { src: '/projects/smartfit/02-voice-ai.png', label: 'VAPI VOICE AI — PROGRAM GENERATOR' },
      { src: '/projects/smartfit/03-workout.png', label: 'WORKOUT PLAN — WEEKLY SPLIT' },
      { src: '/projects/smartfit/04-diet.png', label: 'DIET PLAN — 3800 KCAL MACROS' },
      { src: '/projects/smartfit/05-programs.png', label: 'AI-GENERATED PROGRAMS GALLERY' },
      { src: '/projects/smartfit/06-cards.png', label: 'PERSONALIZED PROTOCOLS' },
      { src: '/projects/smartfit/07-profile.png', label: 'USER PROFILE — CONVEX REALTIME' }
    ],
    outcome: 'Maintained sub-150ms real-time responsiveness across 3 fitness modules and 100+ onboarded user accounts.'
  },
  {
    id: '04',
    slug: 'phishing-email-triage-threat-intel',
    title: 'PHISHING TRIAGE & THREAT INTEL',
    category: 'SECURITY',
    year: '2026',
    role: 'Blue Team Defensive Labs',
    summary: 'Forensic phishing investigations across 50+ suspicious emails using SPF/DKIM/DMARC header analysis, VirusTotal/OpenCTI enrichment, and YARA rules.',
    challenge: 'High volumes of simulated phishing alerts mix benign noise with spoofed senders and obfuscated malware payloads, slowing down SOC Tier-1 triage.',
    architecture: 'Executed structured email header forensics (SPF, DKIM, DMARC) to trace spoofed senders across a 50+ email dataset. Extracted URLs, domains, and file hashes, queried VirusTotal and OpenCTI, and applied YARA rules to classify malware payloads into clear incident response reports.',
    decisions: [
      'Verified SPF, DKIM, and DMARC alignment on raw headers to immediately expose spoofed senders.',
      'Enriched extracted IoCs via VirusTotal and OpenCTI and classified payloads with YARA rules.',
      'Authored structured incident response reports separating false positives from verified threats across 50+ alerts.'
    ],
    stack: ['Email Forensics', 'SPF/DKIM/DMARC', 'VirusTotal', 'OpenCTI', 'YARA', 'DFIR'],
    outcome: 'Accurately distinguished false positives from verified threats across 50+ simulated alerts with actionable IR reports.'
  },
  {
    id: '05',
    slug: 'siem-log-analysis-endpoint-labs',
    title: 'SIEM LOG & ENDPOINT INVESTIGATION',
    category: 'SECURITY',
    year: '2026',
    role: 'TryHackMe SOC L1 Labs',
    summary: 'Correlated 10,000+ endpoint and server logs using SPL and KQL across Splunk and ELK Stack, detecting Sysmon & Windows Event anomalies mapped to MITRE ATT&CK.',
    challenge: 'Multi-stage attacks leave fragmented traces across authentication logs, process creation events, and server telemetry that require fast correlation.',
    architecture: 'Wrote SPL and KQL queries in Splunk and ELK Stack (Kibana) to filter and correlate 10,000+ endpoint and server logs. Monitored Windows Event Logs (4624/4625) and Sysmon telemetry (Event ID 1) to reconstruct attack timelines and map 15+ IoCs to MITRE ATT&CK.',
    decisions: [
      'Built targeted SPL and KQL correlation queries across 10,000+ endpoint and server log entries.',
      'Tracked Windows Event IDs 4624/4625 and Sysmon Event ID 1 for brute-force, privilege escalation, and suspicious processes.',
      'Reconstructed full attack timelines and mapped 15+ IoCs directly to MITRE ATT&CK techniques.'
    ],
    stack: ['Splunk (SPL)', 'ELK Stack (KQL)', 'Sysmon', 'Windows Event Logs', 'MITRE ATT&CK'],
    outcome: 'Reduced threat identification time by mapping 15+ verified IoCs and timelines to the MITRE ATT&CK framework.'
  },
  {
    id: '06',
    slug: 'network-traffic-pcap-analysis',
    title: 'NETWORK TRAFFIC & PCAP ANALYSIS',
    category: 'SECURITY',
    year: '2026',
    role: 'Network Security Labs',
    summary: 'Analyzed 500MB+ of malicious PCAPs with Wireshark and Zeek to uncover Nmap scans, Gobuster brute-forcing, cleartext leaks, and C2 beaconing.',
    challenge: 'Large packet captures hide command-and-control beaconing, data exfiltration, and reconnaissance traffic beneath high-volume normal network flows.',
    architecture: 'Inspected over 500MB of malicious PCAPs using Wireshark and Zeek across OSI layer protocols (TCP, UDP, HTTP, DNS). Developed custom Wireshark display filters to isolate anomalous TCP streams, cleartext credential leaks, and C2 beaconing.',
    decisions: [
      'Correlated Zeek logs and Wireshark captures to detect Nmap port scanning and Gobuster directory brute-forcing.',
      'Inspected TCP, UDP, HTTP, and DNS payloads for cleartext credentials and data exfiltration.',
      'Authored custom Wireshark display filters to isolate anomalous TCP streams and extract malicious payloads faster.'
    ],
    stack: ['Wireshark', 'Zeek', 'TCPDump', 'Nmap', 'Gobuster', 'OSI / TCP-IP'],
    outcome: 'Accelerated extraction of malicious payloads and documented network-level IoCs across 500MB+ of captured traffic.'
  }
];

const CAPABILITIES = {
  engineering: {
    index: 'A.01',
    title: 'SYSTEMS & ENGINEERING',
    description: 'Full-Stack Software Engineer (B.Sc. CS) architecting scalable multi-tenant SaaS platforms, type-safe APIs, and sub-150ms web applications.',
    items: [
      { name: 'NestJS / Node.js / Express', detail: 'Scalable REST APIs, Passport.js, JWT, RBAC' },
      { name: 'React / Angular / Next.js', detail: 'TypeScript, Tailwind CSS, ngx-translate, Figma' },
      { name: 'PostgreSQL / Prisma / MongoDB', detail: 'Relational schemas, indexing (-25% latency), ORM' },
      { name: 'Convex / Serverless & AI', detail: 'Real-time backends (<150ms), Google GenAI, Vapi' },
      { name: 'Payments & Auth', detail: 'Tap Payments API, Clerk, multi-tenant isolation' }
    ]
  },
  security: {
    index: 'B.02',
    title: 'SECURITY & SOC OPERATIONS',
    description: 'Certified Junior SOC Analyst combining 2+ years of backend engineering with SIEM/EDR monitoring, DFIR, and network traffic analysis.',
    items: [
      { name: 'SIEM & Log Analysis', detail: 'Splunk (SPL), ELK / Kibana (KQL), Wazuh' },
      { name: 'Endpoint & DFIR', detail: 'Sysmon, Windows Event Logs, Autopsy, Phishing IR' },
      { name: 'Network & Packet Analysis', detail: 'Wireshark, Zeek, TCPDump, Huawei HCIA (OSPF/BGP)' },
      { name: 'Threat Intel & Malware', detail: 'MITRE ATT&CK, YARA, OpenCTI, VirusTotal' },
      { name: 'AppSec & Scripting', detail: 'OWASP Top 10, Python, Bash, Regex, Burp Suite, Nmap' }
    ]
  }
};

const CHANGELOG = [
  {
    date: 'JAN 2026 — PRESENT',
    code: 'LOG.01',
    title: 'Magnet — Software Engineer (Backend & Security)',
    type: 'EXPERIENCE • CAIRO, EGYPT',
    note: 'Co-developed Algor Clinic multi-tenant SaaS with NestJS & PostgreSQL resilient to OWASP Top 10 vulnerabilities, implementing secure auth/authz and server-side log monitoring.'
  },
  {
    date: 'JUN 2024 — PRESENT',
    code: 'LOG.02',
    title: 'Freelance Full-Stack Developer',
    type: 'EXPERIENCE • REMOTE',
    note: 'Architected and delivered 6 end-to-end web apps (React, Angular, NestJS/Node.js, PostgreSQL, Prisma ORM), cutting API response latency by 25% via caching and indexing.'
  },
  {
    date: '2022 — 2026',
    code: 'LOG.03',
    title: 'B.Sc. Computer Science (Minor in Cybersecurity)',
    type: 'EDUCATION • EL SHOROUK ACADEMY (GPA 3.0 / 4.0)',
    note: 'Recipient of the Information Technology Institute (ITI) and National Telecommunication Institute (NTI) web development scholarship (Aug 2022 – Aug 2026).'
  },
  {
    date: '2025 — 2026',
    code: 'LOG.04',
    title: 'TryHackMe SOC L1, Google Cybersecurity, Cisco & HCIA',
    type: 'SECURITY CERTIFICATIONS',
    note: 'Completed TryHackMe SOC Level 1 / Cyber Security 101 / Pre-Security, Google Cybersecurity Professional Certificate (9 courses), Cisco CyberOps Fundamentals, and Huawei HCIA Routing & Switching.'
  },
  {
    date: '2022 — 2025',
    code: 'LOG.05',
    title: 'ITI Full Stack & MEAN Stack, IBM, Black Horse, Udacity',
    type: 'ENGINEERING CERTIFICATIONS',
    note: 'Certified Full Stack Developer & MEAN Stack Development (ITI 2025), Full Stack Development (IBM 2024), Backend Development (Black Horse 2024), Full Stack Node.js (Udemy), and Front-End (EgyptFWD / Udacity 2022).'
  }
];

/* ============================================================================
   2. THREE.JS SCULPTURAL HERO ARTIFACT
   ============================================================================ */
function ThreeHeroCanvas({ paused = false }) {
  const containerRef = useRef(null);
  const pausedRef = useRef(paused);
  const syncLoopRef = useRef(null);

  useEffect(() => {
    pausedRef.current = paused;
    syncLoopRef.current?.();
  }, [paused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth;
    let height = container.clientHeight;

    // Scene & atmospheric depth fog matching matte obsidian #080808
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080808, 0.14);

    // Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x080808, 0);
    container.appendChild(renderer.domElement);

    // Group to hold the sculptural centerpiece for smooth parallax & scroll
    const artifactGroup = new THREE.Group();
    scene.add(artifactGroup);

    // Lighting — moody directional studio setup (warm key + cool rim)
    const ambientLight = new THREE.AmbientLight(0x1f1f1f, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf2e8d5, 2.2);
    keyLight.position.set(5, 6, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xb8c5d6, 1.35);
    rimLight.position.set(-6, -3, -4);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0xff3b00, 1.2, 12);
    accentLight.position.set(2.8, -1.8, 3.2);
    scene.add(accentLight);

    // 1. Core Sculptural Icosahedron with dynamically displaced vertices
    const coreGeo = new THREE.IcosahedronGeometry(1.85, 4);
    const basePositions = coreGeo.attributes.position.array.slice();
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x161616,
      metalness: 0.78,
      roughness: 0.34,
      flatShading: true
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    artifactGroup.add(coreMesh);

    // 2. Fine architectural wireframe shell slightly outside core
    const wireGeo = new THREE.IcosahedronGeometry(2.08, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xf2f0ea,
      wireframe: true,
      transparent: true,
      opacity: 0.12
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    artifactGroup.add(wireMesh);

    // 3. Razor-thin Torus Knot inner precision lattice
    const knotGeo = new THREE.TorusKnotGeometry(1.18, 0.014, 140, 12, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xf2f0ea,
      metalness: 0.9,
      roughness: 0.2,
      transparent: true,
      opacity: 0.42
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    artifactGroup.add(knotMesh);

    // 4. Precision orbital rings
    const ringMatPrimary = new THREE.MeshBasicMaterial({
      color: 0xf2f0ea,
      transparent: true,
      opacity: 0.18
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.008, 8, 120), ringMatPrimary);
    ring1.rotation.x = Math.PI * 0.42;
    ring1.rotation.y = Math.PI * 0.12;
    artifactGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.25, 0.006, 8, 120), new THREE.MeshBasicMaterial({
      color: 0xff3b00,
      transparent: true,
      opacity: 0.35
    }));
    ring2.rotation.x = Math.PI * -0.35;
    ring2.rotation.z = Math.PI * 0.2;
    artifactGroup.add(ring2);

    // 5. Sparse floating geometric nodes
    const nodeCount = 28;
    const nodePositions = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      const r = 2.6 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      nodePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      nodePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      nodePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    const nodesMat = new THREE.PointsMaterial({
      color: 0xf2f0ea,
      size: 0.045,
      transparent: true,
      opacity: 0.65
    });
    const nodesPoints = new THREE.Points(nodesGeo, nodesMat);
    artifactGroup.add(nodesPoints);

    // State for smooth lerp mouse parallax & scroll depth
    const mouse = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    let scrollProgress = 0;

    const handleMouseMove = (e) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 1);
      scrollProgress = Math.min(window.scrollY / maxScroll, 1.5);
    };

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    // Animation loop — pauses offscreen, in background tabs, or while drawer 3D stage is open
    let rafId = null;
    let inView = true;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Organic breathing vertex displacement on core icosahedron
      const posAttr = coreGeo.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = basePositions[i];
        const by = basePositions[i + 1];
        const bz = basePositions[i + 2];
        const wave = Math.sin(bx * 1.45 + t * 0.75) * Math.cos(by * 1.45 + t * 0.6) * Math.sin(bz * 1.45 + t * 0.5);
        const displacement = 1 + wave * 0.085;
        arr[i] = bx * displacement;
        arr[i + 1] = by * displacement;
        arr[i + 2] = bz * displacement;
      }
      posAttr.needsUpdate = true;

      // Smooth mouse lerp
      mouse.currentX += (mouse.targetX - mouse.currentX) * 0.05;
      mouse.currentY += (mouse.targetY - mouse.currentY) * 0.05;

      // Continuous sculptural rotation + parallax offset
      const isMobile = width < 768;
      artifactGroup.position.x = (isMobile ? 0 : 1.35) + mouse.currentX * 0.35;
      artifactGroup.position.y = (isMobile ? 0.3 : 0) + mouse.currentY * 0.25 - scrollProgress * 0.85;
      artifactGroup.position.z = -scrollProgress * 2.2;

      const scale = Math.max(0.55, (isMobile ? 0.72 : 1) - scrollProgress * 0.2);
      artifactGroup.scale.setScalar(scale);

      coreMesh.rotation.y = t * 0.14 + mouse.currentX * 0.45;
      coreMesh.rotation.x = t * 0.09 - mouse.currentY * 0.3;

      wireMesh.rotation.y = -t * 0.09 + mouse.currentX * 0.25;
      wireMesh.rotation.z = t * 0.05;

      knotMesh.rotation.x = t * 0.22;
      knotMesh.rotation.y = -t * 0.18;

      ring1.rotation.z = t * 0.08;
      ring2.rotation.y = -t * 0.11;
      nodesPoints.rotation.y = t * 0.04;

      renderer.render(scene, camera);
    };

    const syncLoop = () => {
      const shouldRun = inView && !document.hidden && !pausedRef.current;
      if (shouldRun && rafId === null) {
        rafId = requestAnimationFrame(animate);
      } else if (!shouldRun && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
    syncLoopRef.current = syncLoop;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(container);
    document.addEventListener('visibilitychange', syncLoop);

    renderer.render(scene, camera);
    syncLoop();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      syncLoopRef.current = null;
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncLoop);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      ring1.geometry.dispose();
      ringMatPrimary.dispose();
      ring2.geometry.dispose();
      ring2.material.dispose();
      nodesGeo.dispose();
      nodesMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}

/* ============================================================================
   2B. THREE.JS 3D SCREENSHOT SHOWCASE STAGE (CASE STUDY DRAWER)
   ============================================================================ */
function ThreeGalleryStage({ images, title, setCursor }) {
  const stageRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedSrc, setExpandedSrc] = useState(null);
  const stateRef = useRef({ impulse: 0, mouseX: 0, mouseY: 0, targetX: 0, targetY: 0 });
  const materialRef = useRef(null);
  const texturesRef = useRef([]);

  useEffect(() => {
    setActiveIndex(0);
    setExpandedSrc(null);
  }, [images]);

  // Switch active texture with kinetic 3D impulse
  useEffect(() => {
    const tex = texturesRef.current[activeIndex];
    if (tex && materialRef.current) {
      materialRef.current.map = tex;
      materialRef.current.needsUpdate = true;
      stateRef.current.impulse = 1;
    }
  }, [activeIndex]);

  // Keyboard navigation when gallery is mounted
  useEffect(() => {
    const onKey = (e) => {
      if (expandedSrc) {
        if (e.key === 'Escape') {
          e.stopImmediatePropagation();
          setExpandedSrc(null);
        }
        return;
      }
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i + 1) % images.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [images.length, expandedSrc]);

  useEffect(() => {
    const container = stageRef.current;
    if (!container || !images?.length) return;

    let width = container.clientWidth || 560;
    let height = container.clientHeight || 315;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x060606, 1);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Load all textures for crisp instant switching
    const loader = new THREE.TextureLoader();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    texturesRef.current = images.map((item, idx) => {
      const tex = loader.load(item.src, (loadedTex) => {
        if (idx === 0 && materialRef.current) {
          materialRef.current.map = loadedTex;
          materialRef.current.needsUpdate = true;
        }
      });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      return tex;
    });

    // Main 16:9-ish curved-feel 3D plane
    const planeGeo = new THREE.PlaneGeometry(4.45, 2.5, 24, 14);
    const pos = planeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      pos.setZ(i, -Math.pow(x * 0.22, 2) * 0.35);
    }
    planeGeo.computeVertexNormals();

    const planeMat = new THREE.MeshBasicMaterial({
      map: texturesRef.current[0],
      side: THREE.DoubleSide
    });
    materialRef.current = planeMat;
    const screenMesh = new THREE.Mesh(planeGeo, planeMat);
    group.add(screenMesh);

    // Architectural wireframe reticle behind screen
    const frameGeo = new THREE.PlaneGeometry(4.62, 2.66, 1, 1);
    const edgesGeo = new THREE.EdgesGeometry(frameGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0xff3b00,
      transparent: true,
      opacity: 0.45
    });
    const frameLines = new THREE.LineSegments(edgesGeo, edgesMat);
    frameLines.position.z = -0.14;
    group.add(frameLines);

    // Subtle floating grid dots in background
    const dotCount = 24;
    const dotPos = new Float32Array(dotCount * 3);
    for (let i = 0; i < dotCount; i++) {
      dotPos[i * 3] = (Math.random() - 0.5) * 6.5;
      dotPos[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
      dotPos[i * 3 + 2] = -0.6 - Math.random() * 1.5;
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPos, 3));
    const dotMat = new THREE.PointsMaterial({ color: 0xf2f0ea, size: 0.03, transparent: true, opacity: 0.35 });
    const dots = new THREE.Points(dotGeo, dotMat);
    scene.add(dots);

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      stateRef.current.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      stateRef.current.targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const onPointerLeave = () => {
      stateRef.current.targetX = 0;
      stateRef.current.targetY = 0;
    };
    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || 560;
      height = container.clientHeight || 315;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    container.addEventListener('mousemove', onPointerMove);
    container.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('resize', onResize);

    let rafId;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const s = stateRef.current;

      s.mouseX += (s.targetX - s.mouseX) * 0.08;
      s.mouseY += (s.targetY - s.mouseY) * 0.08;
      s.impulse *= 0.88;

      group.rotation.y = s.mouseX * 0.16 + Math.sin(t * 0.8) * 0.025 + s.impulse * 0.32;
      group.rotation.x = -s.mouseY * 0.11 + Math.cos(t * 0.6) * 0.015;
      group.position.y = Math.sin(t * 1.1) * 0.035;
      const pulse = 1 - s.impulse * 0.06;
      group.scale.setScalar(pulse);

      frameLines.rotation.z = s.mouseX * -0.02;
      dots.rotation.y = t * 0.03;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('mousemove', onPointerMove);
      container.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      planeGeo.dispose();
      planeMat.dispose();
      frameGeo.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      texturesRef.current.forEach((tex) => tex.dispose());
      texturesRef.current = [];
      materialRef.current = null;
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [images]);

  const current = images[activeIndex] || images[0];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase">
        <span className="text-[#ff3b00]">00. VISUAL ARTIFACT // 3D STAGE</span>
        <button
          type="button"
          onClick={() => setExpandedSrc(current.src)}
          onMouseEnter={() => setCursor('ZOOM')}
          onMouseLeave={() => setCursor('')}
          className="text-[#8a8a86] hover:text-[#f2f0ea] transition-colors"
        >
          EXPAND FULL ↗
        </button>
      </div>

      {/* Three.js Canvas Stage */}
      <div
        ref={stageRef}
        onClick={() => setExpandedSrc(current.src)}
        onMouseEnter={() => setCursor('3D VIEW')}
        onMouseLeave={() => setCursor('')}
        className="w-full aspect-video hairline bg-[#060606] relative overflow-hidden"
        title={`${title} — ${current.label}`}
      />

      {/* Caption & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <div className="font-mono text-[10px] tracking-[0.16em] text-[#8a8a86] uppercase truncate">
          <span className="text-[#f2f0ea] mr-2">[{String(activeIndex + 1).padStart(2, '0')}/{String(images.length).padStart(2, '0')}]</span>
          {current.label}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] tracking-[0.14em]">
          <button
            type="button"
            aria-label="Previous screenshot"
            onClick={() => setActiveIndex((i) => (i - 1 + images.length) % images.length)}
            onMouseEnter={() => setCursor('PREV')}
            onMouseLeave={() => setCursor('')}
            className="px-2.5 py-1.5 hairline text-[#8a8a86] hover:text-[#f2f0ea] hover:border-[#f2f0ea]/40 transition-colors"
          >
            ←
          </button>
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`View screenshot ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setCursor(`0${idx + 1}`)}
              onMouseLeave={() => setCursor('')}
              className={`px-2 py-1.5 border transition-colors ${
                idx === activeIndex
                  ? 'bg-[#ff3b00] border-[#ff3b00] text-[#080808] font-bold'
                  : 'border-[rgba(242,240,234,0.12)] text-[#8a8a86] hover:text-[#f2f0ea]'
              }`}
            >
              {String(idx + 1).padStart(2, '0')}
            </button>
          ))}
          <button
            type="button"
            aria-label="Next screenshot"
            onClick={() => setActiveIndex((i) => (i + 1) % images.length)}
            onMouseEnter={() => setCursor('NEXT')}
            onMouseLeave={() => setCursor('')}
            className="px-2.5 py-1.5 hairline text-[#8a8a86] hover:text-[#f2f0ea] hover:border-[#f2f0ea]/40 transition-colors"
          >
            →
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {expandedSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.label}
          onClick={() => setExpandedSrc(null)}
          className="fixed inset-0 z-[100] bg-[#080808]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <div className="w-full max-w-6xl flex items-center justify-between mb-3 font-mono text-xs tracking-[0.18em] uppercase">
            <span className="text-[#f2f0ea]">{current.label}</span>
            <button
              type="button"
              onClick={() => setExpandedSrc(null)}
              className="text-[#ff3b00] hover:text-[#f2f0ea]"
            >
              CLOSE [ESC]
            </button>
          </div>
          <img
            src={expandedSrc}
            alt={current.label}
            className="max-w-6xl max-h-[82vh] w-auto h-auto object-contain hairline"
          />
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   3. CUSTOM MAGNETIC CURSOR (DESKTOP)
   ============================================================================ */
function MagneticCursor({ cursorState }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let rafId;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    loop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  const hasLabel = Boolean(cursorState.label);

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[9999]">
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#ff3b00] transition-opacity duration-200 ${hasLabel ? 'opacity-0' : 'opacity-100'}`}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full flex items-center justify-center border transition-all duration-300 ease-out ${
          hasLabel
            ? 'w-20 h-20 bg-[#ff3b00] border-[#ff3b00] text-[#080808]'
            : 'w-9 h-9 bg-transparent border-[#f2f0ea]/35 text-transparent'
        }`}
      >
        <span className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase">
          {cursorState.label}
        </span>
      </div>
    </div>
  );
}

/* ============================================================================
   4. LINE-MASK SCROLL REVEAL COMPONENT
   ============================================================================ */
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        style={{
          transform: visible ? 'translateY(0)' : 'translateY(105%)',
          opacity: visible ? 1 : 0,
          transition: `transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, opacity 0.65s ease ${delay}ms`
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* ============================================================================
   5. MAIN APPLICATION
   ============================================================================ */
export default function App() {
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [cairoTime, setCairoTime] = useState('');
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);
  const [cursorState, setCursorState] = useState({ label: '' });
  const [toast, setToast] = useState('');

  // Load Google Fonts & global CSS safely once
  useEffect(() => {
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap';
    document.head.appendChild(fontLink);

    const styleEl = document.createElement('style');
    styleEl.textContent = `
      :root {
        --bg: #080808;
        --ink: #f2f0ea;
        --muted: #8a8a86;
        --hairline: rgba(242, 240, 234, 0.12);
        --accent: #ff3b00;
      }
      html {
        background-color: var(--bg);
        color: var(--ink);
        scroll-behavior: smooth;
      }
      body {
        margin: 0;
        background-color: var(--bg);
        color: var(--ink);
        font-family: 'Space Grotesk', sans-serif;
        overflow-x: hidden;
      }
      .font-display { font-family: 'Syne', sans-serif; }
      .font-mono { font-family: 'JetBrains Mono', monospace; }
      .hairline-t { border-top: 1px solid var(--hairline); }
      .hairline-b { border-bottom: 1px solid var(--hairline); }
      .hairline-l { border-left: 1px solid var(--hairline); }
      .hairline-r { border-right: 1px solid var(--hairline); }
      .hairline { border: 1px solid var(--hairline); }

      /* Subtle tactile film grain overlay */
      .film-grain {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 900;
        opacity: 0.038;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
      }

      /* Infinite Marquee */
      @keyframes marquee {
        0% { transform: translateX(0%); }
        100% { transform: translateX(-50%); }
      }
      .animate-marquee {
        display: flex;
        width: max-content;
        animation: marquee 28s linear infinite;
      }
      .animate-marquee:hover {
        animation-play-state: paused;
      }

      /* Custom selection */
      ::selection {
        background: #ff3b00;
        color: #080808;
      }
      @media (min-width: 1024px) {
        body, a, button { cursor: none; }
      }
      @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto; }
        .animate-marquee { animation: none; }
      }
    `;
    document.head.appendChild(styleEl);

    return () => {
      document.head.removeChild(fontLink);
      document.head.removeChild(styleEl);
    };
  }, []);

  // Quick silky preloader (<1.1s)
  useEffect(() => {
    const start = performance.now();
    const duration = 900;
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setProgress(Math.floor(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setLoaded(true), 120);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Live Cairo / UTC clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Cairo',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).format(now);
        setCairoTime(`${formatted} EET`);
      } catch {
        setCairoTime('UTC+2');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // Close drawer with Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'ALL') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const setCursor = (label = '') => setCursorState({ label });

  const copyEmail = () => {
    const email = 'omarhazem6311@gmail.com';
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setToast(`COPIED — ${email}`);
    setTimeout(() => setToast(''), 2600);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#f2f0ea] relative selection:bg-[#ff3b00] selection:text-[#080808]">
      {/* Subtle tactile film grain */}
      <div className="film-grain" aria-hidden="true" />

      {/* Custom Magnetic Cursor (Desktop) */}
      <MagneticCursor cursorState={cursorState} />

      {/* ====================================================================
          PRELOADER CURTAIN
         ==================================================================== */}
      <div
        className={`fixed inset-0 z-[1000] bg-[#080808] flex flex-col justify-between p-6 md:p-10 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          loaded ? '-translate-y-full pointer-events-none' : 'translate-y-0'
        }`}
      >
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-[#8a8a86]">
          <span>SYSTEMS / SECURITY</span>
          <span>INIT // 2026</span>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div className="font-display text-3xl sm:text-6xl font-bold tracking-tight">
            LOADING ARCHIVE<span className="text-[#ff3b00]">.</span>
          </div>
          <div className="font-mono text-xl sm:text-4xl font-medium text-[#ff3b00] tabular-nums shrink-0">
            {String(progress).padStart(3, '0')}%
          </div>
        </div>
      </div>

      {/* ====================================================================
          HEADER — Minimal Single-Row Swiss Bar
         ==================================================================== */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#080808]/85 backdrop-blur-md hairline-b">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
          <a
            href="#hero"
            onMouseEnter={() => setCursor('TOP')}
            onMouseLeave={() => setCursor('')}
            className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase"
          >
            <span className="inline-block w-2 h-2 bg-[#ff3b00]" />
            <span className="font-bold text-[#f2f0ea]">OMAR.HAZEM</span>
          </a>

          <div className="hidden md:flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#8a8a86]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff3b00] animate-pulse" />
            <span>CAIRO, EG — {cairoTime}</span>
          </div>

          <nav className="flex items-center gap-5 sm:gap-8 font-mono text-[11px] tracking-[0.16em] uppercase text-[#8a8a86]">
            <a href="#work" onMouseEnter={() => setCursor('GO')} onMouseLeave={() => setCursor('')} className="hover:text-[#f2f0ea] transition-colors">Work</a>
            <a href="#capabilities" onMouseEnter={() => setCursor('GO')} onMouseLeave={() => setCursor('')} className="hover:text-[#f2f0ea] transition-colors hidden sm:inline">Capabilities</a>
            <a href="#log" onMouseEnter={() => setCursor('GO')} onMouseLeave={() => setCursor('')} className="hover:text-[#f2f0ea] transition-colors hidden sm:inline">Log</a>
            <a href="#contact" onMouseEnter={() => setCursor('TALK')} onMouseLeave={() => setCursor('')} className="text-[#f2f0ea] hover:text-[#ff3b00] transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* ====================================================================
          HERO — Three.js Sculptural Centerpiece + Monumental Typography
         ==================================================================== */}
      <section id="hero" className="relative min-h-screen flex flex-col justify-end pt-24 pb-10 sm:pb-14 overflow-hidden">
        <ThreeHeroCanvas paused={Boolean(selectedProject)} />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-9">
              <div className="font-mono text-[11px] sm:text-xs tracking-[0.22em] text-[#8a8a86] uppercase mb-5 flex items-center gap-3">
                <span className="text-[#ff3b00]">[00]</span>
                <span>OMAR HAZEM MOSTAFA — FULLSTACK &amp; CYBERSECURITY</span>
              </div>

              <h1 className="font-display font-extrabold text-[clamp(1.95rem,6vw,5.75rem)] leading-[0.9] tracking-[-0.03em] uppercase text-[#f2f0ea]">
                <span className="block whitespace-nowrap">SYSTEMS</span>
                <span className="block whitespace-nowrap">ENGINEER<span className="text-[#ff3b00]"> /</span></span>
                <span className="block whitespace-nowrap text-[#f2f0ea]/90">SECURITY</span>
                <span className="block whitespace-nowrap">ANALYST<span className="text-[#ff3b00]">.</span></span>
              </h1>
            </div>

            <div className="lg:col-span-3 space-y-6 pb-2">
              <p className="text-sm sm:text-[15px] text-[#8a8a86] leading-relaxed">
                Full-Stack Software Engineer (B.Sc. CS, Minor in Cybersecurity) architecting scalable multi-tenant SaaS backends with NestJS &amp; PostgreSQL, and defending systems via SIEM/EDR monitoring and threat analysis.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#work"
                  onMouseEnter={() => setCursor('VIEW')}
                  onMouseLeave={() => setCursor('')}
                  className="px-5 py-3 bg-[#f2f0ea] text-[#080808] font-mono text-[11px] font-bold tracking-[0.16em] uppercase hover:bg-[#ff3b00] hover:text-[#080808] transition-colors"
                >
                  Selected Work
                </a>
                <a
                  href="#contact"
                  onMouseEnter={() => setCursor('OPEN')}
                  onMouseLeave={() => setCursor('')}
                  className="px-5 py-3 hairline text-[#f2f0ea] font-mono text-[11px] tracking-[0.16em] uppercase hover:border-[#ff3b00] hover:text-[#ff3b00] transition-colors"
                >
                  Inquire
                </a>
              </div>
              <div className="pt-3 hairline-t flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#8a8a86]">
                <a
                  href="/cv/Omar_Hazem_FullStack_CV.pdf"
                  download="Omar_Hazem_FullStack_CV.pdf"
                  onMouseEnter={() => setCursor('PDF')}
                  onMouseLeave={() => setCursor('')}
                  className="hover:text-[#ff3b00] transition-colors"
                >
                  Full-Stack CV ↓
                </a>
                <span className="text-[#f2f0ea]/20">/</span>
                <a
                  href="/cv/Omar_Hazem_Cyber_SOC_CV.pdf"
                  download="Omar_Hazem_Cyber_SOC_CV.pdf"
                  onMouseEnter={() => setCursor('PDF')}
                  onMouseLeave={() => setCursor('')}
                  className="hover:text-[#ff3b00] transition-colors"
                >
                  Cyber SOC CV ↓
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-6 hairline-t flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-[#8a8a86] uppercase">
            <span>LAT 30.0444° N / LON 31.2357° E</span>
            <span className="flex items-center gap-2">
              SCROLL <span className="text-[#ff3b00]">↓</span>
            </span>
          </div>
        </div>
      </section>

      {/* ====================================================================
          KINETIC MARQUEE TICKER
         ==================================================================== */}
      <div className="hairline-t hairline-b py-4 overflow-hidden bg-[#0c0c0c]">
        <div className="animate-marquee font-mono text-xs tracking-[0.22em] uppercase text-[#8a8a86]">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex items-center gap-8 pr-8">
              <span>FULLSTACK ARCHITECTURE</span>
              <span className="text-[#ff3b00]">■</span>
              <span>OFFENSIVE &amp; DEFENSIVE SECURITY</span>
              <span className="text-[#ff3b00]">■</span>
              <span>EVENT-DRIVEN SYSTEMS</span>
              <span className="text-[#ff3b00]">■</span>
              <span>SOC ANALYSIS</span>
              <span className="text-[#ff3b00]">■</span>
            </span>
          ))}
        </div>
      </div>

      {/* ====================================================================
          SELECTED WORK — Editorial Table/Index Layout
         ==================================================================== */}
      <section id="work" className="py-24 sm:py-32 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 hairline-b">
          <div>
            <Reveal>
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#ff3b00] uppercase block mb-3">
                [01] SELECTED WORK
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight uppercase">
                INDEX OF OPERATIONS
              </h2>
            </Reveal>
          </div>

          {/* Interactive Filters */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase">
            {['ALL', 'FULLSTACK', 'SECURITY'].map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  onMouseEnter={() => setCursor('FILTER')}
                  onMouseLeave={() => setCursor('')}
                  className={`px-4 py-2 transition-colors border ${
                    active
                      ? 'bg-[#ff3b00] border-[#ff3b00] text-[#080808] font-bold'
                      : 'border-[rgba(242,240,234,0.12)] text-[#8a8a86] hover:text-[#f2f0ea] hover:border-[#f2f0ea]/40'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-[rgba(242,240,234,0.12)] hairline-b">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelectedProject(project)}
              onMouseEnter={() => setCursor('VIEW')}
              onMouseLeave={() => setCursor('')}
              className="group w-full text-left py-8 sm:py-10 px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center transition-colors duration-300 hover:bg-[#f2f0ea] hover:text-[#080808]"
            >
              <div className="lg:col-span-1 font-mono text-xs tracking-[0.18em] text-[#ff3b00] font-bold">
                [{project.id}]
              </div>
              <div className="lg:col-span-5">
                <h3 className="font-display text-xl sm:text-3xl font-bold tracking-tight uppercase">
                  {project.title}
                </h3>
              </div>
              <div className="lg:col-span-3 font-mono text-[11px] tracking-[0.15em] uppercase text-[#8a8a86] group-hover:text-[#080808]/75">
                {project.category} — {project.role}
              </div>
              <div className="lg:col-span-2 font-mono text-[11px] tracking-[0.15em] text-[#8a8a86] group-hover:text-[#080808]/75 hidden lg:block">
                {project.year}
              </div>
              <div className="lg:col-span-1 flex lg:justify-end font-mono text-sm group-hover:translate-x-1 transition-transform">
                ↗
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ====================================================================
          CAPABILITIES & STACK — 2-Column Swiss Architectural Grid (NO bars)
         ==================================================================== */}
      <section id="capabilities" className="py-24 sm:py-32 hairline-t bg-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-14">
            <Reveal>
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#ff3b00] uppercase block mb-3">
                [02] CAPABILITIES
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight uppercase">
                DUAL-TRACK SPECIFICATION
              </h2>
            </Reveal>
          </div>

          <div className="mb-14 grid grid-cols-1 md:grid-cols-12 hairline bg-[#080808]">
            <div
              onMouseEnter={() => setCursor('OMAR')}
              onMouseLeave={() => setCursor('')}
              className="md:col-span-5 relative min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] flex items-end justify-center overflow-hidden hairline-b md:border-b-0 md:hairline-r bg-[#0c0c0c]"
            >
              <div
                className="absolute inset-0 pointer-events-none opacity-60"
                style={{
                  background: 'radial-gradient(circle at 50% 45%, rgba(255,59,0,0.14), rgba(242,240,234,0.04) 45%, transparent 72%)'
                }}
              />
              <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.2em] text-[#8a8a86] uppercase">
                ID // OH-2026
              </span>
              <img
                src="/omar-portrait.png"
                alt="Omar Hazem Mostafa"
                width="645"
                height="860"
                loading="lazy"
                decoding="async"
                className="relative z-10 w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] h-[330px] sm:h-[390px] lg:h-[430px] object-contain object-bottom scale-110 origin-bottom grayscale contrast-110 hover:grayscale-0 transition-all duration-500"
              />
            </div>

            <div className="md:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div>
                <div className="font-mono text-[11px] tracking-[0.2em] text-[#ff3b00] uppercase mb-3">
                  OPERATOR PROFILE
                </div>
                <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight mb-4">
                  OMAR HAZEM MOSTAFA
                </h3>
                <p className="text-sm sm:text-[15px] text-[#8a8a86] leading-relaxed max-w-2xl">
                  B.Sc. Computer Science graduate (Minor in Cybersecurity, El Shorouk Academy) &amp; ITI/NTI scholarship recipient. Combining 2+ years of full-stack backend architecture with hands-on SOC monitoring, SIEM log correlation, and network forensics.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 font-mono text-[11px] tracking-[0.15em] uppercase">
                  <a
                    href="/cv/Omar_Hazem_FullStack_CV.pdf"
                    download="Omar_Hazem_FullStack_CV.pdf"
                    onMouseEnter={() => setCursor('PDF')}
                    onMouseLeave={() => setCursor('')}
                    className="px-4 py-2.5 bg-[#f2f0ea] text-[#080808] font-bold hover:bg-[#ff3b00] transition-colors"
                  >
                    Full-Stack CV ↓
                  </a>
                  <a
                    href="/cv/Omar_Hazem_Cyber_SOC_CV.pdf"
                    download="Omar_Hazem_Cyber_SOC_CV.pdf"
                    onMouseEnter={() => setCursor('PDF')}
                    onMouseLeave={() => setCursor('')}
                    className="px-4 py-2.5 hairline text-[#f2f0ea] hover:border-[#ff3b00] hover:text-[#ff3b00] transition-colors"
                  >
                    Cyber SOC CV ↓
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 hairline-t font-mono">
                <div>
                  <div className="text-lg sm:text-xl font-bold text-[#f2f0ea]">6+ APPS</div>
                  <div className="text-[10px] tracking-[0.16em] text-[#8a8a86] uppercase">PRODUCTION DELIVERED</div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-bold text-[#f2f0ea]">10K+ LOGS</div>
                  <div className="text-[10px] tracking-[0.16em] text-[#8a8a86] uppercase">SIEM &amp; PCAP TRIAGED</div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-bold text-[#ff3b00]">CAIRO, EG</div>
                  <div className="text-[10px] tracking-[0.16em] text-[#8a8a86] uppercase">OPEN TO WORK / REMOTE</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 hairline">
            {[CAPABILITIES.engineering, CAPABILITIES.security].map((col, idx) => (
              <div
                key={col.index}
                className={`p-7 sm:p-10 lg:p-12 ${idx === 0 ? 'lg:hairline-r hairline-b lg:border-b-0' : ''}`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-[#8a8a86] mb-6">
                  <span className="text-[#ff3b00]">{col.index}</span>
                  <span>DISCIPLINE</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase mb-4">
                  {col.title}
                </h3>
                <p className="text-sm text-[#8a8a86] leading-relaxed mb-10 max-w-md">
                  {col.description}
                </p>

                <ul className="divide-y divide-[rgba(242,240,234,0.12)] hairline-t">
                  {col.items.map((item) => (
                    <li key={item.name} className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <span className="font-medium text-sm sm:text-base text-[#f2f0ea]">{item.name}</span>
                      <span className="font-mono text-[11px] text-[#8a8a86]">{item.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          EXPERIENCE / TRAINING TIMELINE LOG
         ==================================================================== */}
      <section id="log" className="py-24 sm:py-32 hairline-t max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-14">
          <Reveal>
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#ff3b00] uppercase block mb-3">
              [03] CHANGELOG
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight uppercase">
              EXPERIENCE &amp; TRAINING
            </h2>
          </Reveal>
        </div>

        <div className="divide-y divide-[rgba(242,240,234,0.12)] hairline-t hairline-b">
          {CHANGELOG.map((entry) => (
            <div key={entry.code} className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-3 font-mono text-xs tracking-[0.16em] text-[#8a8a86]">
                <span className="text-[#ff3b00] mr-3">{entry.code}</span>
                <span>{entry.date}</span>
              </div>
              <div className="lg:col-span-4">
                <h3 className="font-display text-xl font-bold uppercase text-[#f2f0ea]">{entry.title}</h3>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#8a8a86] uppercase mt-1 block">{entry.type}</span>
              </div>
              <div className="lg:col-span-5 text-sm text-[#8a8a86] leading-relaxed">
                {entry.note}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          CONTACT SECTION — Massive Typographic CTA
         ==================================================================== */}
      <section id="contact" className="py-24 sm:pt-32 sm:pb-24 hairline-t bg-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <span className="font-mono text-[11px] tracking-[0.22em] text-[#ff3b00] uppercase block mb-6">
            [04] INITIATE CONTACT
          </span>

          <h2 className="font-display font-extrabold text-[clamp(2.8rem,9.2vw,8.8rem)] leading-[0.88] tracking-[-0.03em] uppercase mb-14">
            <span className="block">LET&apos;S BUILD</span>
            <span className="block text-[#8a8a86]">/ <span className="text-[#f2f0ea]">SECURE IT</span><span className="text-[#ff3b00]">.</span></span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-10 hairline-t items-end">
            <div className="md:col-span-7">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#8a8a86] uppercase block mb-2">
                DIRECT DISPATCH (CLICK TO COPY)
              </span>
              <button
                onClick={copyEmail}
                onMouseEnter={() => setCursor('COPY')}
                onMouseLeave={() => setCursor('')}
                className="font-mono text-base sm:text-xl lg:text-2xl xl:text-3xl text-[#f2f0ea] hover:text-[#ff3b00] transition-colors text-left"
              >
                omarhazem6311@gmail.com
              </button>
              <div className="font-mono text-xs tracking-[0.16em] text-[#8a8a86] mt-2">
                +20 120 307 2211 • CAIRO, EGYPT
              </div>
            </div>

            <div className="md:col-span-5 flex flex-wrap md:justify-end gap-6 font-mono text-xs tracking-[0.18em] uppercase">
              <a
                href="https://github.com/OmarHazem77"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setCursor('OPEN')}
                onMouseLeave={() => setCursor('')}
                className="hover:text-[#ff3b00] transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/omar-hazem-ab1474263"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setCursor('OPEN')}
                onMouseLeave={() => setCursor('')}
                className="hover:text-[#ff3b00] transition-colors"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://wa.me/201203072211"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setCursor('CHAT')}
                onMouseLeave={() => setCursor('')}
                className="hover:text-[#ff3b00] transition-colors"
              >
                WhatsApp ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          FOOTER — Swiss Architectural Colophon & Quick Index
         ==================================================================== */}
      <footer className="hairline-t bg-[#080808]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 divide-[rgba(242,240,234,0.12)] hairline-b">
            {/* Brand & Availability */}
            <div className="md:col-span-5 py-10 md:pr-8 md:hairline-r space-y-4">
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase">
                <span className="inline-block w-2 h-2 bg-[#ff3b00]" />
                <span className="font-bold text-[#f2f0ea]">OMAR HAZEM MOSTAFA</span>
              </div>
              <p className="text-xs sm:text-sm text-[#8a8a86] leading-relaxed max-w-sm">
                Full-Stack Software Engineer &amp; Certified Junior SOC Analyst building scalable web architectures and resilient defensive systems.
              </p>
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 hairline bg-[#0c0c0c] font-mono text-[10px] tracking-[0.18em] uppercase text-[#f2f0ea]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff3b00] animate-pulse" />
                <span>AVAILABLE FOR FULL-TIME &amp; FREELANCE</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-[10px] tracking-[0.18em] uppercase text-[#8a8a86]">
                <a
                  href="/cv/Omar_Hazem_FullStack_CV.pdf"
                  download="Omar_Hazem_FullStack_CV.pdf"
                  onMouseEnter={() => setCursor('PDF')}
                  onMouseLeave={() => setCursor('')}
                  className="hover:text-[#ff3b00] transition-colors"
                >
                  Full-Stack CV ↓
                </a>
                <a
                  href="/cv/Omar_Hazem_Cyber_SOC_CV.pdf"
                  download="Omar_Hazem_Cyber_SOC_CV.pdf"
                  onMouseEnter={() => setCursor('PDF')}
                  onMouseLeave={() => setCursor('')}
                  className="hover:text-[#ff3b00] transition-colors"
                >
                  Cyber SOC CV ↓
                </a>
              </div>
            </div>

            {/* Section Index */}
            <div className="md:col-span-4 py-10 md:px-8 md:hairline-r">
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#ff3b00] uppercase block mb-4">
                NAVIGATION
              </span>
              <ul className="grid grid-cols-2 gap-y-3 gap-x-4 font-mono text-xs tracking-[0.16em] uppercase text-[#8a8a86]">
                <li>
                  <a href="#hero" onMouseEnter={() => setCursor('GO')} onMouseLeave={() => setCursor('')} className="hover:text-[#f2f0ea] transition-colors">[00] Overview</a>
                </li>
                <li>
                  <a href="#work" onMouseEnter={() => setCursor('GO')} onMouseLeave={() => setCursor('')} className="hover:text-[#f2f0ea] transition-colors">[01] Work</a>
                </li>
                <li>
                  <a href="#capabilities" onMouseEnter={() => setCursor('GO')} onMouseLeave={() => setCursor('')} className="hover:text-[#f2f0ea] transition-colors">[02] Capabilities</a>
                </li>
                <li>
                  <a href="#log" onMouseEnter={() => setCursor('GO')} onMouseLeave={() => setCursor('')} className="hover:text-[#f2f0ea] transition-colors">[03] Changelog</a>
                </li>
              </ul>
            </div>

            {/* Direct Channels */}
            <div className="md:col-span-3 py-10 md:pl-8">
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#ff3b00] uppercase block mb-4">
                CHANNELS
              </span>
              <ul className="space-y-2.5 font-mono text-xs tracking-[0.16em] uppercase text-[#8a8a86]">
                <li>
                  <a href="https://github.com/OmarHazem77" target="_blank" rel="noopener noreferrer" onMouseEnter={() => setCursor('OPEN')} onMouseLeave={() => setCursor('')} className="hover:text-[#f2f0ea] transition-colors">GitHub ↗</a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/in/omar-hazem-ab1474263" target="_blank" rel="noopener noreferrer" onMouseEnter={() => setCursor('OPEN')} onMouseLeave={() => setCursor('')} className="hover:text-[#f2f0ea] transition-colors">LinkedIn ↗</a>
                </li>
                <li>
                  <a href="https://wa.me/201203072211" target="_blank" rel="noopener noreferrer" onMouseEnter={() => setCursor('CHAT')} onMouseLeave={() => setCursor('')} className="hover:text-[#f2f0ea] transition-colors">WhatsApp ↗</a>
                </li>
                <li>
                  <a href="tel:+201203072211" onMouseEnter={() => setCursor('CALL')} onMouseLeave={() => setCursor('')} className="hover:text-[#f2f0ea] transition-colors">+20 120 307 2211</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[10px] tracking-[0.2em] text-[#8a8a86] uppercase">
            <span>© 2026 OMAR HAZEM MOSTAFA. ALL RIGHTS RESERVED.</span>
            <span className="hidden lg:inline">CAIRO, EG — {cairoTime}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              onMouseEnter={() => setCursor('TOP')}
              onMouseLeave={() => setCursor('')}
              className="text-[#f2f0ea] hover:text-[#ff3b00] transition-colors flex items-center gap-2"
            >
              <span>BACK TO TOP</span>
              <span className="text-[#ff3b00]">↑</span>
            </button>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          SLIDE-OVER TECHNICAL CASE STUDY DRAWER
         ==================================================================== */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 ${
          selectedProject ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setSelectedProject(null)}
          className="absolute inset-0 bg-[#080808]/80 backdrop-blur-sm"
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject ? selectedProject.title : 'Project case study'}
          className={`absolute top-0 right-0 h-full w-full max-w-2xl bg-[#0b0b0b] hairline-l p-6 sm:p-10 lg:p-12 overflow-y-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            selectedProject ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {selectedProject && (
            <div className="space-y-8">
              <div className="flex items-center justify-between pb-6 hairline-b">
                <span className="font-mono text-xs tracking-[0.2em] text-[#ff3b00]">
                  CASE STUDY // [{selectedProject.id}]
                </span>
                <button
                  onClick={() => setSelectedProject(null)}
                  onMouseEnter={() => setCursor('CLOSE')}
                  onMouseLeave={() => setCursor('')}
                  className="font-mono text-xs tracking-[0.18em] uppercase text-[#8a8a86] hover:text-[#f2f0ea] transition-colors"
                >
                  CLOSE [ESC]
                </button>
              </div>

              <div>
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#8a8a86] uppercase">
                  {selectedProject.category} — {selectedProject.role} ({selectedProject.year})
                </span>
                <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase mt-2 leading-tight">
                  {selectedProject.title}
                </h3>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setCursor('OPEN')}
                    onMouseLeave={() => setCursor('')}
                    className="inline-flex items-center gap-2 mt-4 px-4 py-2.5 bg-[#f2f0ea] text-[#080808] font-mono text-[11px] font-bold tracking-[0.16em] uppercase hover:bg-[#ff3b00] transition-colors"
                  >
                    Live Deployment ↗
                  </a>
                )}
              </div>

              <div className="space-y-6 text-sm text-[#d4d2cc] leading-relaxed">
                {selectedProject.images?.length > 0 && (
                  <ThreeGalleryStage
                    images={selectedProject.images}
                    title={selectedProject.title}
                    setCursor={setCursor}
                  />
                )}

                <div>
                  <h4 className="font-mono text-[10px] tracking-[0.22em] text-[#ff3b00] uppercase mb-2">
                    01. THE CHALLENGE
                  </h4>
                  <p className="text-[#8a8a86]">{selectedProject.challenge}</p>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] tracking-[0.22em] text-[#ff3b00] uppercase mb-2">
                    02. ARCHITECTURE / SECURITY BREAKDOWN
                  </h4>
                  <p className="text-[#8a8a86]">{selectedProject.architecture}</p>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] tracking-[0.22em] text-[#ff3b00] uppercase mb-2">
                    03. KEY DECISIONS
                  </h4>
                  <ul className="space-y-2 text-[#8a8a86]">
                    {selectedProject.decisions.map((d, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="text-[#ff3b00] font-mono text-xs">—</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] tracking-[0.22em] text-[#ff3b00] uppercase mb-3">
                    04. STACK &amp; TOOLING
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] tracking-[0.14em] uppercase px-3 py-1.5 hairline text-[#f2f0ea]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-5 hairline bg-[#080808]">
                  <h4 className="font-mono text-[10px] tracking-[0.22em] text-[#f2f0ea] uppercase mb-2">
                    OUTCOME
                  </h4>
                  <p className="text-[#8a8a86] text-sm">{selectedProject.outcome}</p>
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* ====================================================================
          MINIMAL TOAST NOTIFICATION
         ==================================================================== */}
      <div
        className={`fixed bottom-6 right-6 z-[999] px-5 py-3 bg-[#f2f0ea] text-[#080808] font-mono text-[11px] font-bold tracking-[0.16em] uppercase transition-all duration-300 ${
          toast ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'
        }`}
      >
        {toast}
      </div>
    </div>
  );
}
