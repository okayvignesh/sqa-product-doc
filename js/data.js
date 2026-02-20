/* SimplifyQA Project Setup - Reference Data */

const MODULE_TREE = [
  {
    code: "M1", name: "Authentication & Security",
    subModules: [
      { code: "M1.1", name: "Login & Authentication" },
      { code: "M1.2", name: "SSO - SAML 2.0" },
      { code: "M1.3", name: "SSO - OAuth 2.0 & OIDC" },
      { code: "M1.4", name: "SSO - LDAP/Active Directory" },
      { code: "M1.5", name: "Password Management" },
      { code: "M1.6", name: "Session Management" },
      { code: "M1.7", name: "Security Infrastructure" }
    ]
  },
  {
    code: "M2", name: "User & Team Management",
    subModules: [
      { code: "M2.1", name: "User Management" },
      { code: "M2.2", name: "Role & Permission Management" },
      { code: "M2.3", name: "Team Management" },
      { code: "M2.4", name: "Business Unit Management" }
    ]
  },
  {
    code: "M3", name: "Project & Organization Management",
    subModules: [
      { code: "M3.1", name: "Project Management" },
      { code: "M3.2", name: "Module Management" },
      { code: "M3.3", name: "Custom Fields & Layout" },
      { code: "M3.4", name: "Client/Organization Management" },
      { code: "M3.5", name: "License & Subscription Management" }
    ]
  },
  {
    code: "M4", name: "Requirement Management",
    subModules: [
      { code: "M4.1", name: "Epic Management" },
      { code: "M4.2", name: "Feature Management" },
      { code: "M4.3", name: "User Story Management" },
      { code: "M4.4", name: "BRD Management" },
      { code: "M4.5", name: "Story Studio - AI" }
    ]
  },
  {
    code: "M5", name: "Test Case Management",
    subModules: [
      { code: "M5.1", name: "Test Case Builder" },
      { code: "M5.2", name: "Reusable Functions" },
      { code: "M5.3", name: "Object Repository" },
      { code: "M5.4", name: "Parameters - Global" },
      { code: "M5.5", name: "Parameters - Runtime" },
      { code: "M5.6", name: "Test Data Management" },
      { code: "M5.7", name: "Custom Formulas" },
      { code: "M5.8", name: "File Repository" }
    ]
  },
  {
    code: "M6", name: "Test Suite & Test Plan",
    subModules: [
      { code: "M6.1", name: "Test Suite Management" },
      { code: "M6.2", name: "Test Scenario/Plan Management" },
      { code: "M6.3", name: "Execution Plan Management" }
    ]
  },
  {
    code: "M7", name: "Test Execution Engine",
    subModules: [
      { code: "M7.1", name: "Manual Execution" },
      { code: "M7.2", name: "Web Automation" },
      { code: "M7.3", name: "Android Automation" },
      { code: "M7.4", name: "iOS Automation" },
      { code: "M7.5", name: "Desktop Automation" },
      { code: "M7.6", name: "API Testing" },
      { code: "M7.7", name: "Database Testing" },
      { code: "M7.8", name: "SAP Testing" },
      { code: "M7.9", name: "Mainframe Testing" },
      { code: "M7.10", name: "Execution Configuration" },
      { code: "M7.11", name: "Cloud Execution" },
      { code: "M7.12", name: "Self-Healing Framework" }
    ]
  },
  {
    code: "M8", name: "Test Recording",
    subModules: [
      { code: "M8.1", name: "Web Recording Extension" },
      { code: "M8.2", name: "Mobile Recording" },
      { code: "M8.3", name: "Desktop Recording" },
      { code: "M8.4", name: "Mainframe Recording" }
    ]
  },
  {
    code: "M9", name: "Scheduling & Pipelines",
    subModules: [
      { code: "M9.1", name: "Scheduled Execution" },
      { code: "M9.2", name: "Pipeline Orchestration" },
      { code: "M9.3", name: "Workflow Builder" }
    ]
  },
  {
    code: "M10", name: "Reporting & Analytics",
    subModules: [
      { code: "M10.1", name: "Execution Reports" },
      { code: "M10.2", name: "Dashboard & Widgets" },
      { code: "M10.3", name: "PDF/HTML Report Generation" },
      { code: "M10.4", name: "Flakiness Analytics" },
      { code: "M10.5", name: "Current Execution Monitor" }
    ]
  },
  {
    code: "M11", name: "Defect & Task Management",
    subModules: [
      { code: "M11.1", name: "Defect Management" },
      { code: "M11.2", name: "Task Management" },
      { code: "M11.3", name: "My Board" }
    ]
  },
  {
    code: "M12", name: "Release & Sprint Management",
    subModules: [
      { code: "M12.1", name: "Release Management" },
      { code: "M12.2", name: "Sprint Management" },
      { code: "M12.3", name: "Release Plan - Gantt View" },
      { code: "M12.4", name: "Sprint Board - Kanban" }
    ]
  },
  {
    code: "M13", name: "Traceability & Impact",
    subModules: [
      { code: "M13.1", name: "Requirements Traceability Matrix" },
      { code: "M13.2", name: "Impact Analysis" }
    ]
  },
  {
    code: "M14", name: "Integrations",
    subModules: [
      { code: "M14.1", name: "Jira Integration" },
      { code: "M14.2", name: "Azure DevOps Integration" },
      { code: "M14.3", name: "Figma Integration" },
      { code: "M14.4", name: "Cloud Devices (BrowserStack, SauceLabs, LambdaTest)" },
      { code: "M14.5", name: "Service Virtualization" },
      { code: "M14.6", name: "MS Teams & Slack Integration" },
      { code: "M14.7", name: "CI/CD Integration" }
    ]
  },
  {
    code: "M15", name: "Device & Machine Management",
    subModules: [
      { code: "M15.1", name: "Machine Registration" },
      { code: "M15.2", name: "Android Device Management" },
      { code: "M15.3", name: "iOS Device Management" },
      { code: "M15.4", name: "Cloud Machine Management" },
      { code: "M15.5", name: "Mobile Inspector" }
    ]
  },
  {
    code: "M16", name: "AI & Intelligence",
    subModules: [
      { code: "M16.1", name: "AI Configuration" },
      { code: "M16.2", name: "AI Feature Extraction" },
      { code: "M16.3", name: "AI Story Generation" },
      { code: "M16.4", name: "AI Test Generation" },
      { code: "M16.5", name: "RAG Engine" },
      { code: "M16.6", name: "Document Processing" },
      { code: "M16.7", name: "AI Chat Interface" },
      { code: "M16.8", name: "Quality Services" },
      { code: "M16.9", name: "Agent Pool Manager" }
    ]
  },
  {
    code: "M17", name: "Collaboration & Communication",
    subModules: [
      { code: "M17.1", name: "Comments & Discussion Threads" },
      { code: "M17.2", name: "Notifications" },
      { code: "M17.3", name: "Attachments & File Management" },
      { code: "M17.4", name: "Review & Approval Workflows" }
    ]
  },
  {
    code: "M18", name: "Marketplace & Extensions",
    subModules: [
      { code: "M18.1", name: "Marketplace" },
      { code: "M18.2", name: "Custom JAR Management" },
      { code: "M18.3", name: "Agent Downloads" }
    ]
  },
  {
    code: "M19", name: "Import & Export",
    subModules: [
      { code: "M19.1", name: "Excel Import/Export" },
      { code: "M19.2", name: "Import Templates" },
      { code: "M19.3", name: "RTM & Test Export" }
    ]
  },
  {
    code: "M20", name: "Agent & Plugin System",
    subModules: [
      { code: "M20.1", name: "Agent Core" },
      { code: "M20.2", name: "Plugin Base" },
      { code: "M20.3", name: "Plugin Manager" },
      { code: "M20.4", name: "Web Execution Plugin" },
      { code: "M20.5", name: "Android Execution Plugin" },
      { code: "M20.6", name: "iOS Execution Plugin" },
      { code: "M20.7", name: "Desktop Execution Plugin" },
      { code: "M20.8", name: "API Execution Plugin" },
      { code: "M20.9", name: "Database Execution Plugin" },
      { code: "M20.10", name: "SAP Execution Plugin" },
      { code: "M20.11", name: "Mainframe Execution Plugin" },
      { code: "M20.12", name: "Connector Plugin" },
      { code: "M20.13", name: "Mobile App" }
    ]
  }
];

