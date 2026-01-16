
import { Project, WorkExperience, Certification } from './types';

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: "Walmart Global Tech",
    designation: "Senior Software Engineer",
    location: "Pittsburgh, PA",
    period: "Aug 2025 - Present",
    highlights: [
      "Architecting Walmart's next-generation barcode recognition SDK using C++20 on macOS/Linux.",
      "Developing OpenCV-based computer vision solutions for resilient barcode detection in high-throughput retail environments.",
      "Optimizing image processing pipelines to enable ultra-low latency scanning across 2,500+ global stores.",
      "Leading cross-functional Agile teams to deliver production-ready AI workflows for mobile and fixed scanners."
    ],
    environment: ["C++20", "OpenCV", "macOS", "Linux", "Agile", "AI Workflows", "Generative LLM"]
  },
  {
    company: "Hitachi Rail",
    designation: "Senior Software Engineer / Technical Lead",
    location: "Pittsburgh, PA",
    period: "March 2013 - July 2025",
    highlights: [
      "Principal lead for the architecture and deployment of critical SPIE interface Web Services utilizing WSDL and Gsoap protocols for global signaling systems.",
      "Designed and implemented complex SOAP-based web service interfaces for high-integrity data exchange between mission-critical signaling dispatcher systems.",
      "Engineered high-performance UI frameworks using Qt, QML, and C++11 with Qt Wayland compositor for deterministic behavior.",
      "Orchestrated the migration of 70+ legacy Motif screens to modern Qt Wayland/QML interfaces with custom real-time protocols.",
      "Managed deterministic UI scheduling within the Linux kernel to maintain sub-millisecond responsiveness for train control systems.",
      "Acted as Agile Scrum Master for a team of 15, ensuring delivery of high-integrity CBTC (Communication Based Train Control) systems."
    ],
    environment: ["WSDL", "SOAP", "Gsoap", "SPIE Interface", "C++11", "Qt", "QML", "Wayland", "Linux Kernel", "CBTC", "CMake", "Agile"]
  },
  {
    company: "ACS Xerox Company",
    designation: "Senior Software Engineer",
    location: "Bangalore, KA",
    period: "Dec 2010 - Nov 2012",
    highlights: [
      "Architected legacy Ticket Vending Machines (TVM) using C++11 and VC++ for international mass transit authorities.",
      "Developed multi-threaded payment processing systems leveraging PThread and CORBA communication standards.",
      "Designed robust Inter-Process Communication (IPC) models for secure, audited fare collection and transaction processing."
    ],
    environment: ["C++11", "VC++", "PThread", "CORBA", "IPC", "SQL Server", "UML"]
  },
  {
    company: "Tarang Software Technologies",
    designation: "Senior Software Engineer",
    location: "Bangalore, KA",
    period: "Dec 2006 - Dec 2010",
    highlights: [
      "Engineered embedded C++ firmware for Electronic Cash Registers (ECR) with integrated point-of-sale peripherals.",
      "Developed core inventory management and item registration modules using STL and optimized algorithms.",
      "Built network communication layers with socket programming for real-time retail transaction and inventory synchronization."
    ],
    environment: ["Embedded C++", "STL", "Socket Programming", "UNIX", "XML Parser", "VC++ 6.0"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "mcp-server-suite",
    title: "Creative Visualization - MCP Server Suite",
    subtitle: "Enterprise-Grade Microservices Architecture",
    description: "A comprehensive, enterprise-grade suite of Model Context Protocol (MCP) servers exposing specialized tools for AI assistants.",
    fullDescription: "A Modern Event-Driven MCP Microservices Architecture featuring Kong API Gateway, mcp-auth-server (OAuth2), mcp-opencv-service, and mcp-bridge-service. Implements the Claim Check Pattern for data ingestion, separating binary data (Data Plane) from metadata (Control Plane) using S3/MinIO and Kafka event streaming for maximum scalability.",
    tags: ["Microservices", "OpenCV", "Kafka", "Kong", "C++", "Python"],
    techStack: ["Kong Gateway v3.9.1", "Apache Kafka", "Redis", "PostgreSQL", "NeonDB", "Prometheus", "Grafana", "OpenCV"],
    features: [
      "Kong API Gateway for centralized entry point, JWT validation, and rate limiting",
      "OAuth 2.0 Authentication Service with PKCE and token rotation",
      "High-performance OpenCV REST API with Kafka integration",
      "Claim Check Pattern for efficient large-file data ingestion",
      "Comprehensive monitoring with Prometheus metrics and Grafana dashboards"
    ],
    githubUrl: "https://github.com/naveenah",
    type: 'hobby'
  },
  {
    id: "ai-brand-automator",
    title: "AI Brand Automator",
    subtitle: "Multi-tenant SaaS for Brand Building",
    description: "A multi-tenant SaaS platform helping businesses create brand strategies using Google Gemini AI.",
    fullDescription: "A sophisticated Django REST Framework backend with Next.js frontend powered by Google Gemini 2.0 Flash. Features schema-based data isolation for multi-tenancy, Stripe integration for billing, and automated LinkedIn scheduling.",
    tags: ["SaaS", "Gemini AI", "Django", "Next.js", "Stripe"],
    techStack: ["Next.js 15", "React 19", "Django 4.2", "Google Gemini 2.0 Flash", "PostgreSQL", "Celery", "Redis", "Stripe"],
    features: [
      "Schema-based multi-tenancy with django-tenants",
      "AI Brand Strategy Generation with Gemini 2.0 Flash",
      "LinkedIn OAuth 2.0 integration with automated post scheduling",
      "Stripe subscription plans and billing portal",
      "Dynamic real-time dashboard with activity tracking"
    ],
    githubUrl: "https://github.com/naveenah",
    type: 'hobby'
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Advanced Computer Vision with OpenCV",
    issuer: "Coursera / OpenCV.org",
    date: "2024",
    image: "https://images.unsplash.com/photo-1527430253228-e90371c6a1f9?auto=format&fit=crop&q=80&w=800",
    url: "#"
  },
  {
    title: "Generative AI & Large Language Models",
    issuer: "DeepLearning.AI",
    date: "2024",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    url: "#"
  },
  {
    title: "Qt & QML for Embedded Systems",
    issuer: "The Qt Company",
    date: "2018",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
    url: "#"
  }
];
