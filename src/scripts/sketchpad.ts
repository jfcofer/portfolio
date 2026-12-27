/** A page to draw on. Lines get thinner as the hand speeds up, or follow a pen's pressure. */
type Point = { x: number; y: number; width: number; time: number };

const pad = document.querySelector<SVGSVGElement>("#sketchpad");
const sheet = document.querySelector<SVGGElement>("#sketchpad-ink");

function outline(points: Point[]): string {
  const [first] = points;
  if (!first) return "";
  if (points.length < 3) {
    const r = first.width / 2 + 0.6;
    return `M${first.x - r} ${first.y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  }
  const left: string[] = [];
  const right: string[] = [];
  points.forEach((point, i) => {
    const before = points[i - 1] ?? point;
    const after = points[i + 1] ?? point;
    const dx = after.x - before.x;
    const dy = after.y - before.y;
    const half = point.width / 2 / (Math.hypot(dx, dy) || 1);
    left.push(
      `${(point.x - dy * half).toFixed(1)} ${(point.y + dx * half).toFixed(1)}`,
    );
    right.push(
      `${(point.x + dy * half).toFixed(1)} ${(point.y - dx * half).toFixed(1)}`,
    );
  });
  return `M${left.join("L")}L${right.reverse().join("L")}Z`;
}

if (pad && sheet) {
  let points: Point[] = [];
  let line: SVGPathElement | undefined;

  const add = (event: PointerEvent) => {
    const box = pad.getBoundingClientRect();
    const raw = {
      x: event.clientX - box.left - pad.clientLeft,
      y: event.clientY - box.top - pad.clientTop,
    };
    const last = points.at(-1);
    if (!last) {
      points.push({ ...raw, width: 2, time: event.timeStamp });
      return;
    }
    // Following the hand a little late takes the tremble out of a mouse.
    const x = last.x + (raw.x - last.x) * 0.75;
    const y = last.y + (raw.y - last.y) * 0.75;
    const moved = Math.hypot(x - last.x, y - last.y);
    if (moved < 0.8) return;
    const speed = moved / Math.max(1, event.timeStamp - last.time);
    const wanted =
      event.pointerType === "pen"
        ? 0.8 + event.pressure * 5
        : Math.max(1.2, 4 - speed * 1.6);
    const width = last.width + (wanted - last.width) * 0.25;
    points.push({ x, y, width, time: event.timeStamp });
  };

  pad.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    pad.setPointerCapture(event.pointerId);
    points = [];
    add(event);
    line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    line.setAttribute("d", outline(points));
    sheet.append(line);
  });
  pad.addEventListener("pointermove", (event) => {
    if (!line || !event.isPrimary) return;
    const passed = event.getCoalescedEvents?.() ?? [];
    for (const step of passed.length > 0 ? passed : [event]) add(step);
    line.setAttribute("d", outline(points));
  });
  for (const end of ["pointerup", "pointercancel"] as const)
    pad.addEventListener(end, () => (line = undefined));

  document
    .querySelector("#sketchpad-clear")
    ?.addEventListener("click", () => sheet.replaceChildren());
}
