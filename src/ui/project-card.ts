import type { Project } from "../types.ts";

// Finds an element inside the card template, and fails loudly if the markup and the code
// have drifted apart, instead of rendering a half-empty card
function requireElement<T extends Element>(parent: ParentNode, selector: string): T {
  const element = parent.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Project card template is missing ${selector}`);
  }

  return element;
}

function fillCard(card: DocumentFragment, project: Project): void {
  const image = requireElement<HTMLImageElement>(card, "[data-project-image]");
  image.src = project.image.src;
  image.alt = project.image.alt;

  requireElement<HTMLElement>(card, "[data-project-course]").textContent = project.course;
  requireElement<HTMLElement>(card, "[data-project-title]").textContent = project.title;
  requireElement<HTMLElement>(card, "[data-project-teaser]").textContent = project.teaser;

  const repoLink = requireElement<HTMLAnchorElement>(card, "[data-project-repo]");
  repoLink.href = project.repoUrl;
  // "Code" and "Live" alone are ambiguous to screen readers when there are three cards, so
  // the label names the project while still starting with the visible word
  repoLink.setAttribute("aria-label", `Code for ${project.title}`);

  const liveLink = requireElement<HTMLAnchorElement>(card, "[data-project-live]");
  liveLink.href = project.liveUrl;
  liveLink.setAttribute("aria-label", `Live site for ${project.title}`);
}

export function renderProjectCards(
  container: HTMLElement,
  template: HTMLTemplateElement,
  projects: Project[],
): void {
  projects.forEach((project) => {
    const card = template.content.cloneNode(true) as DocumentFragment;
    fillCard(card, project);
    container.append(card);
  });
}
