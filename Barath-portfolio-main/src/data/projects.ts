export type ProjectDetails = {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  image?: string;
  caseStudy?: {
    role: string;
    about: string;
    features: string[];
    challenges?: string[];
    innerImage: string;
    deliverables?: string[];
    iconName?: string;
    customIcon?: string;
  };
};

export const projects: ProjectDetails[] = [
  { 
    id: "whatsapp-chatbot-docgen", 
    title: "WhatsApp Chatbot Integration", 
    desc: "Java Developer - Backend integration processing requests from a WhatsApp chatbot and generating dynamic documents securely stored in AWS S3.", 
    tags: ["Java", "Spring Boot", "Microservices", "AWS S3", "REST APIs"], 
    image: "/whatsapp-project.png",
    caseStudy: {
      role: "Backend Developer",
      about: "Developed backend services using Java and Spring Boot to process requests from a WhatsApp chatbot. Implemented dynamic generation of PDF and XLSX documents based on user request types. Stored generated documents in AWS S3 and enabled secure access through domain URLs using streaming APIs for efficient document delivery.",
      features: [
        "Built resilient microservices with Java and Spring Boot to handle concurrent WhatsApp chatbot requests natively.",
        "Implemented a document generation service to dynamically format PDF and XLSX outputs.",
        "Integrated AWS S3 for secure, highly available storage of generated documents.",
        "Exposed streaming APIs allowing end-users to securely download documents via custom domain URLs.",
      ],
      challenges: [
        "Handling asynchronous, high-throughput requests from the WhatsApp API seamlessly.",
        "Ensuring dynamic document generation (XLSX/PDF) performs efficiently without blocking main threads.",
        "Designing secure and expiring access controls using S3 for document delivery."
      ],
      innerImage: "/whatsapp-project.png",
      deliverables: ["WhatsApp API Integration", "Document Generation Service", "AWS S3 Storage Architecture", "Streaming REST APIs"],
    }
  },
  { 
    id: "scrum-management-dashboard", 
    title: "Scrum Management Dashboard", 
    desc: "A highly dynamic project management dashboard built for Agile teams featuring an intuitive Kanban board, sprint metrics, and team collaboration tracking.", 
    tags: ["React", "TypeScript", "Tailwind CSS", "Redux", "Node.js"], 
    image: "/scrum-dashboard.png",
    caseStudy: {
      role: "Frontend & UI Engineer",
      about: "Designed and implemented a Scrum Management Dashboard to streamline workflows for agile software development teams. The dashboard enables users to configure custom sprints, estimate story points, and monitor project burn-down charts in real time. It serves as a visual hub for issue tracking across 'To Do', 'In Progress', 'Review', and 'Done' column states.",
      features: [
        "Constructed a drag-and-drop Kanban interface for seamless issue lifecycle management.",
        "Built responsive real-time data visualizers (burndown charts and sprint velocity metrics).",
        "Configured robust state management to handle simultaneous updates reliably.",
        "Applied a sleek dark-mode-first aesthetic optimized for developers."
      ],
      challenges: [
        "Ensuring smooth animations and drag-and-drop capabilities without degrading performance on complex boards.",
        "Synchronizing real-time websocket updates with global UI state cleanly."
      ],
      innerImage: "/scrum-dashboard.png",
      deliverables: ["Drag & Drop Kanban", "Sprint Planning Toolset", "Analytics Dashboards", "Dark UI Component Library"],
    }
  },
  { 
    id: "jwt-architecture-implementation", 
    title: "Advanced JWT Architecture Implementation", 
    desc: "A comprehensive backend security flow employing JSON Web Tokens (JWT) for secure authentication, role-based access control, and stateless microservices.", 
    tags: ["Java", "Spring Security", "JWT", "Microservices", "REST APIs"], 
    image: "/jwt-architecture.png",
    caseStudy: {
      role: "Backend Security Specialist",
      about: "Engineered a robust, stateless security architecture utilizing JSON Web Tokens (JWT) designed for modern Microservice ecosystems. This infrastructure securely authenticates users across a distributed API Gateway without requiring persistent session databases. It scales effectively and enforces granular Role-Based Access Control (RBAC).",
      features: [
        "Implemented secure JWT generation using strong cryptographic hashing formats.",
        "Designed stateless token validation routines at the API Gateway level to reduce downstream latency.",
        "Created an automated refresh-token mechanism to keep active users authenticated securely.",
        "Enforced strict CORS policies and structured token storage methodologies to prevent XSS/CSRF."
      ],
      challenges: [
        "Validating short-lived access tokens across multiple microservices without centralized bottlenecks.",
        "Maintaining high security standards against token interception and replay attacks."
      ],
      innerImage: "/jwt-architecture.png",
      deliverables: ["Stateless Authentication", "Refresh Token Flow", "API Gateway Integration", "Spring Security Configuration"],
    }
  }
];
