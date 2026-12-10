"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/portfolio";
import { ProjectCard } from "@/components/project-card";

export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const positionRef = useRef(0);
  const targetRef = useRef(0);
  const velocityRef = useRef(0);
  const activeRef = useRef(0);
  const rafRef = useRef(0);
  const runningRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartPositionRef = useRef(0);
  const dragStartTimeRef = useRef(0);
  const wheelTimerRef = useRef(0);
  const [active, setActive] = useState(0);
  const [liveText, setLiveText] = useState("");

  const count = projects.length;

  useEffect(() => {
    positionRef.current = 0;
    targetRef.current = 0;
    activeRef.current = 0;
  }, [count]);

  const wrapIndex = (value: number) => {
    if (!count) return 0;
    return ((value % count) + count) % count;
  };

  const wrapDistance = (value: number) => {
    if (!count) return 0;
    let distance = value % count;
    if (distance > count / 2) distance -= count;
    if (distance < -count / 2) distance += count;
    return distance;
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !count) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastTime = performance.now();

    const cardSpacing = () => {
      if (window.innerWidth <= 760) return Math.min(stage.clientWidth * .82, 310);
      if (window.innerWidth <= 1050) return Math.min(stage.clientWidth * .48, 360);
      return Math.min(stage.clientWidth * .39, 430);
    };

    const updateCards = () => {
      const position = positionRef.current;
      const spacing = cardSpacing();
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const distance = wrapDistance(index - position);
        const abs = Math.abs(distance);
        const angle = Math.max(-34, Math.min(34, -distance * 18));
        const scale = abs < .02 ? 1 : Math.max(.76, 1 - abs * .07);
        const depth = -abs * 62;
        const x = distance * spacing;
        card.style.transform = `translate3d(${x}px, ${abs * 5}px, ${depth}px) rotateY(${angle}deg) scale(${scale})`;
        card.style.zIndex = String(100 - Math.round(abs * 10));
        card.style.opacity = String(abs > count - 1 ? .35 : Math.max(.5, 1 - abs * .16));
        card.classList.toggle("is-centered", abs < .5);
      });
    };

    const announce = (index: number) => {
      const project = projects[index];
      if (!project) return;
      setLiveText(`${project.name}, ${index + 1} of ${count}.`);
    };

    const tick = (now: number) => {
      if (!runningRef.current) return;
      const dt = Math.min(.032, Math.max(.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!draggingRef.current) {
        if (reduced.matches) {
          positionRef.current = targetRef.current;
          velocityRef.current = 0;
        } else {
          const acceleration = 70 * (targetRef.current - positionRef.current) - 16.733 * velocityRef.current;
          velocityRef.current += acceleration * dt;
          positionRef.current += velocityRef.current * dt;
        }
      }

      updateCards();
      const nearest = wrapIndex(Math.round(positionRef.current));
      if (nearest !== activeRef.current) {
        activeRef.current = nearest;
        setActive(nearest);
      }

      const settled = draggingRef.current
        ? false
        : Math.abs(targetRef.current - positionRef.current) < .002 && Math.abs(velocityRef.current) < .002;

      if (settled) {
        positionRef.current = targetRef.current;
        velocityRef.current = 0;
        updateCards();
        const finalIndex = wrapIndex(Math.round(targetRef.current));
        if (activeRef.current !== finalIndex) {
          activeRef.current = finalIndex;
          setActive(finalIndex);
        }
        runningRef.current = false;
        rafRef.current = 0;
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const start = () => {
      if (reduced.matches) {
        positionRef.current = targetRef.current;
        velocityRef.current = 0;
        updateCards();
        const index = wrapIndex(Math.round(targetRef.current));
        activeRef.current = index;
        setActive(index);
        announce(index);
        return;
      }
      if (!runningRef.current) {
        runningRef.current = true;
        lastTime = performance.now();
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const shortestTarget = (index: number) => {
      const base = wrapIndex(Math.round(targetRef.current));
      let distance = wrapIndex(index - base);
      if (distance > count / 2) distance -= count;
      return targetRef.current + distance;
    };

    const goTo = (index: number) => {
      targetRef.current = shortestTarget(index);
      start();
      announce(wrapIndex(index));
    };

    (stage as HTMLElement & { projectGoTo?: (index: number) => void }).projectGoTo = goTo;

    let pointerMoved = false;
    const onPointerDown = (event: PointerEvent) => {
      const interactive = (event.target as HTMLElement).closest("a, button");
      if (interactive) return;
      stage.focus({ preventScroll: true });
      stage.setPointerCapture(event.pointerId);
      draggingRef.current = true;
      pointerMoved = false;
      dragStartXRef.current = event.clientX;
      dragStartPositionRef.current = positionRef.current;
      dragStartTimeRef.current = performance.now();
      velocityRef.current = 0;
      stage.classList.add("is-dragging");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!draggingRef.current) return;
      const dx = event.clientX - dragStartXRef.current;
      if (Math.abs(dx) > 5) pointerMoved = true;
      positionRef.current = dragStartPositionRef.current - dx / cardSpacing();
      targetRef.current = positionRef.current;
      updateCards();
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      stage.classList.remove("is-dragging");
      if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
      if (!pointerMoved) return;

      const elapsed = Math.max(.08, (performance.now() - dragStartTimeRef.current) / 1000);
      const dragCards = -(event.clientX - dragStartXRef.current) / cardSpacing();
      const throwVelocity = Math.max(-2.5, Math.min(2.5, dragCards * .22 / elapsed));
      velocityRef.current = throwVelocity;
      targetRef.current = Math.round(positionRef.current + throwVelocity);
      const finalIndex = wrapIndex(Math.round(targetRef.current));
      activeRef.current = finalIndex;
      setActive(finalIndex);
      announce(finalIndex);
      start();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      let next = wrapIndex(Math.round(targetRef.current));
      if (event.key === "ArrowLeft") next = wrapIndex(next - 1);
      else if (event.key === "ArrowRight") next = wrapIndex(next + 1);
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = count - 1;
      else return;
      event.preventDefault();
      goTo(next);
    };

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      targetRef.current += event.deltaX / cardSpacing();
      start();
      window.clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = window.setTimeout(() => {
        targetRef.current = Math.round(targetRef.current);
        const index = wrapIndex(Math.round(targetRef.current));
        activeRef.current = index;
        setActive(index);
        announce(index);
      }, 120);
    };

    const onResize = () => updateCards();

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointercancel", onPointerUp);
    stage.addEventListener("keydown", onKeyDown);
    stage.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize);
    updateCards();

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.clearTimeout(wheelTimerRef.current);
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointercancel", onPointerUp);
      stage.removeEventListener("keydown", onKeyDown);
      stage.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      runningRef.current = false;
    };
  }, [count, projects]);

  const moveTo = (index: number) => {
    const stage = stageRef.current as (HTMLDivElement & { projectGoTo?: (next: number) => void }) | null;
    stage?.projectGoTo?.(index);
  };

  if (!count) return null;

  const activeProject = projects[wrapIndex(active)];

  return (
    <div className="project-carousel" aria-label="Selected projects carousel">
      <div
        ref={stageRef}
        className="project-carousel-stage"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Portfolio projects. Use Left and Right arrow keys to browse."
      >
        {projects.map((project, index) => (
          <div
            ref={(node) => { cardRefs.current[index] = node; }}
            className="curved-project-card"
            key={project.name}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>

      <div className="project-carousel-footer">
        <div className="project-carousel-counter" aria-hidden="true">
          <strong>{String(wrapIndex(active) + 1).padStart(2, "0")}</strong>
          <span>/</span>
          <span>{String(count).padStart(2, "0")}</span>
        </div>

        <div className="project-carousel-controls" aria-label="Choose a project">
          <button type="button" className="project-carousel-arrow" onClick={() => moveTo(wrapIndex(active - 1))} aria-label="Previous project">←</button>
          <div className="project-carousel-dots">
            {projects.map((project, index) => (
              <button
                type="button"
                key={project.name}
                className={index === active ? "is-active" : ""}
                aria-label={`Show ${project.name}`}
                aria-current={index === active ? "true" : undefined}
                onClick={() => moveTo(index)}
              />
            ))}
          </div>
          <button type="button" className="project-carousel-arrow" onClick={() => moveTo(wrapIndex(active + 1))} aria-label="Next project">→</button>
        </div>

        <p className="project-carousel-current" aria-hidden="true">{activeProject?.name}</p>
      </div>
      <p className="project-carousel-live" aria-live="polite" aria-atomic="true">{liveText}</p>
    </div>
  );
}
