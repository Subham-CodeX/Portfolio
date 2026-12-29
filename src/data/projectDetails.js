export const projectDetails = {
  taskflow: {
    overview:
      "TaskFlow is a productivity and communication application designed to help users organize their daily activities, manage personal information and communicate through real-time messaging. The Android application uses persistent local storage to support offline workflows.",

    problem:
      "Many productivity applications depend heavily on internet connectivity. TaskFlow explores an offline-first approach that allows users to continue working even when network connectivity is unavailable.",

    solution:
      "A React-based interface combined with Capacitor, SQLite, a Node.js backend, Socket.IO and Android background services provides a foundation for offline productivity and reliable communication.",

    features: [
      {
        title: "Task Management",
        description:
          "Create, organize and manage daily tasks with categories, priorities and scheduling.",
      },
      {
        title: "Notes & Templates",
        description:
          "Create personal notes and reusable task templates.",
      },
      {
        title: "Offline Authentication",
        description:
          "Restore previously authenticated Android sessions when internet connectivity is unavailable.",
      },
      {
        title: "SQLite Storage",
        description:
          "Persist application data and chat history locally on Android devices.",
      },
      {
        title: "Real-Time Messaging",
        description:
          "Communicate through Socket.IO with message delivery and read status tracking.",
      },
      {
        title: "Background Synchronization",
        description:
          "Use Android WorkManager to process queued chat messages when connectivity becomes available.",
      },
      {
        title: "Push Notifications",
        description:
          "Receive incoming message notifications through Firebase Cloud Messaging.",
      },
      {
        title: "Swipe-to-Reply",
        description:
          "Reply to individual messages through an interactive swipe gesture.",
      },
    ],

    architecture: [
      {
        title: "React + Capacitor",
        description: "Android user interface",
      },
      {
        title: "SQLite",
        description: "Local storage and offline outbox",
      },
      {
        title: "WorkManager / Socket.IO",
        description: "Background sync and communication",
      },
      {
        title: "Node.js + Express",
        description: "Backend APIs and authentication",
      },
      {
        title: "MongoDB + FCM",
        description: "Server data and push notifications",
      },
    ],

    challenges: [
      "Maintaining authenticated sessions without internet connectivity.",
      "Preventing duplicate messages during synchronization.",
      "Recovering message history after network interruptions.",
      "Supporting background processing on Android.",
      "Maintaining consistent local and remote application state.",
    ],

    learnings: [
      "Offline-first application architecture",
      "Android native integration",
      "SQLite database management",
      "Real-time communication",
      "Background job scheduling",
      "Push notification integration",
    ],

    screenshots: [
       {
        src: "/images/projects/taskflow/dashboard.webp",
        alt: "TaskFlow Dashboard",
      },
      {
        src: "/images/projects/taskflow/profileT.webp",
        alt: "Profile",
      },
      {
        src: "/images/projects/taskflow/tasks.webp",
        alt: "Task Management",
      },
      {
        src: "/images/projects/taskflow/notes.webp",
        alt: "Personal Notes",
      },
      {
        src: "/images/projects/taskflow/templates.webp",
        alt: "Task Templates",
      },
      {
        src: "/images/projects/taskflow/chat.webp",
        alt: "Chat",
      },
      {
        src: "/images/projects/taskflow/realtimeMes.webp",
        alt: "Real-Time Messaging",
      },
      
    ],
  },

  rebuzzar: {
    overview:
      "RebuZZar is a campus marketplace designed for Brainware University students. It provides a centralized environment where students can list products, discover available items and manage bookings.",

    problem:
      "Students often rely on informal messaging groups to buy and sell products. These methods can make product discovery, availability tracking and moderation difficult.",

    solution:
      "A university-restricted marketplace with verified authentication, product approval, booking workflows and administrative moderation.",

    features: [
      {
        title: "University Authentication",
        description:
          "Restrict platform access to authorized university email addresses.",
      },
      {
        title: "Email OTP & Google OAuth",
        description:
          "Support verified email authentication and university Google accounts.",
      },
      {
        title: "Product Listings",
        description:
          "Allow students to submit products for administrative approval.",
      },
      {
        title: "Booking Management",
        description:
          "Manage product bookings, stock availability and cancellations.",
      },
      {
        title: "Advertisement System",
        description:
          "Support advertisement submissions, payment proofs and expiration workflows.",
      },
      {
        title: "Admin Dashboard",
        description:
          "Manage product approvals, advertisements and platform administration.",
      },
    ],

    architecture: [
      {
        title: "React Frontend",
        description: "Marketplace and admin interfaces",
      },
      {
        title: "Express REST API",
        description: "Application business logic",
      },
      {
        title: "Authentication Services",
        description: "JWT, Google OAuth and Brevo",
      },
      {
        title: "MongoDB Atlas",
        description: "Users, products, bookings and ads",
      },
    ],

    challenges: [
      "Restricting access to university students.",
      "Maintaining consistent stock during bookings.",
      "Implementing administrative approval workflows.",
      "Managing advertisement expiration.",
    ],

    learnings: [
      "Full-stack MERN development",
      "Authentication and authorization",
      "Database modeling",
      "REST API design",
      "Production deployment",
    ],

    screenshots: [],
  },

  xerxes: {
    overview:
      "XERXES is a blockchain-powered freelancer escrow and milestone payment platform being developed using Stellar and Soroban. The project explores transparent payment agreements between freelancers and clients.",

    problem:
      "Freelancers and clients can face payment disputes, delayed settlements and uncertainty regarding project milestone completion.",

    solution:
      "The proposed architecture uses blockchain-based escrow agreements and milestone-controlled payments to improve transparency and reduce reliance on informal payment arrangements.",

    features: [
      {
        title: "Freelancer & Client Accounts",
        description:
          "Designed to support separate participant roles and project agreements.",
      },
      {
        title: "Milestone Management",
        description:
          "Planned workflows for defining deliverables and payment milestones.",
      },
      {
        title: "Smart Contract Escrow",
        description:
          "Exploring Soroban contracts for holding and releasing escrow funds.",
      },
      {
        title: "Stellar Testnet",
        description:
          "Develop and test blockchain transactions without using real funds.",
      },
      {
        title: "Transaction Transparency",
        description:
          "Designed to provide verifiable blockchain transaction records.",
      },
      {
        title: "TypeScript Backend",
        description:
          "Developing structured backend APIs with type-safe application logic.",
      },
    ],

    architecture: [
      {
        title: "React + TypeScript",
        description: "Freelancer and client interfaces",
      },
      {
        title: "Node.js Backend",
        description: "Authentication and project APIs",
      },
      {
        title: "Stellar SDK / RPC",
        description: "Blockchain communication",
      },
      {
        title: "Soroban Smart Contracts",
        description: "Proposed escrow logic",
      },
      {
        title: "Stellar Testnet",
        description: "Blockchain testing environment",
      },
    ],

    challenges: [
      "Learning smart contract development using Rust.",
      "Designing secure escrow release conditions.",
      "Integrating blockchain transactions with application workflows.",
      "Handling transaction failures and contract state.",
    ],

    learnings: [
      "Blockchain fundamentals",
      "Stellar ecosystem",
      "Soroban smart contracts",
      "Rust development",
      "TypeScript backend architecture",
    ],

    screenshots: [],
  },

  karmatrack: {
    overview:
      "KarmaTrack is an AI-powered conversational mentor inspired by the Bhagavad Gita. It explores personalized guidance through emotion detection, relevant philosophical teachings and conversational memory.",

    problem:
      "Generic conversational systems may provide responses without considering emotional context or continuity between conversations.",

    solution:
      "An AI-assisted mentoring experience that combines emotional analysis, language model integration and relevant philosophical context.",

    features: [
      {
        title: "Emotion Detection",
        description:
          "Analyze emotional context from user messages.",
      },
      {
        title: "Conversational AI",
        description:
          "Generate contextual responses through integrated language models.",
      },
      {
        title: "Conversation Memory",
        description:
          "Store previous conversations to support continuity.",
      },
      {
        title: "Growth Profile",
        description:
          "Explore personalized insights based on conversation history.",
      },
      {
        title: "Wisdom Retrieval",
        description:
          "Connect conversational guidance with relevant philosophical teachings.",
      },
    ],

    architecture: [
      {
        title: "React Chat Interface",
        description: "Interactive conversation experience",
      },
      {
        title: "FastAPI Backend",
        description: "Conversation and analysis endpoints",
      },
      {
        title: "Emotion Analysis",
        description: "Emotional context processing",
      },
      {
        title: "LLM Provider",
        description: "AI response generation",
      },
      {
        title: "MongoDB",
        description: "Conversation and emotion memory",
      },
    ],

    challenges: [
      "Maintaining relevant conversational context.",
      "Handling AI provider rate limits.",
      "Improving response consistency.",
      "Connecting emotional analysis with relevant guidance.",
    ],

    learnings: [
      "LLM API integration",
      "Python and FastAPI",
      "Conversational AI",
      "Prompt engineering",
      "AI memory architecture",
    ],

    screenshots: [],
  },

  phishingtrack: {
    overview:
      "PhishingTrack explores AI-assisted email security analysis by combining email parsing, authentication checks, suspicious link analysis and natural language processing.",

    problem:
      "Suspicious emails can contain misleading content, impersonation attempts, malicious links and authentication inconsistencies that are difficult to identify manually.",

    solution:
      "A proposed multi-stage email analysis pipeline that combines security indicators and content analysis to produce understandable risk assessments.",

    features: [
      {
        title: "EML File Analysis",
        description:
          "Parse email files and extract relevant message information.",
      },
      {
        title: "Authentication Analysis",
        description:
          "Analyze SPF, DKIM and DMARC authentication indicators.",
      },
      {
        title: "DNS Intelligence",
        description:
          "Explore domain and mail server records.",
      },
      {
        title: "Suspicious URL Analysis",
        description:
          "Identify potentially suspicious links contained in email messages.",
      },
      {
        title: "NLP Content Analysis",
        description:
          "Explore language-based indicators of phishing and spam.",
      },
      {
        title: "Risk Assessment",
        description:
          "Design an aggregated email risk scoring workflow.",
      },
    ],

    architecture: [
      {
        title: "React Dashboard",
        description: "Email upload and analysis interface",
      },
      {
        title: "FastAPI Backend",
        description: "Analysis request processing",
      },
      {
        title: "Email Parsing",
        description: "Headers and content extraction",
      },
      {
        title: "Security & NLP Analysis",
        description: "Authentication, URLs and content",
      },
      {
        title: "Risk Assessment",
        description: "Aggregated analysis results",
      },
    ],

    challenges: [
      "Processing different email formats.",
      "Interpreting authentication results accurately.",
      "Combining multiple security indicators.",
      "Reducing false-positive threat classifications.",
    ],

    learnings: [
      "Email security fundamentals",
      "DNS and mail authentication",
      "Natural language processing",
      "Security-focused API development",
      "Digital forensic analysis",
    ],

    screenshots: [],
  },

  oporajita: {
    overview:
      "Oporajita is a Bengali music web experience designed around a shared listening environment, curated music and real-time listener presence.",

    problem:
      "Traditional music pages often lack a shared listening atmosphere and community presence.",

    solution:
      "A responsive music interface combined with real-time listener updates and administrative music management.",

    features: [
      {
        title: "Music Playback",
        description:
          "Provide YouTube-powered music playback.",
      },
      {
        title: "Real-Time Listener Presence",
        description:
          "Display connected listener information using Socket.IO.",
      },
      {
        title: "Administrative Controls",
        description:
          "Allow administrators to manage available songs.",
      },
      {
        title: "Responsive Interface",
        description:
          "Create a music-focused interface for different screen sizes.",
      },
    ],

    architecture: [
      {
        title: "React Frontend",
        description: "Music player and listener interface",
      },
      {
        title: "Node.js Backend",
        description: "Music management",
      },
      {
        title: "Socket.IO",
        description: "Real-time listener presence",
      },
      {
        title: "YouTube",
        description: "Music playback integration",
      },
    ],

    challenges: [
      "Managing real-time listener presence.",
      "Integrating external music playback.",
      "Maintaining responsive player interfaces.",
    ],

    learnings: [
      "Real-time web development",
      "External media integration",
      "Responsive UI development",
      "Event-driven communication",
    ],

    screenshots: [],
  },
};
