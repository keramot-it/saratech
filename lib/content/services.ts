export type ServiceFeature = {
  title: string;
  body: string;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  icon: string;
  hero: string;
  intro: string[];
  features: ServiceFeature[];
  relatedProjects: string[];
};

export const services: Service[] = [
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    shortTitle: "Cloud & DevOps",
    tagline: "Your Success, Our Commitment.",
    summary:
      "Cloud and DevOps solutions designed to optimize workflows and enable efficient, reliable deployments.",
    icon: "/images/services/cloud-devops.svg",
    hero: "/images/heroes/svc-cloud-devops.webp",
    intro: [
      "Our Cloud and DevOps Services help your business speed up its digital transformation. We offer services that make the most of the cloud, boosting flexibility, scalability, and teamwork. With our DevOps expertise, we streamline your software development and delivery, so you can bring products to market faster and with better quality.",
      "Our team comprises skilled professionals who stay current with the latest trends and technologies. We deliver customized solutions tailored to your unique needs, whether a small start-up or a large enterprise.",
      "If you want to accelerate your digital journey, improve your development processes, and fully leverage cloud computing, our Cloud and DevOps Services are here to help you reach your goals and elevate your business.",
    ],
    features: [
      {
        title: "Cloud Migration",
        body: "Our team handles the entire migration process, from planning to execution, to ensure a hassle-free experience. We customize solutions to meet your specific needs, ensuring your business thrives in the cloud.",
      },
      {
        title: "Security",
        body: "We provide continuous monitoring and regular security assessments to keep your data safe. Our proactive approach helps prevent breaches and ensures compliance with industry standards. We assist clients in establishing and enforcing stringent security policies and procedures.",
      },
      {
        title: "Infrastructure Management",
        body: "Our experienced team ensures peak efficiency and productivity in the cloud through comprehensive management, continuous optimization, and scalable solutions. We strengthen your cloud infrastructure by implementing best practices in security, monitoring, and resource allocation, tailored to meet your business needs.",
      },
      {
        title: "DevOps Consulting",
        body: "Our DevOps experts offer strategic guidance using the best tools and practices, helping clients streamline their software development and delivery processes. We work closely with teams to improve collaboration, automate workflows, and ensure faster, more reliable software releases.",
      },
    ],
    relatedProjects: ["im-chat"],
  },
  {
    slug: "software-architecture",
    title: "Software Architecture",
    shortTitle: "Architecture",
    tagline: "Our aim is to provide best-in-class complete software solutions.",
    summary:
      "Innovative software architecture solutions that ensure scalability, performance, and seamless integration across systems.",
    icon: "/images/services/software-architecture.svg",
    hero: "/images/heroes/svc-software-architecture.webp",
    intro: [
      "Our team offers comprehensive software architecture services, tailored to meet each client's unique needs. We've successfully partnered with organizations across various industries, providing expert guidance in modern technology frameworks. We deliver high-quality solutions quickly by leveraging next-generation technical expertise, driving your business forward with scalable and robust architecture.",
      "System architecture is a conceptual model that defines a system's structure, behavior, and interactions. It outlines components and their relationships, and serves as a blueprint to ensure the system is robust, scalable, and meets both current and future needs.",
    ],
    features: [
      {
        title: "Scalable and Robust Designs",
        body: "We focus on building systems that can grow with your business, offering flexibility and strength for long-term success. By using simple and scalable designs, we make sure your systems can easily adjust to changing needs — reliable technology that keeps up with your business as it grows, ensuring efficiency and lasting value.",
      },
      {
        title: "Cutting-Edge Solutions",
        body: "Our team is well-versed in the latest technologies and architectural frameworks, ensuring your systems are built with the future in mind. We prioritize scalability, security, and performance. From cloud-based infrastructures to cutting-edge software solutions, we deliver innovations that keep you ahead in an ever-evolving digital landscape.",
      },
      {
        title: "Agile and Flexible Approach",
        body: "We take an agile and flexible approach to our work, allowing us to quickly adapt to your business needs and changes in the market. This means faster delivery, continuous improvements, and solutions that can evolve as your goals do — services that align perfectly with your vision.",
      },
      {
        title: "Expertise Across Industries",
        body: "We have extensive experience designing system architectures across various industries, making sure our solutions are customized to meet each business's unique needs — systems that are efficient and aligned with your industry's requirements, ensuring optimal performance and long-term success.",
      },
    ],
    relatedProjects: [],
  },
  {
    slug: "digital-product-design",
    title: "Digital Product Design",
    shortTitle: "Product Design",
    tagline: "Your Success, Our Commitment.",
    summary:
      "Creative digital product design focused on delivering intuitive, user-friendly experiences that drive engagement and satisfaction.",
    icon: "/images/services/digital-product-design.svg",
    hero: "/images/heroes/svc-digital-product-design.webp",
    intro: [
      "In today's market, having a digital product that works smoothly across all devices is a must. It should not only look great but also solve complex problems in a simple, user-friendly way. At SARA Tech, we use our skills in UI/UX design, product development, marketing, and business analysis to help you create a product that meets these standards.",
      "Our team is dedicated to your success. We combine creativity and technical know-how to build products that make an impact. By working closely with you, we ensure your vision is always the focus, while offering expert advice and best practices. We do more than just provide services — we partner with you to create digital products that boost growth and improve customer engagement.",
    ],
    features: [
      {
        title: "UI/UX Design",
        body: "We offer UI/UX Design as a Service to help you create visually appealing and highly functional digital products. Our team focuses on designing intuitive user interfaces and seamless user experiences that keep your users engaged. By understanding your audience's needs, we craft designs that are aesthetically pleasing and easy to navigate — a smooth, enjoyable experience that drives user satisfaction and business growth.",
      },
      {
        title: "Prototyping",
        body: "Our Prototyping service allows you to visualize and test your product before it goes into full development. We create interactive prototypes that give you a clear picture of how the final product will look and function — helping you gather feedback, make adjustments, and optimize the user experience early, saving time and resources.",
      },
      {
        title: "Design Systems",
        body: "We build Design Systems to create a unified, consistent design language across all of your digital products. Our team develops reusable components, style guides, and patterns that streamline collaboration between designers and developers — consistency, speed, and quality in delivering exceptional user experiences.",
      },
      {
        title: "Branding and Marketing Strategy",
        body: "We help you craft a powerful marketing strategy and brand identity that sets your business apart. From compelling brand visuals to messaging that resonates with your target audience, we ensure consistency across all platforms and design customized strategies that leverage the latest trends to reach your goals.",
      },
    ],
    relatedProjects: ["ginza-xiaoma", "im-chat", "gx-diary", "petpal", "tailorhive"],
  },
  {
    slug: "web-app-development",
    title: "Web App Development",
    shortTitle: "Web Development",
    tagline: "Your Success, Our Commitment.",
    summary:
      "Web app development services that deliver fast, secure, and scalable applications tailored to your business needs.",
    icon: "/images/services/web-app-development.svg",
    hero: "/images/heroes/svc-web-app-development.webp",
    intro: [
      "At SARA Tech, we deliver top-notch web development services designed to meet your business's unique needs. Our skilled team creates websites that are visually appealing, user-friendly, and highly functional. Understanding the importance of your website as the first point of contact for customers, we focus on building a strong online presence that leaves a lasting impression.",
      "Whether it's a simple site or a complex e-commerce platform, we ensure your website is optimized for performance, security, and scalability. Partnering with us means staying ahead with modern, responsive designs and ongoing support, helping your business grow and succeed online.",
    ],
    features: [
      {
        title: "Web Application Development",
        body: "We offer complete web application development services, creating powerful and user-friendly apps tailored to your business needs. From intuitive design to robust back-end systems, we ensure a seamless experience across all devices — whether you need a dynamic CMS, an interactive e-commerce platform, or a custom solution.",
      },
      {
        title: "Custom Website Development",
        body: "We create custom websites tailored to your business and needs. From eye-catching designs to powerful features, we build sites that look great and work perfectly. Whether you need something simple or complex, we've got you covered.",
      },
      {
        title: "E-commerce Solutions",
        body: "We use next-generation technology to deliver complete e-commerce solutions tailored to your business. Our team builds online stores with cutting-edge features, secure payment systems, and user-friendly designs, ensuring a seamless shopping experience that helps boost sales and grow your brand.",
      },
      {
        title: "Content Management Systems",
        body: "Our CMS services provide a robust, user-friendly platform to effortlessly create, edit, and manage your website's content — whether a custom solution or a popular CMS like WordPress. You gain the flexibility to update content with ease and focus on delivering exceptional experiences to your audience.",
      },
      {
        title: "Search Engine Optimization",
        body: "Standing out in the digital landscape demands strategic visibility. Our SEO services improve your site's search engine ranking through keyword research, on-page optimization, quality content creation, and backlink strategies — higher rankings, more organic traffic, and business growth.",
      },
    ],
    relatedProjects: ["im-chat"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    tagline: "Your Success, Our Commitment.",
    summary:
      "Mobile app development services that create high-performing, user-friendly apps for both iOS and Android platforms.",
    icon: "/images/services/mobile-app-development.svg",
    hero: "/images/heroes/svc-mobile-app-development.webp",
    intro: [
      "With a strong portfolio of top-tier mobile app development services, we know how to turn our solutions into your business success. We specialize in cross-platform, responsive mobile apps, and excel in delivering captivating user interfaces and secure backends. Our team provides cutting-edge mobile app development services to diverse industries and clients, from large-scale organizations to startups.",
      "Our skilled developers create enterprise-focused mobile apps tailored to your business needs. By incorporating modern features like smart notifications and secure payment gateways, we ensure a strong digital presence and boost your customer engagement.",
    ],
    features: [
      {
        title: "iOS Development",
        body: "We create apps that run smoothly on iOS with polish and performance, from design to development and ongoing support. Our team ensures your app provides a first-class experience on every Apple device.",
      },
      {
        title: "Android Development",
        body: "We offer a complete solution for Android development, creating apps that work smoothly on all Android devices. From simple, friendly interfaces to strong features, we make sure your app is ready for the Google Play Store and support it to keep it running well.",
      },
      {
        title: "PWA Development",
        body: "We build Progressive Web Apps that install directly from the browser and work offline — app-like speed and reach without the app-store overhead, ideal when you need both web and mobile in one codebase.",
      },
      {
        title: "Cross-Platform App Development",
        body: "We develop apps that work seamlessly on both iOS and Android using advanced cross-platform technologies like Flutter and React Native. A single codebase ensures consistency while saving development time and costs — smooth, feature-rich applications that deliver excellent performance on all devices.",
      },
    ],
    relatedProjects: ["ginza-xiaoma", "im-chat", "gx-diary", "petpal", "tailorhive"],
  },
  {
    slug: "software-testing-as-a-service",
    title: "Software Testing as a Service",
    shortTitle: "Testing (TaaS)",
    tagline: "Our aim is to provide complete software solutions.",
    summary:
      "Comprehensive software testing as a service to ensure quality, reliability, and performance across all platforms and devices.",
    icon: "/images/services/software-testing.svg",
    hero: "/images/heroes/svc-software-testing.webp",
    intro: [
      "Software Testing as a Service (TaaS) is a budget-friendly solution to accelerate test execution with on-demand resources. TaaS enables outsourcing of various testing types essential in today's IT environment. SARA Tech provides TaaS for organizations aiming to ensure high-quality testing for applications that need extensive automation and fast test execution.",
      "We specialize in creating real-world testing environments to identify bugs in software products. With our TaaS offering, you can have a dedicated, trained QA team working on your project on-demand, using dynamic assets and sanitized test data. At SARA Tech, we ensure the best approach to meet your software quality requirements through relevant testing activities aligned with the SDLC, delivering optimal performance.",
    ],
    features: [
      {
        title: "Functional Testing",
        body: "Our Functional Testing service ensures that every feature of your software works exactly as it should. By simulating real user scenarios, we thoroughly test the system's behavior to identify and resolve issues before they impact your users — a smooth, reliable user experience.",
      },
      {
        title: "Compatibility Testing",
        body: "We ensure your software performs consistently across different environments, devices, browsers, and operating systems. We test for compatibility issues so your product reaches its full potential, providing a uniform and flawless experience for all users.",
      },
      {
        title: "Technical Testing",
        body: "We focus on the underlying aspects of your software: performance, load handling, and backend functionality. We work to uncover hidden issues that could affect stability or performance, ensuring your software remains robust and efficient under various conditions.",
      },
      {
        title: "Automation Testing",
        body: "Our Automation Testing service helps you save time and effort by automating repetitive testing processes. Advanced tools and automated test scripts allow for faster, more consistent testing cycles — improved efficiency and accuracy, so your software ships quickly with minimal risk.",
      },
      {
        title: "Security Testing",
        body: "We safeguard your software from potential threats and vulnerabilities. Thorough assessments identify weaknesses in your system, and proactive measures protect your data and sensitive information — helping you build trust with your users and maintain a strong defense against cyberattacks.",
      },
    ],
    relatedProjects: [],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
