import type { Project } from "../types.ts";

// Listed in the order the courses were taken. Each teaser is 15–20 words, as the brief requires.
export const projects: Project[] = [
  {
    course: "Cross Course Project",
    title: "Rainy Days",
    teaser:
      "A responsive online shop for outdoor jackets, built from my own Figma design with plain HTML and CSS.",
    image: {
      src: "./images/projects/rainy-days.jpg",
      alt: "Front page of the Rainy Days shop, with a hiker on a mountain and the jacket collection below",
    },
    repoUrl: "https://github.com/Soreng95/html-css-emil-soreng",
    liveUrl: "https://soreng95.github.io/html-css-emil-soreng/",
  },
  {
    course: "JavaScript 1",
    title: "Rainy Days Shop",
    teaser:
      "The Rainy Days shop rebuilt with vanilla JavaScript and the Noroff API, with filtering, search, cart and checkout.",
    image: {
      src: "./images/projects/javascript-1.jpg",
      alt: "Product list of the Rainy Days shop with filters for gender, colour and product type",
    },
    repoUrl: "https://github.com/Soreng95/javascript1-course",
    liveUrl: "https://soreng95.github.io/javascript1-course/",
  },
  {
    course: "Semester Project 1",
    title: "Community Science Museum",
    teaser:
      "A responsive website for a hands-on science museum in Oslo, with exhibitions, events and a booking form.",
    image: {
      src: "./images/projects/semester-project-1.jpg",
      alt: "Front page of the Community Science Museum with the heading Explore together",
    },
    repoUrl: "https://github.com/Soreng95/semester_project",
    liveUrl: "https://soreng95.github.io/semester_project/",
  },
];