const TECH_STACK = [
  {
    title: "Frontend (sqa-ui)",
    items: [
      { tech: "Angular", version: "20.1.0", purpose: "UI Framework" },
      { tech: "Bootstrap", version: "5.3.7", purpose: "CSS Component Library" },
      { tech: "@angular/cdk", version: "20.1.0", purpose: "Angular Component Dev Kit" },
      { tech: "Chart.js", version: "4.4.1", purpose: "Data Visualization" },
      { tech: "D3.js", version: "7.9.0", purpose: "Advanced Data Visualization" },
      { tech: "Foblex Flow", version: "17.9.7", purpose: "Workflow Builder (visual pipeline editor)" },
      { tech: "Monaco Editor", version: "0.44.0", purpose: "Code Editor (custom formulas, scripts)" },
      { tech: "SunEditor", version: "2.47.6", purpose: "Rich Text Editor" },
      { tech: "Socket.IO Client", version: "4.8.1", purpose: "Real-time Communication" },
      { tech: "RxJS", version: "7.8.2", purpose: "Reactive Programming" },
      { tech: "TypeScript", version: "5.8.3", purpose: "Language" },
      { tech: "XLSX", version: "0.18.5", purpose: "Excel Import/Export" },
      { tech: "ng2-pdf-viewer", version: "10.4.0", purpose: "PDF Preview" },
      { tech: "marked", version: "14.1.3", purpose: "Markdown Rendering" }
    ]
  },
  {
    title: "Backend (server microservices)",
    items: [
      { tech: "Node.js", version: "18.x+", purpose: "Runtime" },
      { tech: "Express.js", version: "4.18-4.19", purpose: "HTTP Framework" },
      { tech: "MongoDB", version: "6.3-6.7 driver", purpose: "Database" },
      { tech: "ioRedis", version: "5.4.1", purpose: "Session/Cache (Redis client)" },
      { tech: "amqplib", version: "0.10.x", purpose: "RabbitMQ Message Queue" },
      { tech: "Socket.IO", version: "4.7-4.8", purpose: "Real-time Communication" },
      { tech: "Puppeteer", version: "22.15.0", purpose: "PDF Generation (Reports service)" },
      { tech: "BullMQ", version: "5.1.0", purpose: "Job Queue (Reports service)" },
      { tech: "ExcelJS", version: "4.4.0", purpose: "Excel Import/Export" },
      { tech: "Nodemailer", version: "6.9.x", purpose: "Email (PM & Exec services)" },
      { tech: "passport-saml", version: "3.2.4", purpose: "SAML 2.0 SSO" },
      { tech: "openid-client", version: "6.8.0", purpose: "OAuth 2.0 / OIDC SSO" },
      { tech: "activedirectory2", version: "2.2.0", purpose: "LDAP/AD Authentication" },
      { tech: "bcrypt", version: "5.1.1", purpose: "Password Hashing" },
      { tech: "Joi", version: "17.x", purpose: "Request Validation" },
      { tech: "Sentry", version: "7.x-8.x", purpose: "Error Monitoring" },
      { tech: "Winston", version: "3.17.0", purpose: "Logging" },
      { tech: "sharp", version: "0.33.2", purpose: "Image Processing (Reports)" },
      { tech: "ssh2", version: "1.16.0", purpose: "SSH Connections (Exec service)" },
      { tech: "@kubernetes/client-node", version: "0.20.0", purpose: "Cloud Container Mgmt (Exec)" },
      { tech: "@azure/arm-containerinstance", version: "9.1.0", purpose: "Azure Container Mgmt (Exec)" }
    ]
  },
  {
    title: "Agent System (simplifyqa-agent-repos)",
    items: [
      { tech: "Java", version: "17", purpose: "Language" },
      { tech: "Spring Boot", version: "3.2.1 / 3.2.2", purpose: "Agent Framework" },
      { tech: "Selenium", version: "4.x (via Healenium)", purpose: "Web Automation" },
      { tech: "Appium", version: "9.2.3", purpose: "Mobile Automation (iOS plugin)" },
      { tech: "Healenium", version: "3.5.4", purpose: "Self-Healing (web-execution-plugin)" },
      { tech: "Socket.IO Java", version: "4.1.2", purpose: "WebSocket Communication" },
      { tech: "JGit", version: "7.1.0", purpose: "Git Integration (plugin-base)" },
      { tech: "JCodec", version: "0.2.5", purpose: "Video Recording" },
      { tech: "Apache POI", version: "5.2.3", purpose: "Excel Processing" },
      { tech: "Lombok", version: "1.18.30-1.18.32", purpose: "Code Generation" },
      { tech: "Guava", version: "33.0.0-jre", purpose: "Utilities" },
      { tech: "Springdoc OpenAPI", version: "2.0.2", purpose: "API Documentation" }
    ]
  },
  {
    title: "AI/MCP Server (sqa-mcp-server)",
    items: [
      { tech: "Python", version: "3.11+", purpose: "Language" },
      { tech: "FastAPI", version: "0.x", purpose: "HTTP Framework" },
      { tech: "LangChain", version: "0.x", purpose: "LLM Orchestration" },
      { tech: "MongoDB Atlas", version: "Vector Search", purpose: "RAG Engine" },
      { tech: "Azure OpenAI", version: "GPT-4o/4o-mini", purpose: "Primary LLM" },
      { tech: "Anthropic", version: "Claude Opus/Sonnet", purpose: "Complex Tasks" },
      { tech: "Google", version: "Gemini Flash", purpose: "Bulk Processing" }
    ]
  }
];

