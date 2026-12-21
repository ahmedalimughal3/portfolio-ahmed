"use client";

import { useEffect, useRef } from "react";

export function SignalTerrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let deviceScale = 1;
    let pointerX = 0;
    let pointerY = 0;
    let scrollPhase = 0;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      deviceScale = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * deviceScale);
      canvas.height = Math.round(height * deviceScale);
      context.setTransform(deviceScale, 0, 0, deviceScale, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / Math.max(1, bounds.width) - .5;
      pointerY = (event.clientY - bounds.top) / Math.max(1, bounds.height) - .5;
    };

    const onScroll = () => {
      const section = canvas.closest<HTMLElement>("[data-terrain]");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      scrollPhase = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1;

      const horizon = height * .25;
      const rows = 34;
      const columns = 42;
      const t = time * .00042;
      const phase = scrollPhase * Math.PI * 2;

      context.strokeStyle = "rgba(125, 230, 210, .18)";
      for (let row = 0; row < rows; row += 1) {
        const depth = row / (rows - 1);
        const perspective = depth * depth;
        const y = horizon + perspective * height * .78;
        context.beginPath();
        for (let column = 0; column <= columns; column += 1) {
          const xRatio = column / columns;
          const x = (xRatio - .5) * width * (1.15 + perspective * 1.1);
          const wave = Math.sin(xRatio * 12 + t * 3 + phase) * 15 * perspective;
          const pointerLift = Math.exp(-Math.pow((xRatio - pointerX - .5) * 4, 2)) * pointerY * 35;
          const px = width * .5 + x;
          const py = y + wave + pointerLift;
          if (column === 0) context.moveTo(px, py);
          else context.lineTo(px, py);
        }
        context.stroke();
      }

      context.strokeStyle = "rgba(255, 179, 71, .12)";
      for (let column = 0; column <= columns; column += 1) {
        const xRatio = column / columns;
        context.beginPath();
        for (let row = 0; row < rows; row += 1) {
          const depth = row / (rows - 1);
          const perspective = depth * depth;
          const x = (xRatio - .5) * width * (1.15 + perspective * 1.1);
          const y = horizon + perspective * height * .78;
          const wave = Math.sin(xRatio * 12 + t * 3 + phase) * 15 * perspective;
          const px = width * .5 + x;
          const py = y + wave;
          if (row === 0) context.moveTo(px, py);
          else context.lineTo(px, py);
        }
        context.stroke();
      }

      frame = window.requestAnimationFrame(draw);
    };

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    frame = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      canvas.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="signal-terrain" aria-hidden="true" />;
}
