/**
 * PDF capture runs on slides that sit off-screen; Motion `whileInView` never fires there,
 * so content stays at initial opacity/transform. Snapshot inline `style` and force visible,
 * then restore so React/Motion state is unchanged.
 */
export function snapshotAndForceReveal(root: HTMLElement): () => void {
  const nodes: HTMLElement[] = [root, ...root.querySelectorAll<HTMLElement>('*')];
  const snapshots = nodes.map((el) => el.getAttribute('style'));
  for (const el of nodes) {
    // Decorative background layers (gradients, blooms, halos) must keep their designed
    // opacity/filter — forcing them to 1 turns subtle effects into opaque blobs in the PDF.
    const isDecorative =
      el.getAttribute('aria-hidden') !== null &&
      el.classList.contains('pointer-events-none');

    if (!isDecorative) {
      el.style.setProperty('opacity', '1', 'important');
      el.style.setProperty('filter', 'none', 'important');
    }
    el.style.setProperty('transform', 'none', 'important');
    el.style.setProperty('visibility', 'visible', 'important');
    el.style.setProperty('animation', 'none', 'important');
    el.style.setProperty('transition', 'none', 'important');
    el.style.setProperty('clip-path', 'none', 'important');
    el.style.setProperty('mix-blend-mode', 'normal', 'important');
    el.style.setProperty('will-change', 'auto', 'important');
    const p = el.parentElement;
    if (
      el.classList.contains('bg-success') &&
      p?.classList.contains('h-2') &&
      p.classList.contains('rounded-full') &&
      (el.style.width === '0px' || el.style.width === '0')
    ) {
      el.style.setProperty('width', '100%', 'important');
    }
  }
  return () => {
    nodes.forEach((el, i) => {
      const prev = snapshots[i];
      if (prev === null) el.removeAttribute('style');
      else el.setAttribute('style', prev);
    });
  };
}

/** Motion can leave opacity on SVG nodes (e.g. Lucide); normalize for capture. */
export function normalizeSvgOpacityInSubtree(root: HTMLElement): () => void {
  const svgEls = root.querySelectorAll<SVGElement>('svg, svg *');
  const backs: { el: SVGElement; opacity: string | null }[] = [];
  svgEls.forEach((node) => {
    if (!(node instanceof SVGElement)) return;
    const o = node.getAttribute('opacity');
    backs.push({ el: node, opacity: o });
    const v = parseFloat(o ?? '1');
    if (o !== null && !Number.isNaN(v) && v < 1) {
      node.setAttribute('opacity', '1');
    }
  });
  return () => {
    backs.forEach(({ el, opacity }) => {
      if (opacity === null) el.removeAttribute('opacity');
      else el.setAttribute('opacity', opacity);
    });
  };
}

/** Keeps PDFs small enough for viewers; uncapped scrollHeight × DPR can hit 100MB+ and "break" the file. */
const MAX_CSS_LONG_EDGE = 2800;
const MAX_CANVAS_PIXELS = 14_000_000;

/**
 * @param pageAspect width/height of the PDF page (e.g. A4 landscape = 297/210). Expands the
 * capture box to this aspect so the raster matches the sheet — full bleed with `contain` and no cropping.
 */
export function getCaptureOptions(
  el: HTMLElement,
  pageAspect: number,
): {
  width: number;
  height: number;
  pixelRatio: number;
} {
  const rect = el.getBoundingClientRect();
  let w = Math.max(
    1,
    Math.ceil(Math.max(rect.width, el.scrollWidth, el.offsetWidth, el.clientWidth)),
  );
  let h = Math.max(
    1,
    Math.ceil(Math.max(rect.height, el.scrollHeight, el.offsetHeight, el.clientHeight)),
  );

  const long = Math.max(w, h);
  if (long > MAX_CSS_LONG_EDGE) {
    const f = MAX_CSS_LONG_EDGE / long;
    w = Math.max(320, Math.round(w * f));
    h = Math.max(240, Math.round(h * f));
  }

  const pa = pageAspect > 0 ? pageAspect : w / Math.max(1, h);
  const cur = w / h;
  if (cur < pa) {
    w = Math.max(w, Math.ceil(h * pa));
  } else if (cur > pa) {
    h = Math.max(h, Math.ceil(w / pa));
  }

  let pixelRatio = 2;
  const projected = w * h * pixelRatio * pixelRatio;
  if (projected > MAX_CANVAS_PIXELS) {
    pixelRatio = Math.sqrt(MAX_CANVAS_PIXELS / Math.max(1, w * h));
    pixelRatio = Math.max(1, Math.min(2, Math.round(pixelRatio * 100) / 100));
  }

  return { width: w, height: h, pixelRatio };
}