const PORTS = [
  { service: "Project Management", port: 4001, path: "/pm", desc: "Auth, Users, Projects, Roles, BRDs, AI Config" },
  { service: "Test Management", port: 4002, path: "/tm", desc: "Test Cases, Functions, Objects, Parameters, Data" },
  { service: "Executions", port: 4003, path: "/exec", desc: "Execution Lifecycle, Real-time Monitoring" },
  { service: "Azure Integration", port: 4004, path: "/integration", desc: "Azure DevOps Sync" },
  { service: "Reports", port: 4005, path: "/reports", desc: "PDF Generation, Dashboards, Widgets" },
  { service: "Scheduler", port: 4006, path: "/sh", desc: "CRON Scheduling, Recurring Runs" },
  { service: "Pipelines", port: 4007, path: "/pl", desc: "Pipeline Orchestration" },
  { service: "Jira Integration", port: 4008, path: "/jira", desc: "Jira Bidirectional Sync" },
  { service: "Service Virtualization", port: 4009, path: "/sv", desc: "Mock API Endpoints" },
  { service: "MCP/AI Server", port: 8000, path: "/mcp", desc: "AI Features, RAG, Story Studio" }
];

const DATABASES = [
  { db: "{ENV}_PM", prefix: "UAT_PM, DEV_PM", desc: "Project Management data" },
  { db: "{ENV}_TM", prefix: "UAT_TM, DEV_TM", desc: "Test Management data" },
  { db: "{ENV}_EXECUTIONS", prefix: "UAT_EXECUTIONS", desc: "Execution results and logs" },
  { db: "{ENV}_SCHEDULER", prefix: "UAT_SCHEDULER", desc: "Schedule configurations" },
  { db: "{ENV}_PIPELINE", prefix: "UAT_PIPELINE", desc: "Pipeline definitions" },
  { db: "{ENV}_INTEGRATION", prefix: "UAT_INTEGRATION", desc: "Jira/Azure integration data" }
];

