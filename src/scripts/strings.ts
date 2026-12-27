/** Six strings that swing like real ones: wide at first, then dying away. */
const board = document.querySelector<HTMLElement>("#strings");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const ringing = new WeakMap<HTMLButtonElement, number>();

const RING_MS = 1600;

function pluck(string: HTMLButtonElement) {
  const line = string.querySelector("path");
  if (!line) return;
  cancelAnimationFrame(ringing.get(string) ?? 0);

  if (still.matches) {
    string.classList.add("struck");
    setTimeout(() => string.classList.remove("struck"), 400);
    return;
  }

  const start = performance.now();
  const swing = (now: number) => {
    const age = Math.max(0, now - start);
    const over = age >= RING_MS;
    // The middle of a curve moves half as far as its control point.
    const reach = over ? 0 : 34 * Math.exp(-age / 380) * Math.cos(age / 11);
    line.setAttribute("d", `M24 0Q${(24 + reach).toFixed(1)} 100 24 200`);
    if (!over) ringing.set(string, requestAnimationFrame(swing));
  };
  swing(start);
}

const stringAt = (x: number, y: number) =>
  document
    .elementFromPoint(x, y)
    ?.closest<HTMLButtonElement>("#strings button");

if (board) {
  let last: HTMLButtonElement | null | undefined;

  board.addEventListener("pointerdown", (event) => {
    last = stringAt(event.clientX, event.clientY);
    if (last) pluck(last);
  });
  // Strum: a mouse with its button down, or a finger moving across.
  board.addEventListener("pointermove", (event) => {
    if (event.buttons === 0) return;
    const string = stringAt(event.clientX, event.clientY);
    if (string && string !== last) pluck(string);
    last = string;
  });
  // A click without a pointer comes from the keyboard or a screen reader.
  board.addEventListener("click", (event) => {
    const string = (event.target as Element).closest("button");
    if (string && event.detail === 0) pluck(string);
  });
}
