// Entry point for the portfolio. index.html loads the compiled js/main.js as a module,
// so every other module is imported from here and nothing lives on the global scope.
import { projects } from "./data/projects.ts";
import { renderBackgroundDots } from "./ui/dots.ts";
import { renderProjectCards } from "./ui/project-card.ts";

const dotsContainer = document.querySelector<HTMLElement>("[data-background-dots]");

if (dotsContainer) {
  renderBackgroundDots(dotsContainer);
}

const projectList = document.querySelector<HTMLElement>("[data-project-list]");
const projectTemplate = document.querySelector<HTMLTemplateElement>("#project-card-template");

if (projectList && projectTemplate) {
  renderProjectCards(projectList, projectTemplate, projects);
}
