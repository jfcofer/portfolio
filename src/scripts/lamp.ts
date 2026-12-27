/** The lamp switches between day and night. `early.js` restores the choice on every page. */
const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>("#lamp-switch");
const systemNight = matchMedia("(prefers-color-scheme: dark)");
const still = matchMedia("(prefers-reduced-motion: reduce)");

const isNight = () =>
  root.dataset["light"]
    ? root.dataset["light"] === "night"
    : systemNight.matches;

if (button) {
  const describe = () => {
    button.textContent =
      (isNight() ? button.dataset["toDay"] : button.dataset["toNight"]) ?? "";
  };

  const change = () => {
    const light = isNight() ? "day" : "night";
    // Going back to what the system asks for forgets the choice.
    if ((light === "night") === systemNight.matches) {
      delete root.dataset["light"];
      localStorage.removeItem("light");
    } else {
      root.dataset["light"] = light;
      localStorage.setItem("light", light);
    }
    describe();
  };

  button.addEventListener("click", async () => {
    if (still.matches || !("startViewTransition" in document)) return change();
    const lamp = button.getBoundingClientRect();
    root.style.setProperty("--lamp-x", `${lamp.left + lamp.width / 2}px`);
    root.style.setProperty("--lamp-y", `${lamp.bottom}px`);
    root.dataset["switching"] = "";
    await document.startViewTransition(change).finished;
    delete root.dataset["switching"];
  });

  systemNight.addEventListener("change", describe);
  describe();
  button.hidden = false;
}

// The desk draws itself once per visit, not each time someone comes back to it.
sessionStorage.setItem("arrived", "");
await Promise.allSettled(document.getAnimations().map((a) => a.finished));
root.dataset["arrived"] = "";
