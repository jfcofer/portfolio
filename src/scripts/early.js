// Runs before the first paint, so that a chosen light never flashes.
// It is a file, not an inline script, because the security policy allows only files and known hashes.
try {
  const root = document.documentElement;
  const light = localStorage.getItem("light");
  if (light) root.dataset.light = light;
  if (sessionStorage.getItem("arrived") !== null) root.dataset.arrived = "";
} catch {
  // Storage can be blocked. The page then follows the system.
}
