// The same numbers as the floating dots on tickettoken.no
const DOT_COUNT = 30;
const MIN_DURATION_SECONDS = 8;
const MAX_DURATION_SECONDS = 12;

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function createDot(): HTMLSpanElement {
  const dot = document.createElement("span");
  const duration = randomBetween(MIN_DURATION_SECONDS, MAX_DURATION_SECONDS);

  dot.className = "background-dots__dot";
  dot.style.top = `${randomBetween(0, 100)}%`;
  dot.style.left = `${randomBetween(0, 100)}%`;
  dot.style.setProperty("--dot-duration", `${duration}s`);
  // A negative delay starts each dot part-way through its cycle, so the dots do not
  // all pulse in step when the page loads
  dot.style.setProperty("--dot-delay", `-${randomBetween(0, duration)}s`);

  return dot;
}

export function renderBackgroundDots(container: HTMLElement): void {
  for (let index = 0; index < DOT_COUNT; index += 1) {
    container.append(createDot());
  }
}
