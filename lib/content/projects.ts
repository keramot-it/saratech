export type Project = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  country: string;
  countryCode: string;
  teamSize: string;
  timeline: string;
  platforms: string[];
  stack: string[];
  thumbnail: string;
  about: string[];
  challenge: string[];
  outcome: string[];
  screenshots: string[];
  relatedServices: string[];
};

export const projects: Project[] = [
  {
    slug: "ginza-xiaoma",
    name: "Ginza Xiaoma",
    category: "E-commerce Apps",
    tagline: "An app developed to make retail business easy.",
    country: "Japan",
    countryCode: "JP",
    teamSize: "3 Team Members",
    timeline: "Feb 2024 – Sept 2024",
    platforms: ["Android", "iOS"],
    stack: ["Flutter", "RESTful API"],
    thumbnail: "/images/thumbnails/ginza-xiaoma.svg",
    about: [
      "Ginza Xiaoma is an innovative e-commerce platform available on iOS and Android. Built using Flutter, it provides a seamless cross-platform experience for both iOS and Android users. It leverages a RESTful API to fetch, create, update, and manage data from the server in real time.",
      "The app focuses on the resale of premium used products, offering users a marketplace to buy and sell high-quality, second-hand goods. Operating across 4 countries/regions, Ginza Xiaoma connects buyers and sellers in a streamlined, secure environment, making it a go-to app for those looking to purchase or resell premium products.",
    ],
    challenge: [
      "One of the primary challenges was building a robust platform that supports the resale of premium used products, while ensuring scalability across 4 different countries/regions. The app needed to handle varying market regulations and provide a consistent user experience across multiple regions. Additionally, establishing trust between buyers and sellers in the second-hand market was critical.",
    ],
    outcome: [
      "Ginza Xiaoma has successfully created a seamless platform for reselling premium used products, making it accessible in 4 countries/regions. The app delivers a user-friendly experience where both buyers and sellers can engage in secure transactions. Its focus on high-quality second-hand products sets it apart in the e-commerce space, providing a trusted platform for premium resale across multiple regions.",
    ],
    screenshots: [
      "/images/projects/ginza-xiaoma/01.webp",
      "/images/projects/ginza-xiaoma/02.webp",
      "/images/projects/ginza-xiaoma/03.webp",
      "/images/projects/ginza-xiaoma/04.webp",
      "/images/projects/ginza-xiaoma/05.webp",
      "/images/projects/ginza-xiaoma/06.webp",
    ],
    relatedServices: ["mobile-app-development", "digital-product-design"],
  },
  {
    slug: "im-chat",
    name: "IM Chat",
    category: "Live Customer Assistance",
    tagline: "An app designed for seamless real-time customer support.",
    country: "Japan",
    countryCode: "JP",
    teamSize: "5 Team Members",
    timeline: "Apr 2024 – Sept 2024",
    platforms: ["Web", "Android", "iOS"],
    stack: ["Flutter", "Socket", "Express", "Next.js", "React"],
    thumbnail: "/images/thumbnails/im-chat.svg",
    about: [
      "The IM Chat system is a live chat support solution developed for web, iOS, and Android platforms using Flutter, with Socket and Express powering the backend. It provides seamless real-time communication between customers and support teams, helping businesses offer instant assistance.",
      "The system is complemented by a feature-rich admin panel, built with Next.js and React.js, that allows support teams to manage user queries and track chat history effectively. RESTful services are integrated to handle additional functionalities across platforms.",
    ],
    challenge: [
      "The main challenge was to ensure seamless integration of real-time communication across multiple platforms (web, iOS, and Android), while building a responsive and intuitive admin panel for managing customer interactions. Balancing real-time performance with efficient RESTful services and maintaining a smooth user experience across all devices was a key hurdle.",
    ],
    outcome: [
      "The IM Chat system delivers a comprehensive and efficient solution for real-time customer support. With multi-platform support, an intuitive admin panel, and features like chat history and user tracking, businesses can now manage customer queries more effectively. The integration of Socket for live updates ensures instant communication, improving customer satisfaction and support team productivity.",
    ],
    screenshots: [
      "/images/projects/im-chat/01.webp",
      "/images/projects/im-chat/02.webp",
      "/images/projects/im-chat/03.webp",
      "/images/projects/im-chat/04.webp",
      "/images/projects/im-chat/05.webp",
      "/images/projects/im-chat/06.webp",
    ],
    relatedServices: ["web-app-development", "cloud-devops", "mobile-app-development"],
  },
  {
    slug: "gx-diary",
    name: "GX Diary",
    category: "Daily Reflection Apps",
    tagline: "An app developed to do daily task and journal easy.",
    country: "Japan",
    countryCode: "JP",
    teamSize: "2 Team Members",
    timeline: "Nov 2023 – Feb 2024",
    platforms: ["Android", "iOS"],
    stack: ["Flutter", "Firebase"],
    thumbnail: "/images/thumbnails/gx-diary.svg",
    about: [
      "GX Diary is a powerful journal and to-do list app available on iOS and Android, built using Flutter with Firebase as the backend. It allows users to not only document their daily tasks but also track their moods over time. With features that let users update their emotions and monitor patterns on a weekly, monthly, or custom time frame, GX Diary provides an extraordinary journaling experience. Customizable notifications help users stay on top of important tasks.",
    ],
    challenge: [
      "The biggest challenge in creating GX Diary was integrating mood tracking in a way that feels natural and useful to users. Designing a system that allows seamless mood updates and presents the data in an insightful way over different time periods required careful planning. Balancing the diary and to-do list functions while ensuring that customizable notifications for tasks were user-friendly was also a major challenge.",
    ],
    outcome: [
      "GX Diary successfully delivers an intuitive and feature-rich journaling experience. Users can easily update and track their moods, gaining insight into their emotional trends over various time frames. The app's to-do list functionality combined with customizable notifications for important tasks has made it an indispensable tool for users, helping them manage both their tasks and mental well-being.",
    ],
    screenshots: [
      "/images/projects/gx-diary/01.webp",
      "/images/projects/gx-diary/02.webp",
      "/images/projects/gx-diary/03.webp",
      "/images/projects/gx-diary/04.webp",
      "/images/projects/gx-diary/05.webp",
    ],
    relatedServices: ["mobile-app-development", "digital-product-design"],
  },
  {
    slug: "petpal",
    name: "PetPal",
    category: "Pet Care Reminders",
    tagline: "An app developed to make pet parents life easy.",
    country: "Bangladesh",
    countryCode: "BD",
    teamSize: "2 Team Members",
    timeline: "June 2023 – Sept 2023",
    platforms: ["Android", "iOS"],
    stack: ["Flutter", "Firebase"],
    thumbnail: "/images/thumbnails/petpal.svg",
    about: [
      "PetPal is a versatile pet management app available on iOS and Android, developed using Flutter and Firebase. It enables users to create multiple pet profiles, manage daily tasks, and keep track of vital aspects like medical treatments, vaccinations, food schedules, and grooming. The app also shows nearby clinics, pet shops, food shops, and pet hostels on a map, allowing users to navigate to these locations easily. Additionally, PetPal offers a social platform where pet parents can blog, connect with others, and share their experiences.",
    ],
    challenge: [
      "The main challenge was ensuring a smooth and intuitive user experience for managing multiple pet profiles, while integrating real-time notifications for important reminders like medical treatments and grooming. Another significant hurdle was creating a feature that allowed pet owners to prioritize pets on the homepage, while maintaining efficient data synchronization across iOS and Android platforms using Firebase.",
    ],
    outcome: [
      "Despite the challenges, PetPal successfully delivers a powerful and user-friendly solution that simplifies pet care. With features like pet prioritization, automated reminders, and access to online vet consultations, the app has become an invaluable tool for pet owners. It also fosters community engagement through its social media-like blogging feature, allowing pet parents to share advice, experiences, and stories with others.",
    ],
    screenshots: [
      "/images/projects/petpal/01.webp",
      "/images/projects/petpal/02.webp",
      "/images/projects/petpal/03.webp",
      "/images/projects/petpal/04.webp",
      "/images/projects/petpal/05.webp",
    ],
    relatedServices: ["mobile-app-development", "digital-product-design"],
  },
  {
    slug: "tailorhive",
    name: "Tailorhive",
    category: "Retail Review Platforms",
    tagline: "An app designed to simplify business to shopkeepers life easy.",
    country: "Africa",
    countryCode: "AF",
    teamSize: "3 Team Members",
    timeline: "July 2024 – Oct 2024",
    platforms: ["Android", "iOS"],
    stack: ["Flutter", "Firebase"],
    thumbnail: "/images/thumbnails/tailorhive.svg",
    about: [
      "Tailorhive is an innovative app available on iOS and Android, built using Flutter with Firebase as the backend. It helps users discover nearby registered tailor shops, view their ratings, inventory, and stock in real-time. Designed for both customers and shopkeepers, Tailorhive also allows shopkeepers to list their businesses, manage inventories, and handle multiple shops under a single ownership, making it a comprehensive solution for both parties.",
    ],
    challenge: [
      "One of the main challenges was integrating location-based services to accurately display nearby shops, while ensuring that real-time inventory and stock updates were reliable. Another challenge was creating a seamless experience for shopkeepers to manage multiple shops under one account, ensuring ease of use and efficiency for business owners.",
    ],
    outcome: [
      "Tailorhive successfully bridges the gap between customers and tailors, providing an easy-to-use platform for discovering local businesses and reviewing shop details. The app empowers shopkeepers to efficiently manage their businesses, even with multiple locations, while providing customers with an accessible way to explore tailor services and make informed decisions based on ratings and stock availability.",
    ],
    screenshots: [
      "/images/projects/tailorhive/01.webp",
      "/images/projects/tailorhive/02.webp",
      "/images/projects/tailorhive/03.webp",
      "/images/projects/tailorhive/04.webp",
      "/images/projects/tailorhive/05.webp",
      "/images/projects/tailorhive/06.webp",
      "/images/projects/tailorhive/07.webp",
    ],
    relatedServices: ["mobile-app-development", "digital-product-design"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
