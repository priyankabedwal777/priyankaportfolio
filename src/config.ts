export const config = {
  developer: {
    name: "Priyanka",
    fullName: "Priyanka Bedwal",
    title: "Frontend Developer | Frontend Engineer",
    description:
      "Frontend Engineer with nearly 3 years of experience building scalable, responsive SaaS applications and admin dashboards using React.js and Next.js.",
  },
  social: {
    github: "https://github.com/priyankabedwal777",
    email: "priyankabedwal.work@gmail.com",
    location: "Gurugram, India",
  },
  about: {
    title: "About Me",
    description:
      "Frontend Engineer with nearly 3 years of experience building scalable, responsive SaaS applications and admin dashboards using React.js and Next.js. Proficient in Redux, React Query, Tailwind CSS, SSR/SSG, PWAs, and frontend performance optimization. Experienced in REST API integration, reusable UI components, and writing testable, accessible code using Jest and React Testing Library. Skilled in AI-assisted development using GitHub Copilot, ChatGPT, Claude, and Gemini, with a focus on code quality, debugging, and validating AI-generated code before implementation.",
  },
  experiences: [
    {
      position: "Frontend React Developer",
      company: "Mayank Software Solutions",
      period: "Nov 2024 - Present",
      location: "Gurugram, Haryana",
      description:
        "Built a scalable Kuexa Salon app using React.js, Redux, and role-based access controls, reducing manual effort by 60%. Developed dynamic admin dashboards with Syncfusion DataGrids, Charts, and IndexedDB for real-time analytics and Excel/PDF exports. Optimized performance with Vite, lazy loading, and code-splitting, boosting app speed by 45%.",
      responsibilities: [
        "Building scalable React.js and Redux applications with role-based access controls",
        "Developing admin dashboards with Syncfusion DataGrids, Charts, and IndexedDB",
        "Adding Excel/PDF export for reporting and analytics",
        "Optimizing performance with Vite, lazy loading, and code-splitting",
      ],
      technologies: ["React.js", "Redux", "Syncfusion", "IndexedDB", "Vite"],
    },
    {
      position: "Frontend Developer",
      company: "Global Aspirants",
      period: "Nov 2023 - Oct 2024",
      location: "Gurugram, Haryana",
      description:
        "Developed the EasyCampus SaaS platform from scratch using Next.js, React.js, and Tailwind CSS, delivering a responsive and accessible UI for students and corporates with SSR, PWA capabilities, and faster load times. Implemented SaaS modules, admin dashboards, RBAC, and placement drive management.",
      responsibilities: [
        "Building the EasyCampus SaaS platform with Next.js, React.js, and Tailwind CSS",
        "Implementing SaaS modules, admin dashboards, RBAC, and placement drive management",
        "Improving performance through SSR, SSG, code-splitting, and lazy loading",
        "Delivering a responsive, accessible UI with PWA capabilities",
      ],
      technologies: ["Next.js", "React.js", "Tailwind CSS", "SSR", "PWA"],
    },
    {
      position: "MCA - Master of Computer Application",
      company: "Guru Jambheshwar University of Science and Technology, Hisar",
      period: "2023 - 2025",
      location: "Hisar, Haryana",
      description:
        "Completed my Master of Computer Application with a 7.16 CGPA.",
      responsibilities: [],
      technologies: [],
    },
    {
      position: "BCA - Bachelor of Computer Application",
      company: "Punjab Technical University, Jalandhar",
      period: "2020 - 2023",
      location: "Jalandhar, Punjab",
      description:
        "Completed my Bachelor of Computer Application with an 8.54 CGPA.",
      responsibilities: [],
      technologies: [],
    },
  ],
  projects: [
    {
      id: 1,
      title: "EasyCampus Website",
      category: "SaaS / Next.js",
      technologies: "Next.js, API Integration, Validation",
      image: "/images/projectsimg/EasyCampusWeb.png",
      description:
        "A student onboarding and interview scheduling portal supporting four user roles - Admin, Campus, Corporate, and Student - with role-specific onboarding workflows and a centralized placement drive platform. Reduced manual errors by 25%.",
      link: "https://www.easycampus.in/",
      links: [
        { label: "EasyCampus Website", url: "https://www.easycampus.in/" },
      ],
    },
    {
      id: 2,
      title: "EasyCampus Admin Dashboard",
      category: "Education / Admin Dashboard",
      technologies: "Next.js, React.js, Tailwind CSS",
      image: "/images/projectsimg/EasyCampusDashboard.png",
      description:
        "Education platform dashboard presenting campus activity, placement metrics, analytics, map views, and reports.",
      link: "https://app.easycampus.in/registration",
      links: [
        {
          label: "EasyCampus Admin Dashboard",
          url: "https://app.easycampus.in/registration",
        },
      ],
    },
    {
      id: 3,
      title: "Kuexa Salon & Spa Management System",
      category: "Web App / React",
      technologies: "React.js, Redux, REST APIs",
      image: "/images/projectsimg/kuexa1.png",
      description:
        "Responsive interfaces for salon management and appointment workflows, with REST API integration for appointments, invoices, payments, and staff activity, plus dashboards, filters, and CRUD operations.",
      // link: "https://kuexa.com/",
      // links: [{ label: "Kuexa Website", url: "https://kuexa.com/" }],
      link: "https://operationui.kuexa.com/",
      links: [
        { label: "Kuexa Website", url: "https://operationui.kuexa.com/" },
      ],
    },
    {
      id: 4,
      title: "Kuexa Admin Dashboard",
      category: "Admin Dashboard",
      technologies: "React.js, Redux, Syncfusion",
      image: "/images/projectsimg/adminkuexa1.png",
      description:
        "Dashboard features for managing appointments, clients, services, products, and billing, with interactive Syncfusion DataGrids and charts, filtering, and Excel/PDF export for reporting.",
      // link: "https://admin.kuexa.com/#/dashboard",
      // links: [
      //   {
      //     label: "Kuexa Admin Dashboard",
      //     url: "https://admin.kuexa.com/#/dashboard",
      //   },
      // ],
      link: "https://kuexa.mayanksoftwares.co/login",
      links: [
        {
          label: "Kuexa Admin Dashboard",
          url: "https://kuexa.mayanksoftwares.co/login",
        },
      ],
    },
    {
      id: 5,
      title: "SaintShop Kuexa Business Dashboard",
      category: "Business Dashboard",
      technologies: "React.js, Dashboard UI, Data Tables",
      image: "/images/projectsimg/SaintShopKuexa.png",
      description:
        "Business dashboard with order and revenue summaries, product and inventory statistics, and management modules for categories, vendors, and offers.",
      link: "https://saintshopadmin.kuexa.com/#/dashboard",
      links: [
        {
          label: "SaintShop Admin Dashboard",
          url: "https://saintshopadmin.kuexa.com/#/dashboard",
        },
      ],
    },
    {
      id: 6,
      title: "Shalimar Paints Admin Dashboard",
      category: "Admin Dashboard",
      technologies: "React.js, Product Management, Data Tables",
      image: "/images/projectsimg/shalimarpaints.png",
      description:
        "Admin interface for managing product SKUs, market sectors, and product groups, with searchable product data.",
      link: "https://sfa.mayanksoftwares.co/",
      links: [
        {
          label: "Shalimar Paints Admin Dashboard",
          url: "https://sfa.mayanksoftwares.co/",
        },
      ],
    },
    {
      id: 7,
      title: "GymBodyFlow",
      category: "Gym Management / SaaS",
      technologies: "Next.js, React.js, Dashboard UI, Analytics",
      image: "/images/projectsimg/gymbodyflowsite.png",
      description:
        "A complete gym management platform for memberships, attendance, payments, staff roles, retention, campaigns, and financial analytics.",
      link: "https://gymbodyflow.digitalbrandai.com/",
      links: [
        {
          label: "GymBodyFlow",
          url: "https://gymbodyflow.digitalbrandai.com/",
        },
      ],
    },
    {
      id: 8,
      title: "VenusCure",
      category: "Healthcare / Web Platform",
      technologies: "Next.js, React.js, Responsive UI",
      image: "/images/projectsimg/vencure.png",
      description:
        "A healthcare and wellness platform presenting medical plans, home care, ambulance support, health records, appointments, and family benefits.",
      link: "https://venuscure.vercel.app/",
      links: [
        {
          label: "VenusCure",
          url: "https://venuscure.vercel.app/",
        },
      ],
    },
    {
      id: 9,
      title: "LabCore Pathology Platform",
      category: "Healthcare / Pathology SaaS",
      technologies: "Next.js, Dashboard UI, Reports, Analytics",
      image: "/images/projectsimg/labcore.png",
      description:
        "A multi-module pathology lab platform covering orders, report generation, patients, billing, inventory, messaging, and compliance workflows.",
      link: "https://pathlab.digitalbrandai.com/",
      links: [
        {
          label: "LabCore Pathology Platform",
          url: "https://pathlab.digitalbrandai.com/",
        },
      ],
    },
    {
      id: 10,
      title: "Gravity Fitness Point",
      category: "Fitness / Business Website",
      technologies: "Next.js, React.js, Membership UI",
      image: "/images/projectsimg/gravityfintnesspoint.png",
      description:
        "A fitness website showcasing gym programs, memberships, trainers, facilities, training services, and free-trial enquiries.",
      link: "https://gravityfitnesspoint.vercel.app/",
      links: [
        {
          label: "Gravity Fitness Point",
          url: "https://gravityfitnesspoint.vercel.app/",
        },
      ],
    },
    {
      id: 11,
      title: "Store360 POS",
      category: "Retail / SaaS",
      technologies: "React.js, POS, Inventory, Analytics",
      image: "/images/projectsimg/store360.png",
      description:
        "An AI-powered retail management system for POS billing, multi-store inventory, GST invoicing, staff access, and sales analytics.",
      link: "https://shopstoremanage.vercel.app/",
      links: [
        {
          label: "Store360 POS",
          url: "https://shopstoremanage.vercel.app/",
        },
      ],
    },
    {
      id: 12,
      title: "Ashok Natural Farm",
      category: "E-commerce / Natural Products",
      technologies: "Next.js, React.js, E-commerce UI",
      image: "/images/projectsimg/ashoknaturalfarm.png",
      description:
        "A farm-to-home e-commerce experience for natural farm products, with category browsing, product collections, and an integrated shop.",
      link: "https://ashoknaturalfarm.com/",
      links: [
        {
          label: "Ashok Natural Farm",
          url: "https://ashoknaturalfarm.com/",
        },
      ],
    },
  ],
  contact: {
    email: "priyankabedwal.work@gmail.com",
    github: "https://github.com/priyankabedwal777",
    linkedin: "https://www.linkedin.com/in/priyanka-bedwal-6a66a4281/",
    portfolio: "https://portfolio-qppn.vercel.app/",
  },
  skills: {
    develop: {
      title: "FRONTEND",
      description: "Scalable, responsive SaaS apps & dashboards",
      details:
        "Building scalable SaaS applications and admin dashboards with React.js and Next.js, using Redux, React Query, SSR/SSG, PWAs, REST API integration, and performance optimization.",
      tools: [
        "React.js",
        "Next.js",
        "JavaScript (ES6+)",
        "TypeScript",
        "jQuery",
        "HTML5",
        "CSS3",
        "Redux",
        "React Query",
        "Context API",
      ],
    },
    design: {
      title: "UI & TOOLING",
      description: "Reusable components, styling & developer workflow",
      details:
        "Creating responsive, accessible, component-based UIs with Tailwind CSS and modern UI libraries, backed by Git workflows, build tools, testing with Jest and React Testing Library, and AI-assisted development.",
      tools: [
        "Tailwind CSS",
        "Bootstrap",
        "ShadCN",
        "Syncfusion",
        "GSAP",
        "Figma",
        "Git",
        "Vite",
        "Jest",
        "Postman",
      ],
    },
  },
};
