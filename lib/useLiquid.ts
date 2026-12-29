"use client";

import { RefObject, useEffect, useId } from "react";

/**
 * Bends whatever is behind the element near its edges, like thick glass.
 * Only Chromium can run an SVG filter as a backdrop. Other browsers keep the CSS blur.
 */
export function useLiquid(ref: RefObject<HTMLElement | null>, strength = 46) {
  const id = `liquid${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const shine = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      element.style.setProperty("--shine-x", `${event.clientX - box.left}px`);
      element.style.setProperty("--shine-y", `${event.clientY - box.top}px`);
    };
    element.addEventListener("pointermove", shine);

    if (!("userAgentData" in navigator)) {
      return () => element.removeEventListener("pointermove", shine);
    }

    const holder = document.createElement("div");
    holder.setAttribute("aria-hidden", "true");
    holder.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    document.body.append(holder);

    const draw = () => {
      const width = Math.round(element.offsetWidth);
      const height = Math.round(element.offsetHeight);
      if (!width || !height) return;
      const radius = Math.min(parseFloat(getComputedStyle(element).borderRadius) || 0, height / 2);
      const rim = Math.min(18, height / 4);
      // Red moves pixels sideways, blue moves them vertically, mid grey leaves them alone.
      const map = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><linearGradient id="r"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop stop-color="#00f"/><stop offset="1" stop-color="#000"/></linearGradient><filter id="s"><feGaussianBlur stdDeviation="${rim / 2}"/></filter></defs><rect width="100%" height="100%" fill="url(#r)"/><rect width="100%" height="100%" fill="url(#b)" style="mix-blend-mode:screen"/><rect x="${rim}" y="${rim}" width="${width - rim * 2}" height="${height - rim * 2}" rx="${Math.max(radius - rim, 4)}" fill="rgb(128,128,128)" filter="url(#s)"/></svg>`;
      holder.innerHTML = `<svg><filter id="${id}" x="0" y="0" width="${width}" height="${height}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="data:image/svg+xml,${encodeURIComponent(map)}" width="${width}" height="${height}" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="${strength}" xChannelSelector="R" yChannelSelector="B"/></filter></svg>`;
      element.style.setProperty("--liquid", `url(#${id})`);
    };

    const observer = new ResizeObserver(draw);
    observer.observe(element);
    return () => {
      observer.disconnect();
      holder.remove();
      element.removeEventListener("pointermove", shine);
    };
  }, [id, ref, strength]);
}
