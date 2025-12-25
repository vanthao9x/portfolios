import {
  java,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  nextjs,
  nestjs,
  mysql,
  mongodb,
  laravel,
  git,
  docker,
  openStore,
  OUlogo,
  hackathon,
  tomodev,
  devplus,
  greenVision,
  f4,
  noneImgPlaceholder,
  realEstate,
  f4Img,
  githubFinder,
  happyMindsImg,
  OpenUImg,
  portfolioImg,
  doitImg,
  floralens,
  JavaScriptBasic,
  RWDesign,
  user_placeholder,
  mrHai,
  normal,
  elegance,
  nhat_kathon,
  Ocar_Tank,
  gmail,
  linkedin,
  skype,
  github,
} from "../assets";

interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
  imageUrl: string;
  urlCertificate: string;
}

type CardDataType = {
  id: number;
  url: string;
};
export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "experience",
    title: "Experiences",
  },
  {
    id: "tech",
    title: "Tech",
  },
  {
    id: "project",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const socialLinks = [
  {
    icon: gmail,
    email: "nhat.nguyenvan25@student.passerellesnumeriques.org",
    alert: "Gmail",
  },
  {
    icon: skype,
    link: "https://join.skype.com/invite/qFh6FEpu4rEI",
    alert: "Skype",
  },
  {
    icon: linkedin,
    link: "https://www.linkedin.com/in/nhat-nguyen-van-tuong/",
    alert: "LinkedIn",
  },
  {
    icon: github,
    link: "https://github.com/tuongnhatnguyenvan",
    alert: "Github",
  },
];

const cardData: CardDataType[] = [
  {
    id: 1,
    url: Ocar_Tank,
  },
  {
    id: 2,
    url: nhat_kathon,
  },
  {
    id: 3,
    url: elegance,
  },
  {
    id: 4,
    url: normal,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Laravel",
    icon: laravel,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Next JS",
    icon: nextjs,
  },
  {
    name: "Nest JS",
    icon: nestjs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "MySQL",
    icon: mysql,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Frontend Developer: HTML, CSS, JavaScript",
    company_name: "Project at PNV Organization - F4",
    icon: f4,
    iconBg: "#E6DEDD",
    date: "August 2023 - November 2023",
    points: [
      "Developing a shoe e-commerce website called F4 with main features like CRUD and MoMo payment.",
      "Building a responsive website using HTML, CSS, JavaScript, Bootstrap.",
      "Creating APIs with JSONServer to handle product data and user actions.",
      "Using Axios to manage API calls and connect the front-end with back-end services.",
      "Implementing email functionality with Nodemailer for order confirmations and notifications.",
      "Integrating MoMo payment gateway to process transactions on the website.",
    ],
  },
  {
    title: "Fullstack Express.js Developer",
    company_name: "Youth On! Hackathon 2023 - HappyMinds",
    icon: hackathon,
    iconBg: "#0369A1",
    date: "2 weeks - November 2023",
    points: [
      "Developing web applications using Express.js, MongoDB, and related technologies.",
      "Collaborating with team members to create web applications that effectively improve users' mental health.",
      "Applying the MVC architecture for efficient project development.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Using Handlebars for templating and Axios for API integration.",
    ],
  },
  {
    title: "PHP-Laravel Developer",
    company_name: "Project at PNV Organization - OpenStore",
    icon: openStore,
    iconBg: "#F5F5F5",
    date: "February 2024 - March 2024",
    points: [
      "Developing an e-commerce website called OPEN-STORE for fashion products using PHP Laravel, MySQL, and the MVC architecture.",
      "Building APIs for the Admin panel to manage products, users, and orders.",
      "Creating a wishlist feature for users to save their favorite items.",
      "Integrating MoMo payment gateway to process transactions on the website.",
    ],
  },
  {
    title: "React.js + NestJs Developer",
    company_name: "Project at PNV Organization - OpenU",
    icon: OUlogo,
    iconBg: "#383E56",
    date: "January 2024 - June 2024",
    points: [
      "Building the OpenU social media platform using React.js, NestJs, MongoDB, MySQL, and other related technologies.",
      "Developing RESTful APIs using NestJs and TypeScript for the backend functionality.",
      "Collaborating with team members to design the database system for both SQL and NoSQL.",
      "Designing the application interface using Figma, ensuring an intuitive user experience.",
      "Creating database schemas with TypeORM to manage relational data.",
      "Working with the team to apply Agile Scrum methodologies for efficient project development and collaboration.",
    ],
  },
  {
    title: "Next.js Developer Intern",
    company_name: "TOMODEV - Circular",
    icon: tomodev,
    iconBg: "#F5F5F5",
    date: "June 2024 - September 2024",
    points: [
      "Developing UI for multiple pages of the Circular web application using TypeScript and CSS Modules to create a consistent and user-friendly experience.",
      "Handling data from backend APIs via HTTPS, ensuring secure and efficient data communication.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Additionally, participating in three additional projects with a role similar to a Business Analyst (BA), gaining insights into system design's importance in software development.",
    ],
  },
  {
    title: "Gemini AI | Fullstack Developer",
    company_name: "Project at DevPlus company - FloraLens",
    icon: devplus,
    iconBg: "#F5F5F5",
    date: "2 weeks - December 2024",
    points: [
      "Integrating the Gemini service into the website to enable AI-powered functionality.",
      "Handling context-caching to ensure queries follow a consistent topic flow.",
      "Displaying responses from Gemini AI in a clear and readable markdown format.",
      "In this project, I used Tailwind CSS, React with TypeScript, and Next.js to build the user interface.",
      "For authentication, I implemented login and logout features using NextAuth, allowing users to sign in with Google or GitHub.",
    ],
  },
  {
    title: "Mobile Developer",
    company_name: "Project at PNV Organization - GreenVision",
    icon: greenVision,
    iconBg: "#3CC18E",
    date: "November 2024 - Present",
    points: [
      "Developing the GreenVision app, a companion application for plant caregivers that uses AI to identify plants and provide personalized care schedules.",
      "Using technologies such as React Native, NestJs, MongoDB, ML Kit, and Pl@ntNet API to create a personalized plant care experience.",
      "Designing the app's user interface with Figma, ensuring it is intuitive and user-friendly.",
      "Applying Agile Scrum methodology in our team to enhance collaboration and ensure efficient project development.",
    ],
  },
];

const testimonials = [
  {
    testimonial: [
      "Nhật's strong sense of responsibility and eagerness to learn enabled him to complete all tasks successfully.",
      "His teamwork skills are outstanding, consistently collaborating effectively with other team members.",
      "This has been a successful internship, promising significant growth for Nhật in the future.",
    ],
    name: "Mr. Vidic",
    designation: "BO",
    company: "TOMODEV",
    companyUrl: "https://tomodev.vn/",
    image: user_placeholder,
  },
  {
    testimonial: [
      "Tuong Nhat is doing well in both daily life and studies. He is dedicated to expanding his knowledge in IT, English, and soft skills.",
      "His consistent effort and willingness to embrace diverse experiences make him a promising individual ready to take on new challenges and achieve remarkable growth.",
    ],
    name: "Mr. Hải",
    designation: "Teacher",
    company: "PNV",
    companyUrl: "https://www.passerellesnumeriques.org/",
    image: mrHai,
  },
];

const projects = [
  {
    name: "Cafe_Management",
    description:
      "This project is an application that enables cafe owners to manage their cafes efficiently, including table reservations, drink orders, payments, inventory, and more. It provides a convenient and effective solution for cafe owners.",
    tags: [
      {
        name: "java",
        color: "blue-text-gradient",
      },
      {
        name: "swing",
        color: "green-text-gradient",
      },
      {
        name: "mysql",
        color: "pink-text-gradient",
      },
    ],
    image: noneImgPlaceholder,
    source_code_link:
      "https://github.com/tuongnhatnguyenvan/Java-Quan_Ly_Cafe.git",
  },
  {
    name: "F4 Shoe e-commerce",
    description:
      "F4 is a shoe e-commerce website offering CRUD features, MoMo payment integration, responsive design, API handling API handling with JSONServer and Axios, and email notifications for a seamless user experience.",
    tags: [
      {
        name: "html css js",
        color: "blue-text-gradient",
      },
      {
        name: "bootstrap",
        color: "green-text-gradient",
      },
      {
        name: "responsive",
        color: "pink-text-gradient",
      },
      {
        name: "axios",
        color: "orange-text-gradient",
      },
      {
        name: "JSONServer",
        color: "text-yellow-500",
      },
    ],
    image: f4Img,
    source_code_link: "https://github.com/tuongnhatnguyenvan/Shoe-shop.git",
  },
  {
    name: "HappyMinds",
    description:
      "A web app built with Express.js and MongoDB to improve mental health by suggesting personalized exercises, featuring responsive design, MVC architecture, and using Handlebars for templating, Axios for API integration",
    tags: [
      {
        name: "express.js",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "handlebars",
        color: "pink-text-gradient",
      },
      {
        name: "mvc",
        color: "orange-text-gradient",
      },
    ],
    image: happyMindsImg,
    source_code_link: "https://github.com/NhatNguyen1502/HappyMinds.git",
  },
  {
    name: "GitHub Finder",
    description:
      "A web app built with React.js and HTML CSS Javascript to search for GitHub users and display their repositories. Applying knowledge about hooks in ReactJS. It includes features like responsive design, API integration, and a user-friendly interface.",
    tags: [
      {
        name: "html css js",
        color: "blue-text-gradient",
      },
      {
        name: "react",
        color: "green-text-gradient",
      },
      {
        name: "responsive",
        color: "pink-text-gradient",
      },
      {
        name: "axios",
        color: "orange-text-gradient",
      },
    ],
    image: githubFinder,
    source_code_link:
      "https://github.com/ReactJs-Pro-TuongNhat/Github-Finder-Tuong-Nhat.git",
  },
  {
    name: "OpenStore",
    description:
      "Developed OPEN-STORE, a clothing e-commerce website using PHP Laravel and MySQL, featuring core functionalities like CRUD operations, a shopping cart, wishlist, and payment integration with MoMo, all built with the MVC architecture for scalability.",
    tags: [
      {
        name: "php",
        color: "blue-text-gradient",
      },
      {
        name: "laravel",
        color: "green-text-gradient",
      },
      {
        name: "balade",
        color: "pink-text-gradient",
      },
      {
        name: "mvc",
        color: "orange-text-gradient",
      },
      {
        name: "mysql",
        color: "text-yellow-500",
      },
    ],
    image: noneImgPlaceholder,
    source_code_link: "https://github.com/NhatNguyen1502/Open-Store.git",
  },
  {
    name: "OpenU",
    description:
      "Building the OpenU social media platform with React.js, NestJs, MongoDB, and MySQL. Developing RESTful APIs with NestJs and TypeScript, designing databases for SQL/NoSQL. Managing data with TypeORM and applying Agile Scrum for efficiency.",
    tags: [
      {
        name: "typescript",
        color: "blue-text-gradient",
      },
      {
        name: "nestjs",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
      {
        name: "mysql",
        color: "orange-text-gradient",
      },
    ],
    image: OpenUImg,
    source_code_link: "https://github.com/NhatNguyen1502/open-universe-be.git",
  },
  {
    name: "3D Portfolio",
    description:
      "A portfolio website built with React.js, Tailwind CSS, Framer Motion, and Three.js. It showcases my skills, projects, and contact information, featuring interactive 3D objects, smooth animations, and a fully responsive design.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
      {
        name: "framer-motion",
        color: "pink-text-gradient",
      },
      {
        name: "threejs",
        color: "orange-text-gradient",
      },
    ],
    image: portfolioImg,
    source_code_link:
      "https://github.com/tuongnhatnguyenvan/my_portfolio_web.git",
  },
  {
    name: "Do it app",
    description:
      "Do it is a mobile app that allows users to manage their tasks in a simple and organized way. Built with Google's libraries, it provides basic CRUD functionalities through a clean, user-friendly interface for optimal performance.",
    tags: [
      {
        name: "mobile",
        color: "blue-text-gradient",
      },
      {
        name: "java",
        color: "green-text-gradient",
      },
      {
        name: "android",
        color: "pink-text-gradient",
      },
    ],
    image: doitImg,
    source_code_link: "https://github.com/tuongnhatnguyenvan/do_it_app.git",
  },
  {
    name: "Floralens - AI",
    description:
      "A web app using Tailwind CSS, React, TypeScript, and Next.js. It integrates Gemini for AI-powered queries, supports context-caching, displays markdown-formatted responses, and uses NextAuth for Google and GitHub login.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
      {
        name: "NextAuth",
        color: "pink-text-gradient",
      },
      {
        name: "Gemini-AI",
        color: "orange-text-gradient",
      },
    ],
    image: floralens,
    source_code_link:
      "https://github.com/quyenduc26/DevPlus-Gemini-Project.git",
  },
  {
    name: "Real-Estate app",
    description:
      "Build a full-stack Real Estate application with React Native, featuring Google authentication, dynamic property listings, and user profiles. Designed with modern tools like Expo SDK 52, Appwrite, and TypeScript for a seamless and scalable experience.",
    tags: [
      {
        name: "react native",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
      {
        name: "appwrite",
        color: "pink-text-gradient",
      },
      {
        name: "expo",
        color: "orange-text-gradient",
      },
      {
        name: "nativewind",
        color: "text-yellow-500",
      },
      {
        name: "typescript",
        color: "text-purple-500",
      },
    ],
    image: realEstate,
    source_code_link: "https://github.com/tuongnhatnguyenvan/Real-Estate.git",
  },
];

const certificates: Certificate[] = [
  {
    id: "1",
    name: "Meta Front-End Developer",
    issuer: "Meta",
    date: "April 2024",
    imageUrl:
      "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~9UHDYS66AKCW/CERTIFICATE_LANDING_PAGE~9UHDYS66AKCW.jpeg",
    urlCertificate:
      "https://coursera.org/share/e306ed420899d58723b92844a390e2f7",
  },
  {
    id: "2",
    name: "Meta Back-End Developer",
    issuer: "Meta",
    date: "May 2024",
    imageUrl:
      "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~2GPQUQKS6PMJ/CERTIFICATE_LANDING_PAGE~2GPQUQKS6PMJ.jpeg",
    urlCertificate:
      "https://coursera.org/share/2568d8439204946f1f2eb158789be8d7",
  },
  {
    id: "5",
    name: "Fundamentals of Java Programming",
    issuer: "Board Infinity",
    date: "May 2024",
    imageUrl:
      "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~L4V2KRJF78B2/CERTIFICATE_LANDING_PAGE~L4V2KRJF78B2.jpeg",
    urlCertificate:
      "https://coursera.org/share/6effe749b4b0f3f26eb5337976c0b98b",
  },
  {
    id: "3",
    name: "Mastering Laravel Framework and PHP",
    issuer: "Board Infinity",
    date: "March 2024",
    imageUrl:
      "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~55LLC4WY2FZJ/CERTIFICATE_LANDING_PAGE~55LLC4WY2FZJ.jpeg",
    urlCertificate:
      "https://coursera.org/share/2a98af715682de82456ae95a6e755f87",
  },
  {
    id: "4",
    name: "Introduction to Git and GitHub",
    issuer: "Google",
    date: "April 2024",
    imageUrl:
      "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~6Q78NQHH888W/CERTIFICATE_LANDING_PAGE~6Q78NQHH888W.jpeg",
    urlCertificate:
      "https://coursera.org/share/a91fe0b775b9b9cc160a85c306f426d4",
  },
  {
    id: "6",
    name: "JavaScript Basic",
    issuer: "F8 Fullstack",
    date: "November 2023",
    imageUrl: JavaScriptBasic,
    urlCertificate: "https://fullstack.edu.vn/cert/gk5sl",
  },
  {
    id: "7",
    name: "Responsive Web Design",
    issuer: "F8 Fullstack",
    date: "October 2023",
    imageUrl: RWDesign,
    urlCertificate: "https://fullstack.edu.vn/cert/bfw8y",
  },
];

export {
  technologies,
  experiences,
  testimonials,
  projects,
  certificates,
  socialLinks,
  cardData,
};
export type { Certificate, CardDataType };