const QUEUES = [
  { name: "mailnotify", producer: "All services", consumer: "RabbitMQ Mgmt", purpose: "Email notifications" },
  { name: "execution", producer: "Executions", consumer: "Agent", purpose: "Execution triggers" },
  { name: "reviewApprove", producer: "TM/PM", consumer: "Notifications", purpose: "Review workflow" },
  { name: "copyTestCase", producer: "TM", consumer: "TM", purpose: "Async TC copy" },
  { name: "copyFunction", producer: "TM", consumer: "TM", purpose: "Async function copy" },
  { name: "importExcel", producer: "TM/PM", consumer: "TM/PM", purpose: "Bulk import" },
  { name: "pdfGeneration", producer: "Reports", consumer: "Reports", purpose: "PDF rendering" },
  { name: "syncJira", producer: "Jira Int", consumer: "Jira Int", purpose: "Jira sync" },
  { name: "syncAzure", producer: "Azure Int", consumer: "Azure Int", purpose: "Azure sync" },
  { name: "aiGeneration", producer: "MCP", consumer: "MCP", purpose: "AI content generation" },
  { name: "schedulerTrigger", producer: "Scheduler", consumer: "Executions", purpose: "Scheduled run triggers" }
];

const DEPENDENCIES = [
  { module: "M4 (Requirements)", dependsOn: "M3 (Project Mgmt)", type: "Modules, custom fields" },
  { module: "M5 (Test Cases)", dependsOn: "M3 (Project Mgmt), M4 (Requirements)", type: "Modules, linkages" },
  { module: "M6 (Suites/Plans)", dependsOn: "M5 (Test Cases)", type: "TC references" },
  { module: "M7 (Execution)", dependsOn: "M5 (Test Cases), M6 (Suites/Plans), M15 (Devices), M20 (Agent)", type: "TC data, execution config, machine/device pool, plugin system" },
  { module: "M8 (Recording)", dependsOn: "M5 (Test Cases), M20 (Agent)", type: "TC creation, recording plugins" },
  { module: "M9 (Scheduling)", dependsOn: "M6 (Suites/Plans), M7 (Execution)", type: "Execution plans, execution engine" },
  { module: "M10 (Reports)", dependsOn: "M7 (Execution)", type: "Execution results" },
  { module: "M11 (Defects)", dependsOn: "M5 (Test Cases), M7 (Execution), M14 (Integrations)", type: "TC linkage, execution results, Jira/Azure sync" },
  { module: "M12 (Releases)", dependsOn: "M4 (Requirements), M6 (Suites/Plans)", type: "Feature/US assignment, EP linkage" },
  { module: "M13 (Traceability)", dependsOn: "M4 (Requirements), M5 (Test Cases), M11 (Defects)", type: "Full chain linkage" },
  { module: "M14 (Integrations)", dependsOn: "M1 (Auth), M3 (Project Mgmt)", type: "OAuth tokens, project mapping" },
  { module: "M16 (AI)", dependsOn: "M4 (Requirements), M5 (Test Cases)", type: "Generates requirements and test cases" },
  { module: "M19 (Import/Export)", dependsOn: "M3-M5 (All entities)", type: "Entity CRUD operations" }
];
