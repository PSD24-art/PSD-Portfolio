import printerly from "../assets/printerly.png";
import calCivil from "../assets/calCivil.png";
import funmovie from "../assets/funmovie.png";
import feedback from "../assets/Feedback.png";
import ultracut from "../assets/ultracut.png";

export const CardsArr = [
  // 1. PRINTERLY
  {
    id: 6,
    imgUrl: printerly,
    projectTitle: "Printerly | Online Printing Platform",
    projectDescription:
      "Built a full-stack printing platform that connects customers with local printing shops. Customers can discover shops, upload PDF documents, and place orders, while shopkeepers receive new orders in real time without refreshing their dashboards.",
    pModules: [
      "Customer & Shopkeeper Workflows",
      "JWT Authentication & Role-Based Access",
      "PDF Upload & Amazon S3 Storage",
      "Real-Time Order Updates with Socket.IO",
      "Order Creation & Status Management",
    ],
    projectLink: "https://printerly.in",
    gitLink: "https://github.com/PSD24-art/Printerly-ts-client",
    backendGitLink: "https://github.com/PSD24-art/Printerly-ts-server",
    inPrduction: true,

    projectDetails: {
      hero: {
        tagline: "Connecting customers with local printing shops through a digital ordering platform",
        techStack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.IO", "Amazon S3"],
      },

      problemStatement:
        "Traditional printing workflows involve manual coordination, making it difficult for shopkeepers to manage multiple requests during peak hours. Manually collecting print requirements can also lead to configuration errors, while customers lack a convenient way to submit and follow their orders.",

      solutionOverview:
        "Developed a full-stack platform where customers can discover printing shops, upload PDF documents, and place orders online. Shopkeepers receive incoming orders through real-time dashboard updates, reducing the need for manual coordination and page refreshes.",

      keyFeatures: [
        "Customer and shopkeeper registration",
        "JWT-based authentication with cookie storage",
        "Role-based access control",
        "Printing shop discovery and selection",
        "PDF document uploads with Amazon S3 integration",
        "Order creation and retrieval",
        "Real-time incoming order updates using Socket.IO",
        "Shopkeeper dashboard and order status management",
      ],

      databaseDesign: ["User", "Shop", "Order", "File"],

      challenges:
        "Implementing role-based access for different user types, integrating cloud document storage, and synchronizing incoming orders with shopkeeper dashboards through real-time communication.",

      performanceSecurity:
        "JWT authentication with HTTP-only cookie storage, role-based authorization middleware, modular API structure, and dedicated S3 service integration.",

      resultsImpact:
        "Provides a centralized workflow for customers to submit printing orders and helps shopkeepers receive and manage incoming requests without manually refreshing their dashboards.",
    },
  },

  // 2. FEEDBACK GURU
  {
    id: 4,
    imgUrl: feedback,
    projectTitle: "Feedback Guru | AI-Powered Academic Feedback System",
    projectDescription:
      "Developed a role-based academic feedback management platform that helps educational institutions collect, organize, and analyze faculty feedback. Includes hierarchical access, structured feedback forms, analytics, AI-generated summaries, and Excel reporting.",
    pModules: [
      "Hierarchical Role-Based Access",
      "Admin & Faculty Dashboards",
      "Dynamic Feedback Form Creation",
      "AI-Powered Feedback Summaries",
      "MongoDB Aggregation Pipelines",
      "Excel Report Generation",
    ],
    projectLink: "https://feedback-f.onrender.com",
    gitLink: "https://github.com/PSD24-art/Feedback-F",
    backendGitLink: "https://github.com/PSD24-art/Feedback-B",
    inPrduction: true,

    projectDetails: {
      hero: {
        tagline: "A structured feedback and analytics platform for academic institutions",
        techStack: ["React", "Node.js", "Express", "MongoDB", "OpenRouter AI"],
      },

      problemStatement:
        "Educational institutions need a structured way to collect faculty feedback, manage access across institutional roles, and analyze responses without relying on fragmented manual processes.",

      solutionOverview:
        "Built a hierarchical feedback management system where institutions can be registered and administered through role-specific dashboards. The platform supports structured feedback collection, centralized data management, AI-powered summaries, and report generation.",

      keyFeatures: [
        "Hierarchical role-based access control",
        "Institution and admin management",
        "Faculty dashboards",
        "Dynamic feedback form creation",
        "Structured and anonymous feedback collection",
        "AI-powered faculty performance summaries",
        "Excel report generation",
      ],

      databaseDesign: ["Users", "Institutes", "FeedbackForms", "FeedbackLinks", "Subjects", "Tokens"],

      challenges:
        "Designing hierarchical access control, maintaining data consistency across feedback workflows, and efficiently aggregating large sets of feedback responses.",

      performanceSecurity:
        "Passport.js authentication, role-based authorization, and MongoDB aggregation pipelines. Aggregation optimizations improved API response time by approximately 20% in the measured workflow.",

      resultsImpact:
        "Helps institutions organize feedback collection and transform responses into structured reports and AI-generated summaries that support faculty performance analysis.",
    },
  },

  // 3. ULTRACUT
  {
    id: 5,
    imgUrl: ultracut,
    projectTitle: "Ultracut | Industrial Laser Cutting E-Commerce",
    projectDescription:
      "Developed a full-stack e-commerce platform for an industrial laser-cutting business, featuring product catalogs, customer authentication, and an order workflow tailored to the client's business requirements.",
    pModules: [
      "Product Catalog & Categories",
      "OTP-Based Authentication",
      "Customer Order Management",
      "Admin-Controlled Operations",
      "Mock PhonePe Payment Integration",
    ],
    projectLink: "https://ultracut-client.onrender.com",
    gitLink: "Private Client Repository",
    inPrduction: true,

    projectDetails: {
      hero: {
        tagline: "An e-commerce platform for industrial laser-cutting products",
        techStack: ["React", "Node.js", "Express", "MongoDB", "PhonePe Mock Integration"],
      },

      problemStatement:
        "The client needed a centralized digital platform to present industrial products and manage customer interactions and order workflows.",

      solutionOverview:
        "Developed a full-stack MERN application tailored to the client's requirements, bringing product discovery, authentication, and order-related functionality into a single platform.",

      keyFeatures: [
        "Product catalog and category management",
        "OTP-based authentication flow",
        "Customer order workflow",
        "Admin-controlled product management",
        "Mock PhonePe payment integration",
      ],

      databaseDesign: ["Users", "Products", "Orders", "OTP", "Payments"],

      challenges:
        "Implementing authentication workflows, designing product and order data structures, and integrating a mock payment flow.",

      performanceSecurity:
        "JWT-based authentication and modular backend architecture with separation of application responsibilities.",

      resultsImpact:
        "Delivered a client-oriented e-commerce platform designed around industrial product discovery and order management.",
    },
  },

  // 4. CALCIVIL
  {
    id: 1,
    imgUrl: calCivil,
    projectTitle: "CalCivil | Civil Engineering Calculator",
    projectDescription:
      "Built a responsive web-based utility toolkit that helps civil engineers perform common on-site calculations, including distance measurement, concrete volume, brick quantity, and unit conversions.",
    pModules: [
      "Coordinate Distance Calculator",
      "Concrete Volume Calculator",
      "Brick Quantity Calculator",
      "Unit Conversion Utilities",
      "Responsive Interface",
    ],
    projectLink: "https://calcivil-backend.onrender.com",
    gitLink: "https://github.com/PSD24-art/calCivil-backend",

    projectDetails: {
      hero: {
        tagline: "Practical calculation utilities for everyday civil engineering work",
        techStack: ["HTML", "CSS", "JavaScript", "Node.js"],
      },

      problemStatement:
        "Civil engineers frequently perform repetitive calculations during on-site work and may rely on manual methods or multiple separate tools.",

      solutionOverview:
        "Created a web-based toolkit that brings commonly used civil engineering calculations into one accessible, mobile-responsive application.",

      keyFeatures: [
        "Coordinate distance calculation",
        "Concrete volume calculation",
        "Brick quantity estimation",
        "Unit conversion utilities",
        "Mobile-responsive interface",
      ],

      databaseDesign: [],

      challenges:
        "Implementing accurate calculation logic and presenting multiple engineering utilities through a simple, accessible interface.",

      performanceSecurity: "Lightweight application structure with client-side calculation logic.",

      resultsImpact: "Provides a centralized collection of commonly used civil engineering calculation tools.",
    },
  },

  // 5. FUNMOVIE
  {
    id: 3,
    imgUrl: funmovie,
    projectTitle: "FunMovie | Movie Review Platform",
    projectDescription:
      "Developed a full-stack movie review platform where users can register, explore movies, and share ratings and reviews. Focused on authentication, REST API integration, and consistent frontend-backend data flow.",
    pModules: [
      "User Authentication",
      "Movie Listings & Details",
      "Ratings & Reviews",
      "REST API Integration",
      "CRUD Operations",
    ],
    projectLink: "https://funmovies-fe.onrender.com/",
    gitLink: "https://github.com/PSD24-art/Funmovies-F",

    projectDetails: {
      hero: {
        tagline: "A community-driven platform for sharing movie ratings and reviews",
        techStack: ["React", "Node.js", "Express", "MongoDB"],
      },

      problemStatement:
        "Movie enthusiasts need a simple platform to explore movies and share their opinions through ratings and reviews.",

      solutionOverview:
        "Built a MERN application that supports user authentication, movie discovery, and review management through RESTful APIs.",

      keyFeatures: [
        "User authentication",
        "Movie listings and details",
        "Ratings and reviews",
        "Review creation and management",
        "RESTful API integration",
      ],

      databaseDesign: ["Users", "Movies", "Reviews", "Ratings"],

      challenges:
        "Maintaining consistent review data, handling authenticated user interactions, and implementing CRUD workflows across the frontend and backend.",

      performanceSecurity:
        "JWT-based authentication, API validation, and separation of frontend and backend responsibilities.",

      resultsImpact: "Provides users with a platform to discover movies and share structured ratings and reviews.",
    },
  },
];
