// Entry point for the portfolio. index.html loads the compiled js/main.js as a module,
// so every other module is imported from here and nothing lives on the global scope.
import { renderBackgroundDots } from "./ui/dots.ts";

const dotsContainer = document.querySelector<HTMLElement>("[data-background-dots]");

if (dotsContainer) {
  renderBackgroundDots(dotsContainer);
}
