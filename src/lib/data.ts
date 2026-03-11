export const personalData = {
    name: "Vishal Maurya",
    title: "Full Stack Developer",
    email: "vishalmaurya2865208@gmail.com",
    phone: "+91-6387952464",
    location: "Pitampura, North West Delhi",
    summary: "Full Stack Developer with strong expertise in .NET Core, Web API, MVC, ADO.NET, and Dapper, specializing in building scalable, high-performance applications. Experienced in frontend development using React.js, Angular, and Tailwind CSS to deliver responsive, user-centric interfaces. Proficient in SQL Server for efficient data modeling, querying, and optimization, with a solid focus on clean architecture, performance, and maintainable code.",
    roles: ["Full Stack Developer", ".NET Expert", "React & Angular Dev", "SQL Architect"],
    socialLinks: {
        github: "https://github.com/vishalmaurya",
        linkedin: "https://linkedin.com/in/vishalmaurya",
        twitter: "#",
        instagram: "#"
    }
};

export const aboutData = {
    description: "I am a dedicated Full Stack Developer with over 2 years of experience in the industry, starting from my intense training at Techpile to my current role at ACME Infosoft. I specialize in building robust backend architectures with .NET technologies and crafting dynamic, responsive frontends with modern Javascript frameworks.",
    stats: [
        { label: "Years Experience", value: "2+" },
        { label: "Projects Completed", value: "5+" },
        { label: "Tech Stack", value: "15+" },
        { label: "Happy Clients", value: "10+" }
    ],
    education: [
        {
            degree: "Diploma in Computer Science and Engineering",
            institution: "Government Polytechnic Jaunpur",
            focus: "Full Stack Development, Database Management Systems, Data Structures"
        }
    ]
};

export const experienceData = [
    {
        company: "ACME Infosoft Pvt Ltd",
        role: "Full Stack Developer",
        period: "Apr 2024 - Present",
        projects: [
            {
                name: "Hospital Management System (Nurture Clinics)",
                url: "https://nurtureclinics.co.in/",
                points: [
                    "Designed and developed scalable modules for patient billing, accounting, reports, and inventory.",
                    "Built secure and high-performance REST APIs using .NET Core, Web API, and Dapper.",
                    "Integrated responsive UI components using Angular with Tailwind CSS."
                ]
            },
            {
                name: "RHC World (Inventory & Property Management)",
                points: [
                    "Developed a comprehensive Inventory System to manage real-time status for properties and plots.",
                    "Built a robust Plot Creation Module for administrators to define plot details and pricing structures."
                ]
            }
        ]
    },
    {
        company: "ClearCatNet, Omex City Lucknow",
        role: "Software Developer",
        period: "Dec 2023 - Apr 2024",
        projects: [
            {
                name: "Learnees",
                url: "https://learnees.com/",
                points: [
                    "Developed modules for Trainer Registration, Course Details, and scheduling with React.js and ASP.NET Core.",
                    "Integrated payment gateways (Razorpay, PayPal) and communication services (Twilio).",
                    "Implemented JWT token-based authentication for secure session management."
                ]
            },
            {
                name: "Clearcatnet.com",
                url: "https://www.clearcatnet.com/",
                points: [
                    "Created ASP.NET WEB FORM solutions for ExamPractice and ExamMaster.",
                    "Designed question management systems and automated email notifications."
                ]
            }
        ]
    },
    {
        company: "Techpile Technology Pvt Ltd, Lucknow",
        role: "Project Trainee",
        period: "Feb 2023 - Oct 2023",
        projects: [
            {
                name: "E COMMERCE-FASTCART",
                points: [
                    "Developed secure back-end infrastructure using ADO.NET MVC.",
                    "Implemented user authentication, product catalog, and shopping cart functionality.",
                    "Utilized HTML, CSS, and JavaScript for responsive web pages."
                ]
            }
        ]
    }
];

export const skillsData = [
    {
        category: "Backend",
        skills: [
            { name: ".NET Core / Web API", level: 95 },
            { name: "Dapper / Entity Framework", level: 90 },
            { name: "ADO.NET / MVC", level: 85 },
            { name: "JWT Auth / Repository Pattern", level: 88 }
        ]
    },
    {
        category: "Frontend",
        skills: [
            { name: "React.js / Next.js", level: 90 },
            { name: "Angular", level: 85 },
            { name: "Tailwind CSS / Typescript", level: 92 },
            { name: "HTML5 / CSS3 / Javascript", level: 95 }
        ]
    },
    {
        category: "Database & Others",
        skills: [
            { name: "SQL Server (Modeling/Optimization)", level: 90 },
            { name: "N-Tier Architecture", level: 85 },
            { name: "Git / GitHub", level: 88 },
            { name: "Clean Architecture", level: 80 }
        ]
    }
];

export const projectsData = [
    {
        title: "Hospital Management System",
        category: "Full Stack",
        description: "A comprehensive solution for Nurture Clinics focusing on billing, accounting, and patient reports.",
        tags: [".NET Core", "Dapper", "Angular", "SQL Server"],
        image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
        live: "https://nurtureclinics.co.in/",
        github: "#"
    },
    {
        title: "Learnees",
        category: "E-learning",
        description: "Course management platform with integrated payment gateways and SMS notifications.",
        tags: ["React.js", "ASP.NET Core", "Razorpay", "Twilio"],
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800",
        live: "https://learnees.com/",
        github: "#"
    },
    {
        title: "RHC World",
        category: "Real Estate",
        description: "Property and plot management system with dynamic pricing and inventory status tracking.",
        tags: [".NET Core", "SQL Server", "MVC"],
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
        live: "#",
        github: "#"
    },
    {
        title: "FASTCART",
        category: "E-commerce",
        description: "Secure and scalable back-end infrastructure with product catalog and cart functionality.",
        tags: ["ADO.NET", "MVC", "Javascript", "CSS"],
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800",
        live: "#",
        github: "#"
    }
];

export const blogPosts = [
    {
        slug: "modern-web-development-2026",
        title: "Modern Web Development Trends in 2026",
        date: "March 11, 2026",
        excerpt: "Exploring the latest trends in web development including AI integration, edge computing, and component-based design.",
        coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
        category: "Technology",
        tags: ["Next.js", "AI", "Performance"]
    },
    {
        slug: "scalable-dotnet-architecture",
        title: "Building Scalable .NET Architectures",
        date: "March 05, 2026",
        excerpt: "A deep dive into N-Tier and Clean Architecture patterns for high-performance enterprise applications.",
        coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
        category: "Backend",
        tags: [".NET", "Architecture", "Patterns"]
    },
    {
        slug: "mastering-react-animations",
        title: "Mastering React Animations with Framer Motion",
        date: "Feb 28, 2026",
        excerpt: "How to create premium fluid animations that enhance user experience without sacrificing performance.",
        coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
        category: "Frontend",
        tags: ["React", "Animations", "UX"]
    }
];
