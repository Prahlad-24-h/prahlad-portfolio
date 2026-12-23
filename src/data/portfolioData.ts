export interface ToolCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'emerald' | 'indigo' | 'amber' | 'rose' | 'violet';
  description: string;
  tools: {
    name: string;
    detail: string;
    level: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: 'Cloud & DevOps' | 'AI & Systems' | 'Full-Stack';
  featured?: boolean;
  repoUrl: string;
  liveUrl?: string;
  problem: string;
  solution: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  architectureFlow: {
    step: string;
    component: string;
    detail: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge: string;
  accent: 'cyan' | 'amber' | 'indigo' | 'emerald';
  description: string;
  skillsValidated: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  score: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'H Prahlad Reddy',
  shortName: 'Prahlad Reddy',
  handle: 'Prahlad-24-h',
  role: 'Cloud, DevOps & Software Engineer',
  headlineRoles: [
    'Cloud & DevOps Engineer',
    'Kubernetes & CI/CD Architect',
    'AI-Driven Systems Builder',
    'Infrastructure Automator',
  ],
  objective:
    'Aspiring software developer and DevOps engineer skilled in cloud platforms, containerization, CI/CD, and automation — eager to build scalable systems and grow with a forward-thinking organization.',
  location: 'Bengaluru & Raichur, Karnataka, India',
  email: 'prahladh56@gmail.com',
  phone: '+91-9019202280',
  github: 'https://github.com/Prahlad-24-h',
  linkedin: 'https://www.linkedin.com/in/h-prahlad-reddy-3362b0301',
  languages: ['English', 'Kannada', 'Telugu', 'Hindi'],
  portrait: '/prahlad-portrait.jpg',
  stats: [
    { label: 'B.Tech CGPA', value: '8.5 / 10', sub: 'Cloud Computing' },
    { label: 'Cloud & DevOps Certs', value: '4+', sub: 'Azure, OCI, AWS, EY' },
    { label: 'Public GitHub Repos', value: '11+', sub: 'Prahlad-24-h' },
    { label: 'CI/CD Speedup', value: '~40%', sub: 'Automated Pipelines' },
  ],
};

export const MARQUEE_TOOLS = [
  'AWS (EC2 · S3 · IAM · VPC)',
  'Microsoft Azure',
  'Oracle Cloud (OCI)',
  'Google Cloud (GCP)',
  'Docker & Compose',
  'Kubernetes',
  'Terraform (HCL)',
  'GitHub Actions',
  'Jenkins Pipelines',
  'Argo CD (GitOps)',
  'Prometheus',
  'Grafana',
  'Python & FastAPI',
  'Scikit-learn & NetworkX',
  'Node.js & Express',
  'React & TypeScript',
  'MySQL & MongoDB',
  'Linux & Bash',
];

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'cloud',
    title: 'Cloud Platforms & Infrastructure as Code',
    subtitle: 'Multi-cloud architecture, IAM security, & declarative provisioning',
    accent: 'cyan',
    description:
      'Designing secure virtual networks, scalable object storage, compute clusters, and reproducible infrastructure with Terraform HCL.',
    tools: [
      { name: 'AWS', detail: 'EC2, S3, IAM, VPC architecture & cloud storage integration', level: 'Core' },
      { name: 'Microsoft Azure', detail: 'Virtual Machines, Virtual Network, Blob Storage (AZ-900 Certified)', level: 'Certified' },
      { name: 'Oracle Cloud (OCI)', detail: 'OCI 2025 Certified DevOps Professional workflows', level: 'Certified' },
      { name: 'Google Cloud (GCP)', detail: 'Cloud compute, storage & containerized workloads', level: 'Proficient' },
      { name: 'Terraform', detail: 'HCL modules & repeatable Infrastructure as Code', level: 'Core' },
    ],
  },
  {
    id: 'containers',
    title: 'Containerization & Orchestration',
    subtitle: 'Portable microservices, multi-container stacks, & Kubernetes clusters',
    accent: 'indigo',
    description:
      'Packaging applications into lean Docker images with Compose secrets/volumes and orchestrating self-healing Kubernetes Deployments & Services.',
    tools: [
      { name: 'Docker', detail: 'Multi-stage Dockerfiles, Compose, named volumes & secrets', level: 'Core' },
      { name: 'Kubernetes', detail: 'Deployments, Services, Minikube clusters & scaling', level: 'Core' },
      { name: 'Microservices', detail: 'Independent Destination, Booking & Frontend decoupling', level: 'Applied' },
      { name: 'Argo CD', detail: 'Declarative GitOps continuous delivery for Kubernetes', level: 'Applied' },
    ],
  },
  {
    id: 'cicd',
    title: 'CI/CD Automation & Observability',
    subtitle: 'Zero-touch pipelines, automated testing, & real-time telemetry',
    accent: 'emerald',
    description:
      'Eliminating manual releases with Jenkins declarative pipelines and GitHub Actions while tracking Kubernetes pod health via Prometheus & Grafana.',
    tools: [
      { name: 'GitHub Actions', detail: 'Automated CI/CD workflows cutting deploy time by ~40%', level: 'Core' },
      { name: 'Jenkins', detail: 'Declarative Jenkinsfile build, test & Docker automation', level: 'Core' },
      { name: 'Prometheus', detail: 'Time-series scraping for system & Kubernetes pod health', level: 'Core' },
      { name: 'Grafana', detail: 'Live operational dashboards & performance alerting', level: 'Core' },
      { name: 'Git & GitHub', detail: 'Branching workflows, PR automation & version control', level: 'Core' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming, AI & Backend Engineering',
    subtitle: 'High-performance APIs, ML risk scoring, graph intelligence & web UI',
    accent: 'amber',
    description:
      'Building FastAPI microservices, Scikit-learn + NetworkX fraud graph engines, Bash automation scripts, and modern React frontends.',
    tools: [
      { name: 'Python', detail: 'FastAPI, Uvicorn, Scikit-learn, NetworkX, Pandas, Streamlit', level: 'Core' },
      { name: 'Bash Scripting', detail: 'Linux automation, environment provisioning & cron tasks', level: 'Core' },
      { name: 'JavaScript / React', detail: 'Node.js, Express APIs & responsive React web apps', level: 'Proficient' },
      { name: 'C Programming', detail: 'Systems fundamentals, memory & algorithmic logic', level: 'Proficient' },
    ],
  },
  {
    id: 'data',
    title: 'Databases, Networking & Operating Systems',
    subtitle: 'Relational/NoSQL storage, TCP/IP routing, & Linux administration',
    accent: 'violet',
    description:
      'Strong foundation in TCP/IP networking, DNS, subnetting, and load balancing paired with MySQL, MongoDB, and Linux server operations.',
    tools: [
      { name: 'Networking', detail: 'TCP/IP, DNS, HTTP/HTTPS, Subnetting, Routing, Ports, Load Balancing', level: 'Core' },
      { name: 'MongoDB & MySQL', detail: 'Containerized NoSQL with secrets & relational schemas', level: 'Core' },
      { name: 'Linux & Windows', detail: 'CLI administration, WSL, systemd & process diagnostics', level: 'Core' },
      { name: 'Microsoft Excel', detail: 'Structured analytics, dataset preparation & reporting', level: 'Proficient' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'taranga-frontend',
    title: 'Taranga Dance School — Live React Web App',
    tagline: 'Production React web application deployed live on Netlify',
    category: 'Full-Stack',
    featured: true,
    repoUrl: 'https://github.com/Prahlad-24-h/React-frontend',
    liveUrl: 'https://tarangadance.netlify.app/',
    problem:
      'Local cultural & dance academies need a fast, responsive digital presence to showcase programs and connect with students.',
    solution:
      'Built and deployed a responsive React frontend application hosted live on Netlify with optimized production builds.',
    highlights: [
      'Developed modular React component architecture with clean responsive layout',
      'Built and shipped production bundle directly to Netlify CDN',
      'Verified live deployment accessible at tarangadance.netlify.app',
    ],
    metrics: [
      { label: 'Hosting', value: 'Netlify' },
      { label: 'Framework', value: 'React' },
      { label: 'Status', value: 'Live Prod' },
    ],
    stack: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Netlify'],
    architectureFlow: [
      { step: '01', component: 'React Components', detail: 'Modular UI sections & responsive styling' },
      { step: '02', component: 'Production Build', detail: 'Bundled static assets for fast loading' },
      { step: '03', component: 'Netlify Edge CDN', detail: 'Live production hosting with HTTPS' },
    ],
  },
  {
    id: 'cloud-storage-ai',
    title: 'Cloud Storage with AI Optimization',
    tagline: 'AI-driven storage tiering on AWS S3 & Kubernetes with Prometheus/Grafana observability',
    category: 'Cloud & DevOps',
    featured: true,
    repoUrl: 'https://github.com/Prahlad-24-h',
    problem:
      'Static cloud storage architectures treat hot and cold data identically, increasing retrieval latency and inflating object storage overhead.',
    solution:
      'Engineered an AI-assisted storage optimization system in Python integrated with AWS S3 and Azure concepts. Containerized all services with Docker, orchestrated on Kubernetes for high availability, automated deployments via GitHub Actions, and monitored cluster & pod telemetry with Prometheus and Grafana.',
    highlights: [
      'Integrated Python optimization engine with AWS S3 for intelligent data placement based on usage patterns',
      'Containerized workloads with Docker and orchestrated scalable pods via Kubernetes Deployments & Services',
      'Built automated CI/CD pipelines in GitHub Actions, cutting deployment time by ~40%',
      'Configured Prometheus scraping & Grafana dashboards to track real-time Kubernetes pod health and latency',
    ],
    metrics: [
      { label: 'Deployment Time', value: '-40%' },
      { label: 'Retrieval Speed', value: '+30%' },
      { label: 'Storage Efficiency', value: '+25%' },
    ],
    stack: ['Python', 'AWS S3', 'Azure', 'Docker', 'Kubernetes', 'GitHub Actions', 'Prometheus', 'Grafana'],
    architectureFlow: [
      { step: '01', component: 'GitHub Actions CI/CD', detail: 'Automated lint, test, Docker build & push (~40% faster)' },
      { step: '02', component: 'Python AI Optimizer', detail: 'Analyzes access frequency & optimizes object placement' },
      { step: '03', component: 'AWS S3 & Cloud Tier', detail: 'Scalable cloud object storage (+30% retrieval speed)' },
      { step: '04', component: 'Kubernetes Cluster', detail: 'High-availability pods with Prometheus & Grafana monitoring' },
    ],
  },
  {
    id: 'risknet-ai',
    title: 'RISKNET AI — Fraud Ring Intelligence',
    tagline: 'ML + NetworkX Graph Intelligence platform detecting coordinated fraud rings',
    category: 'AI & Systems',
    featured: true,
    repoUrl: 'https://github.com/Prahlad-24-h/risknet-ai',
    problem:
      'Traditional fraud checks score customers in isolation, missing coordinated fraud rings that share devices, payment cards, and promotional abuse patterns.',
    solution:
      'Built RISKNET AI (featured in RISKNET AI Buildathon) combining a Rule-Based Engine, Scikit-learn ML risk classifier, and NetworkX graph analysis to detect Coupon/Referral Abuse, Card Testing, and Chargeback Fraud Rings. Exposed via FastAPI REST endpoints and a Streamlit Risk Intelligence Dashboard, packaged with Docker Compose.',
    highlights: [
      'Combined Rule-Based Risk Analysis, Scikit-learn ML scoring, and NetworkX graph topology detection',
      'Detects & classifies 3 ring types: Coupon/Referral Abuse, Card Testing, and Chargeback Fraud Rings',
      'Built FastAPI backend (/health, /customers, /customer/{id}) + Streamlit interactive visualization dashboard',
      'Containerized API and Dashboard as multi-service Docker Compose architecture',
    ],
    metrics: [
      { label: 'Detection Layers', value: '3 Engines' },
      { label: 'Ring Patterns', value: '3 Classified' },
      { label: 'Deployment', value: 'Dockerized' },
    ],
    stack: ['Python', 'FastAPI', 'Scikit-learn', 'NetworkX', 'Streamlit', 'Pandas', 'Docker Compose'],
    architectureFlow: [
      { step: '01', component: 'Feature Pipeline', detail: 'Processes decline_rate, chargeback_rate & promo_rate' },
      { step: '02', component: 'Rule + ML Engine', detail: 'Scikit-learn model scores individual behavioral risk' },
      { step: '03', component: 'NetworkX Graph Engine', detail: 'Maps shared devices & payment cards into Ring IDs' },
      { step: '04', component: 'FastAPI + Streamlit', detail: 'Serves explainable risk scores & interactive network views' },
    ],
  },
  {
    id: 'travel-microservices',
    title: 'Travel Platform — Docker & Kubernetes Microservices',
    tagline: 'Decoupled FastAPI microservices orchestrated on Kubernetes with independent scaling',
    category: 'Cloud & DevOps',
    featured: true,
    repoUrl: 'https://github.com/Prahlad-24-h/travel-mini-project',
    problem:
      'Monolithic travel applications tightly couple destination browsing, booking workflows, and frontend UI, creating deployment bottlenecks and fragile scaling.',
    solution:
      'Architected the travel application into three independently deployable services — Destination Service, Booking Service, and Frontend Service — built with Python/FastAPI, containerized in Docker, and orchestrated via Kubernetes Deployments & Services.',
    highlights: [
      'Split core domain into Destination, Booking, and Frontend microservices with clean API boundaries',
      'Authored per-service Dockerfiles for consistent, portable local and cluster execution',
      'Defined Kubernetes manifests (k8s/) for Deployments and Services tested on Minikube',
      'Enabled zero-downtime service updates and independent horizontal scaling per workload',
    ],
    metrics: [
      { label: 'Microservices', value: '3 Services' },
      { label: 'Orchestration', value: 'Kubernetes' },
      { label: 'Portability', value: '100% Docker' },
    ],
    stack: ['Python', 'FastAPI', 'Docker', 'Kubernetes', 'Minikube', 'GitHub Actions'],
    architectureFlow: [
      { step: '01', component: 'Frontend Service', detail: 'Containerized UI gateway routing user requests' },
      { step: '02', component: 'Destination Service', detail: 'Independent FastAPI catalog service in Docker' },
      { step: '03', component: 'Booking Service', detail: 'Isolated reservation microservice with own scaling' },
      { step: '04', component: 'K8s Deployments & Services', detail: 'Manages replicas, discovery & load balancing' },
    ],
  },
  {
    id: 'socialconnect',
    title: 'SocialConnect — GitOps Cloud-Native Platform',
    tagline: 'Node.js & MongoDB backend wired with GitHub Actions CI & Argo CD GitOps delivery',
    category: 'Cloud & DevOps',
    repoUrl: 'https://github.com/Prahlad-24-h/socialconnect',
    problem:
      'Manual cluster deployments introduce configuration drift between Git repositories and live Kubernetes environments.',
    solution:
      'Built a cloud-native social platform backend with Node.js, Express, and MongoDB, integrating Docker & Kubernetes manifests synchronized automatically via GitHub Actions and Argo CD.',
    highlights: [
      'Implemented RESTful backend architecture using Node.js, Express, and MongoDB',
      'Configured GitOps continuous delivery loop pairing GitHub Actions CI with Argo CD',
      'Containerized workloads for consistent deployment across Kubernetes clusters',
    ],
    metrics: [
      { label: 'Delivery Model', value: 'GitOps' },
      { label: 'CD Controller', value: 'Argo CD' },
      { label: 'Database', value: 'MongoDB' },
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'Docker', 'Kubernetes', 'GitHub Actions', 'Argo CD'],
    architectureFlow: [
      { step: '01', component: 'Express + MongoDB API', detail: 'Cloud-native backend service' },
      { step: '02', component: 'GitHub Actions', detail: 'Builds & tags immutable container images' },
      { step: '03', component: 'Argo CD Sync', detail: 'Watches Git state & reconciles Kubernetes cluster' },
    ],
  },
  {
    id: 'docker-task-app',
    title: 'Multi-Container Task App with Docker Secrets',
    tagline: 'Three-tier Compose stack featuring isolated networks, volumes, and secret management',
    category: 'Cloud & DevOps',
    repoUrl: 'https://github.com/Prahlad-24-h/docker-task-app',
    problem:
      'Hardcoding database passwords in environment files exposes sensitive credentials inside container specs and version control.',
    solution:
      'Designed a 3-service Docker Compose stack (frontend on port 3000, Python backend on port 8000, MongoDB) using Docker Secrets (/run/secrets/mongo_password) and persistent named volumes.',
    highlights: [
      'Orchestrated frontend, Python backend, and MongoDB containers with service dependency ordering',
      'Secured root database credentials using Docker Secrets instead of plaintext env vars',
      'Persisted application state across container restarts with named Docker volumes (mongo_data)',
    ],
    metrics: [
      { label: 'Containers', value: '3 Tiers' },
      { label: 'Security', value: 'Docker Secrets' },
      { label: 'Persistence', value: 'Named Volumes' },
    ],
    stack: ['Docker Compose', 'Python', 'MongoDB', 'Docker Secrets', 'Frontend'],
    architectureFlow: [
      { step: '01', component: 'task-frontend (:3000)', detail: 'Web interface container serving UI' },
      { step: '02', component: 'task-backend (:8000)', detail: 'Python API connected via internal Compose network' },
      { step: '03', component: 'task-mongodb + Secrets', detail: 'Injects password via /run/secrets & persists mongo_data' },
    ],
  },
  {
    id: 'jenkins-automation',
    title: 'Jenkins CI/CD & Docker Pipeline Suite',
    tagline: 'Automated declarative Jenkinsfile pipelines for Python testing & container builds',
    category: 'Cloud & DevOps',
    repoUrl: 'https://github.com/Prahlad-24-h/jen-doc',
    problem:
      'Manual testing and container packaging slow down developer feedback loops and cause inconsistent release artifacts.',
    solution:
      'Created multiple declarative Jenkinsfile repositories (jen-doc, py-jen, jenkins-demo) automating Python environment provisioning, pytest/unittest validation, and Dockerfile image builds.',
    highlights: [
      'Authored declarative Jenkinsfile stages for checkout, test execution (test.py / test_app.py), and packaging',
      'Integrated Dockerfile builds directly into Jenkins CI stages in jen-doc',
      'Standardized reproducible build pipelines across multiple Python microservices',
    ],
    metrics: [
      { label: 'Pipeline Repos', value: '3 Labs' },
      { label: 'Automation', value: 'Jenkinsfile' },
      { label: 'Quality Gate', value: 'Auto Tests' },
    ],
    stack: ['Jenkins', 'Jenkinsfile', 'Python', 'Docker', 'Automated Testing'],
    architectureFlow: [
      { step: '01', component: 'SCM Trigger', detail: 'Detects commit on GitHub repository' },
      { step: '02', component: 'Test Stage', detail: 'Installs requirements.txt & runs test.py suite' },
      { step: '03', component: 'Docker Build Stage', detail: 'Packages verified Python app into Docker image' },
    ],
  },
  {
    id: 'terraform-cloud-security',
    title: 'Terraform IaC & Cloud Security Labs',
    tagline: 'Declarative HCL infrastructure provisioning and IAM/cloud security posture demos',
    category: 'Cloud & DevOps',
    repoUrl: 'https://github.com/Prahlad-24-h/terraform_demo',
    problem:
      'Clicking through cloud consoles creates unrepeatable infrastructure and elevates security misconfiguration risk.',
    solution:
      'Developed Terraform HCL configuration demos (terraform_demo) alongside cloud security architecture labs (cloud-security) documenting IAM policies, VPC boundaries, and automated provisioning.',
    highlights: [
      'Wrote HCL infrastructure definitions for repeatable, version-controlled provisioning',
      'Documented cloud security configurations & access control validation in cloud-security',
      'Applied least-privilege IAM, subnetting, and security boundary principles',
    ],
    metrics: [
      { label: 'IaC Language', value: 'HCL' },
      { label: 'Focus', value: 'IaC & IAM' },
      { label: 'Reproducibility', value: '100%' },
    ],
    stack: ['Terraform', 'HCL', 'AWS IAM & VPC', 'Cloud Security', 'Linux'],
    architectureFlow: [
      { step: '01', component: 'HCL Manifests', detail: 'Declarative infrastructure state definition' },
      { step: '02', component: 'Plan & Validate', detail: 'Audits resource diff before provisioning' },
      { step: '03', component: 'Apply & Secure', detail: 'Provisions resources with least-privilege IAM policies' },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'oci-devops',
    title: 'Oracle Cloud Infrastructure 2025 Certified DevOps Professional',
    issuer: 'Oracle',
    date: '2025',
    badge: 'OCI-DEVOPS-2025',
    accent: 'amber',
    description:
      'Professional-level validation in designing and automating CI/CD pipelines, container registries, Kubernetes clusters (OKE), IaC, and DevSecOps on Oracle Cloud Infrastructure.',
    skillsValidated: ['OCI DevOps Pipelines', 'Container Orchestration', 'IaC Automation', 'Cloud Security'],
  },
  {
    id: 'az-900',
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    date: 'May 2025',
    badge: 'AZ-900',
    accent: 'cyan',
    description:
      'Foundational certification covering Azure cloud concepts, core compute/networking/storage services (VMs, Virtual Network, Blob Storage), governance, and pricing.',
    skillsValidated: ['Azure VMs & VNet', 'Blob Storage', 'Cloud Governance', 'Identity & Security'],
  },
  {
    id: 'aws-devops',
    title: 'DevOps on AWS',
    issuer: 'Coursera',
    date: 'Completed',
    badge: 'AWS-DEVOPS',
    accent: 'indigo',
    description:
      'Hands-on specialization in continuous integration, continuous delivery, infrastructure automation, and cloud-native monitoring across AWS services.',
    skillsValidated: ['AWS CI/CD', 'EC2 & S3', 'IAM & VPC', 'Automated Deployments'],
  },
  {
    id: 'ai-passport',
    title: 'AI Skills Passport',
    issuer: 'EY and Microsoft',
    date: 'Completed',
    badge: 'EY × MSFT AI',
    accent: 'emerald',
    description:
      'Joint industry credential by EY & Microsoft focusing on practical Artificial Intelligence, applied machine learning workflows, and responsible AI deployment.',
    skillsValidated: ['Applied AI', 'ML Workflows', 'Data Intelligence', 'Cloud AI Integration'],
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'RISKNET AI Buildathon',
    metric: 'ML + Graph Engine',
    detail:
      'Engineered an end-to-end fraud ring intelligence platform using Scikit-learn, NetworkX, FastAPI, Streamlit, and Docker Compose.',
  },
  {
    title: 'Cloud Storage CI/CD & Latency Optimization',
    metric: '-40% Deploy · +30% Speed',
    detail:
      'Automated Kubernetes & AWS S3 deployments with GitHub Actions and Prometheus/Grafana observability, improving storage efficiency by ~25%.',
  },
  {
    title: 'Consistent Academic Distinction',
    metric: '8.5 CGPA · 90.5% · 93.2%',
    detail:
      'Sustained top academic performance from CBSE Class X (93.2%) and PU Class XII (90.5%) through B.Tech CSE Cloud Computing (8.5/10).',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Alliance University',
    degree: 'B.Tech in Computer Science (Cloud Computing)',
    location: 'Bengaluru, India',
    period: 'Sep 2023 – Expected 2027',
    score: 'CGPA: 8.5 / 10',
    highlights: [
      'Specializing in Cloud Computing, Distributed Microservices, Container Orchestration, and DevOps Automation',
      'Built production-style Kubernetes, Terraform, Jenkins, and AI cloud optimization projects',
    ],
  },
  {
    institution: 'IKUE International PU College, Sindhanur',
    degree: 'Pre-University (Class XII)',
    location: 'Raichur, Karnataka',
    period: '2023',
    score: '90.5%',
    highlights: ['Graduated with distinction in Science & Mathematics stream'],
  },
  {
    institution: 'Duddupudi English Medium High School, Sindhanur',
    degree: 'Secondary School (Class X, CBSE)',
    location: 'Raichur, Karnataka',
    period: '2021',
    score: '93.2%',
    highlights: ['Achieved 93.2% aggregate in CBSE board examinations'],
  },
];
