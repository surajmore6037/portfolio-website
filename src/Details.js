// Enter all your detials in this file
// Logo images
import logogradient from "./assets/logo.svg";
import logo from "./assets/logo2.svg";
// Profile Image
import profile from "./assets/portfoli-photo.png";
// Tech stack images
import html from "./assets/techstack/html.png";
import css from "./assets/techstack/css.png";
import sass from "./assets/techstack/sass.png";
import js from "./assets/techstack/js.png";
import react from "./assets/techstack/react.png";
import redux from "./assets/techstack/redux.png";
import tailwind from "./assets/techstack/tailwind.png";
import bootstrap from "./assets/techstack/bootstrap.png";
import vscode from "./assets/techstack/vscode.png";
import github from "./assets/techstack/github.png";
import git from "./assets/techstack/git.png";
import npm from "./assets/techstack/npm.png";
import postman from "./assets/techstack/postman.png";
import figma from "./assets/techstack/figma.png";
// Porject Images
import projectImage1 from "./assets/projects/project1.jpg";
import projectImage2 from "./assets/projects/project2.jpg";
import projectImage3 from "./assets/projects/project3.jpg";
import projectImage4 from "./assets/projects/project4.jpg";
import projectImage5 from "./assets/projects/project5.jpg";
import projectImage6 from "./assets/projects/project6.jpg";

// Logos
export const logos = {
  logogradient: logogradient,
  logo: logo,
};

// Enter your Personal Details here
export const personalDetails = {
  name: "Suraj More",
  tagline: "Engineer | python Backend Developer | Web Developer",
  img: profile,
  about: `
I am an engineer with a strong foundation in computer science and a master’s degree in data science. 
I enjoy building clean, functional web applications and continuously improving my technical skills.

Beyond technology, I have a deep interest in psychology and human behavior, especially how early life 
experiences shape adult personality, discipline, and relationships. This perspective helps me think 
more deeply about users, design, and real-world impact.

I am currently focused on strengthening my fundamentals, building meaningful projects, and preparing 
myself for opportunities where I can combine logic, creativity, and empathy.
  `,
};

// Enter your Social Media URLs here
export const socialMediaUrl = {
  linkdein: "https://www.linkedin.com/in/suraj-more-832ba13a5/",
  github: "https://github.com/surajmore6037",
};

// Enter your Work Experience here
export const workDetails = [
  {
    Position: "python backend developer",
    Company: `cognizant`,
    Location: "pune",
    Type: "Full Time",
    Duration: "may 2023 - current",
  }
];

// Enter your Education Details here
export const eduDetails = [
  {
    Position: "Frontend Development",
    Company: "Udemy, YouTube, Google, Medium",
    Location: "Online",
    Type: "Full Time",
    Duration: "Jan 2022 - Present",
  },
  {
    Position: "Bachelor in information science and engineering",
    Company: `SDM College of Engineering and Technology dharwad`,
    Location: "Bengaluru",
    Type: "Full Time",
    Duration: "Aug 2021 - may 2024",
  },
];

// Tech Stack and Tools
export const techStackDetails = {
  html: html,
  css: css,
  js: js,
  react: react,
  redux: redux,
  sass: sass,
  tailwind: tailwind,
  bootstrap: bootstrap,
  vscode: vscode,
  postman: postman,
  npm: npm,
  git: git,
  github: github,
  figma: figma,
};

// Enter your Project Details here
export const projectDetails = [
  {
    title: "FastAPI JWT Authentication",
    image: projectImage1,
    description: `Built a learning-focused backend API using Python and FastAPI to understand secure REST API design. Implemented JWT-based authentication, user registration and login flows, role-based access control, and PostgreSQL database integration. Focused on clean architecture, API security, and backend best practices.`,
    techstack: "python, FastAPI, PostgreSQL, JWT",
    previewLink: "https://google.com",
    githubLink: "https://github.com",
  },
  {
    title: "Web-Scraping-Project",
    image: projectImage2,
    description: `A Python script demonstrating automated web scraping of product pricing data from a sample e-commerce page using BeautifulSoup and Requests. This project extracts relevant fields such as product name and price, and serves as a foundation for building more advanced data collection and analysis pipelines.`,
    techstack: "python webscrapping, BeautifulSoup, Requests",
    previewLink: "https://google.com",
    githubLink: "https://github.com/surajmore6037/Web-Scraping-Project",
  },
  {
    title: "FastAPI application with Oauth2 login using JWT",
    image: projectImage3,
    description: `A demonstration of user authentication in FastAPI using OAuth2 with JWT (JSON Web Tokens). This project shows how to implement secure login, token generation, and protected routes using FastAPI’s built-in OAuth2 support. It’s a practical reference for building token-based auth flows in Python backend applications.`,
    techstack: "python, FastAPI, OAuth2, JWT, dockerfiles",
    previewLink: "https://google.com",
    githubLink: "https://github.com/surajmore6037/fastapi-oauth-jwt",
  },
  {
    title: "WebScraping",
    image: projectImage4,
    description: `A Python web scraping example using BeautifulSoup and Pandas that demonstrates extracting structured data from HTML and organizing it into a DataFrame for analysis. This project showcases core concepts of parsing web content, navigating HTML tags, and converting scraped data into tabular form suitable for further processing, visualization`,
    techstack: "python, webscrapping, BeautifulSoup, Pandas",
    previewLink: "https://google.com",
    githubLink: "https://github.com/surajmore6037/WebScraping",
  }
];

// Enter your Contact Details here
export const contactDetails = {
  email: "surajmore9158@gmail.com",
  phone: "+91 8625912603",
};
