export type EngagementModel = {
  title: string;
  body: string;
  points: string[];
};

export const engagementModels: EngagementModel[] = [
  {
    title: "Project-Based Delivery",
    body: "A fixed scope, a fixed timeline, a delivered product. Best for teams that know what they need and want a partner accountable for the outcome.",
    points: [
      "Discovery workshop and detailed quotation",
      "Dedicated project team and weekly demos",
      "Fixed milestones with transparent pricing",
    ],
  },
  {
    title: "Dedicated Team",
    body: "Our engineers embed into your workflow as an extended team — scaling up or down as your roadmap changes. Best for long-running product development.",
    points: [
      "Hand-picked developers, designers and QA",
      "Your process, your tools, our people",
      "Flexible capacity from 2 to 15+ members",
    ],
  },
  {
    title: "Testing & Quality On-Demand",
    body: "A trained QA team working on your project on demand — dynamic assets, sanitized test data, and automation aligned with your SDLC.",
    points: [
      "Functional, compatibility and security testing",
      "Automation pipeline setup and maintenance",
      "Pay only for the capacity you use",
    ],
  },
];

export type Industry = {
  name: string;
  body: string;
  proof: string | null;
};

export const industries: Industry[] = [
  {
    name: "E-commerce & Retail",
    body: "Marketplaces and storefronts with secure payments, real-time inventory and multi-region support.",
    proof: "ginza-xiaoma",
  },
  {
    name: "Customer Support",
    body: "Real-time chat and support operations platforms with admin panels and chat history.",
    proof: "im-chat",
  },
  {
    name: "Healthcare & Lifestyle",
    body: "Wellness, journaling and care apps that turn daily habits into insights people rely on.",
    proof: "gx-diary",
  },
  {
    name: "Pet Care",
    body: "Community-driven apps for pet owners — reminders, clinics on maps and social features.",
    proof: "petpal",
  },
  {
    name: "Local Services",
    body: "Location-based platforms connecting customers with nearby shops, ratings and live stock.",
    proof: "tailorhive",
  },
  {
    name: "Enterprise Systems",
    body: "Cloud migration, architecture modernization and DevOps enablement for established businesses.",
    proof: null,
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    body: "Discover innovative ideas and opportunities for your project. We align on goals, users and constraints before anything is designed.",
  },
  {
    number: "02",
    title: "Design",
    body: "Design tailored solutions that align with your goals and user expectations — prototypes you can react to, not documents you have to imagine.",
  },
  {
    number: "03",
    title: "Build",
    body: "Build those designs into robust and effective applications with clean architecture, automated testing and weekly demos.",
  },
  {
    number: "04",
    title: "Deliver",
    body: "Deliver results that exceed expectations and drive success — shipped, monitored, and continuously improved after launch.",
  },
] as const;

export const differentiators = [
  {
    icon: "/images/icons/real-time-activity.svg",
    title: "Real-Time Activity",
    body: "We provide instant updates to keep you informed and responsive to dynamic changes.",
  },
  {
    icon: "/images/icons/instant-deployment.svg",
    title: "Instant Deploy",
    body: "We ensure rapid deployment to get your solutions up and running quickly.",
  },
  {
    icon: "/images/icons/easy-integration.svg",
    title: "Easy Integration",
    body: "We offer easy integration to streamline the connection between your systems and applications.",
  },
  {
    icon: "/images/icons/cutting-edge-technology.svg",
    title: "Cutting-Edge Technology",
    body: "Leveraging cutting-edge technology to deliver innovative and high-performance solutions.",
  },
] as const;

export const values = [
  {
    number: "01",
    title: "Be Passionate",
    body: "We believe that passion fuels innovation and excellence. Our team is deeply committed to what we do, approaching every project with enthusiasm and a desire to create meaningful solutions. This passion drives us to deliver outstanding results for our clients and stay ahead in the fast-paced world of technology.",
  },
  {
    number: "02",
    title: "Embrace Learning",
    body: "Continuous learning is key to staying relevant in an ever-evolving industry. We foster a culture of curiosity, where every challenge is an opportunity to learn and grow. By embracing new technologies and methodologies, our team remains at the cutting edge.",
  },
  {
    number: "03",
    title: "Embrace Challenge",
    body: "Challenges are what push us to excel. We see obstacles as opportunities to innovate and create smarter, better solutions. By embracing tough problems and finding creative ways to solve them, we help our clients thrive in competitive markets.",
  },
  {
    number: "04",
    title: "Serve the Planet",
    body: "We are dedicated to making a positive impact through sustainable practices and responsible innovation. By reducing our carbon footprint and supporting environmental projects, we aim to create technology that benefits both businesses and the planet.",
  },
] as const;

export const mission = {
  title: "Our Mission",
  body: "Empower businesses with innovative, reliable, and scalable technology solutions, driving their success in a fast-evolving digital world.",
  icon: "/images/icons/mission.svg",
};

export const vision = {
  title: "Our Vision",
  body: "To lead in IT innovation and deliver impactful solutions that shape the future of technology and empower businesses.",
  icon: "/images/icons/vision.svg",
};

export const aboutIntro = [
  "Welcome to SARA Tech, a dynamic and innovation-driven company committed to transforming ideas into impactful technology solutions. We specialize in providing a wide array of services, including native mobile app development for Android and iOS, web development, software solutions, and digital marketing. Our team consists of seasoned professionals with extensive expertise across various platforms, ensuring that we deliver high-quality, tailor-made solutions to meet the unique needs of our clients.",
  "At SARA Tech, we believe that technology has the power to revolutionize businesses. Whether you are a startup, small business, or large enterprise, we are here to help you harness this power to achieve your goals. We pride ourselves on our client-focused approach, working closely with each of our partners to understand their challenges and create innovative solutions that drive success.",
  "Though we are a young company, our commitment to excellence and our passion for technology set us apart in the IT industry. Based in Bangladesh, SARA Tech is dedicated to staying ahead of the curve, constantly evolving with the latest technological advancements to deliver cutting-edge solutions that make a real difference.",
  "Join us on our journey as we continue to push the boundaries of what's possible in the world of technology.",
] as const;
