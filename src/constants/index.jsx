import {
    benefitIcon1,
    benefitIcon2,
    benefitIcon3,
    benefitIcon4,
    benefitImage2,
    chromecast,
    disc02,
    discord,
    discordBlack,
    facebook,
    figma,
    file02,
    framer,
    homeSmile,
    instagram,
    notification2,
    notification3,
    notification4,
    notion,
    photoshop,
    plusSquare,
    protopie,
    raindrop,
    recording01,
    recording03,
    roadmap1,
    roadmap2,
    roadmap3,
    roadmap4,
    searchMd,
    slack,
    sliders04,
    telegram,
    twitter,
    yourlogo,
  } from "../assets";
  
  export const navigation = [
    {
      id: "0",
      title: "Services",
      url: "#services",
    },
    {
      id: "1",
      title: "Solutions",
      url: "#solutions",
    },
    {
      id: "2",
      title: "Process",
      url: "#process",
    },
    {
      id: "3",
      title: "Pricing",
      url: "#pricing",
    },
    {
      id: "4",
      title: "Portfolio",
      url: "#portfolio",
    },
    {
      id: "5",
      title: "Contact us",
      url: "#contact",
      onlyMobile: true,
    },
    {
      id: "6",
      title: "Get a quote",
      url: "#quote",
      onlyMobile: true,
    },
  ];
  
  export const heroIcons = [homeSmile, file02, searchMd, plusSquare];
  
  export const notificationImages = [notification4, notification3, notification2];
  
  export const companyLogos = [yourlogo, yourlogo, yourlogo, yourlogo, yourlogo];
  
  export const shsServices = [
    "Custom Software Development",
    "AI & Machine Learning",
    "Cloud Infrastructure",
    "Seamless Integration",
  ];
  
  export const shsServicesIcons = [
    recording03,
    recording01,
    disc02,
    chromecast,
    sliders04,
  ];
  
  export const roadmap = [
    {
      id: "0",
      title: "AI-Powered Automation",
      text: "Launched our flagship AI automation platform that helps businesses reduce manual workflows by 80% using intelligent agents.",
      date: "March 2024",
      status: "done",
      imageUrl: roadmap1,
      colorful: true,
    },
    {
      id: "1",
      title: "Cloud Migration Suite",
      text: "Developed a comprehensive cloud migration toolkit enabling enterprises to transition legacy infrastructure to modern cloud architecture seamlessly.",
      date: "June 2024",
      status: "progress",
      imageUrl: roadmap2,
    },
    {
      id: "2",
      title: "SEO Intelligence Engine",
      text: "Built an AI-driven SEO analytics platform that provides real-time recommendations, competitor analysis, and automated optimization strategies.",
      date: "September 2024",
      status: "done",
      imageUrl: roadmap3,
    },
    {
      id: "3",
      title: "Full-Stack Dev Platform",
      text: "Creating a unified development platform that integrates frontend, backend, and DevOps tooling for rapid application delivery.",
      date: "January 2025",
      status: "progress",
      imageUrl: roadmap4,
    },
  ];
  
  export const collabText =
    "We combine technical excellence with strategic thinking to deliver solutions that drive real business outcomes.";
  
  export const collabContent = [
    {
      id: "0",
      title: "Discovery & Strategy",
      text: "We dive deep into your business goals, challenges, and opportunities to craft a tailored technology roadmap.",
    },
    {
      id: "1",
      title: "Design & Development",
    },
    {
      id: "2",
      title: "Deployment & Support",
    },
  ];
  
  export const collabApps = [
    {
      id: "0",
      title: "Figma",
      icon: figma,
      width: 26,
      height: 36,
    },
    {
      id: "1",
      title: "Notion",
      icon: notion,
      width: 34,
      height: 36,
    },
    {
      id: "2",
      title: "Discord",
      icon: discord,
      width: 36,
      height: 28,
    },
    {
      id: "3",
      title: "Slack",
      icon: slack,
      width: 34,
      height: 35,
    },
    {
      id: "4",
      title: "Photoshop",
      icon: photoshop,
      width: 34,
      height: 34,
    },
    {
      id: "5",
      title: "Protopie",
      icon: protopie,
      width: 34,
      height: 34,
    },
    {
      id: "6",
      title: "Framer",
      icon: framer,
      width: 26,
      height: 34,
    },
    {
      id: "7",
      title: "Raindrop",
      icon: raindrop,
      width: 38,
      height: 32,
    },
  ];
  
  export const pricing = [
    {
      id: "0",
      title: "Starter",
      description: "Perfect for startups and small businesses",
      price: "499",
      features: [
        "Custom website or web app development",
        "Basic SEO optimization",
        "Responsive design for all devices",
        "1 month of post-launch support",
        "Basic analytics integration",
      ],
    },
    {
      id: "1",
      title: "Professional",
      description: "Ideal for growing businesses",
      price: "1499",
      features: [
        "Full-stack application development",
        "AI/ML integration & automation",
        "Advanced SEO & digital marketing",
        "Cloud deployment & infrastructure",
        "3 months priority support",
        "UI/UX design & prototyping",
      ],
    },
    {
      id: "2",
      title: "Enterprise",
      description: "For organizations with complex needs",
      price: null,
      features: [
        "Custom AI agents & automation pipelines",
        "End-to-end software architecture",
        "Enterprise cloud solutions",
        "Dedicated project manager",
        "24/7 priority support",
        "Ongoing SEO & marketing strategy",
        "IT consulting & technology roadmap",
      ],
    },
  ];
  
  export const benefits = [
    {
      id: "0",
      title: "Software Development",
      text: "Custom web, mobile, and desktop applications built with modern frameworks and best practices for scalability and performance.",
      backgroundUrl: "./src/assets/benefits/card-1.svg",
      iconUrl: benefitIcon1,
      imageUrl: benefitImage2,
    },
    {
      id: "1",
      title: "AI & ML Solutions",
      text: "Intelligent automation, predictive analytics, custom AI agents, and machine learning models tailored to your business needs.",
      backgroundUrl: "./src/assets/benefits/card-2.svg",
      iconUrl: benefitIcon2,
      imageUrl: benefitImage2,
      light: true,
    },
    {
      id: "2",
      title: "SEO & Digital Marketing",
      text: "Data-driven SEO strategies, content marketing, and digital campaigns that boost your online presence and drive organic growth.",
      backgroundUrl: "./src/assets/benefits/card-3.svg",
      iconUrl: benefitIcon3,
      imageUrl: benefitImage2,
    },
    {
      id: "3",
      title: "Cloud Services",
      text: "Cloud architecture, migration, and management on AWS, Azure, and GCP for scalable, secure, and cost-effective infrastructure.",
      backgroundUrl: "./src/assets/benefits/card-4.svg",
      iconUrl: benefitIcon4,
      imageUrl: benefitImage2,
      light: true,
    },
    {
      id: "4",
      title: "UI/UX Design",
      text: "User-centered design from wireframes to high-fidelity prototypes that deliver intuitive, engaging, and accessible experiences.",
      backgroundUrl: "./src/assets/benefits/card-5.svg",
      iconUrl: benefitIcon1,
      imageUrl: benefitImage2,
    },
    {
      id: "5",
      title: "IT Consulting",
      text: "Strategic technology consulting to help you make informed decisions, optimize processes, and plan for future growth.",
      backgroundUrl: "./src/assets/benefits/card-6.svg",
      iconUrl: benefitIcon2,
      imageUrl: benefitImage2,
    },
  ];
  
  export const socials = [
    {
      id: "0",
      title: "Discord",
      iconUrl: discordBlack,
      url: "#",
    },
    {
      id: "1",
      title: "Twitter",
      iconUrl: twitter,
      url: "#",
    },
    {
      id: "2",
      title: "Instagram",
      iconUrl: instagram,
      url: "#",
    },
    {
      id: "3",
      title: "Telegram",
      iconUrl: telegram,
      url: "#",
    },
    {
      id: "4",
      title: "Facebook",
      iconUrl: facebook,
      url: "#",
    },
  ];
