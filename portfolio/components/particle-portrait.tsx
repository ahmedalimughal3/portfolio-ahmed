"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const GRID = 220;
const COUNT = GRID * GRID;
const TARGET_SEQUENCE = [0, 1, 2, 3, 1, 2, 0] as const;

function smoothstep(edge0: number, edge1: number, value: number) {
  const x = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));
  return x * x * (3 - 2 * x);
}

function createGridTargets() {
  const photo = new Float32Array(COUNT * 3);
  const wave = new Float32Array(COUNT * 3);
  const helix = new Float32Array(COUNT * 3);
  const sphere = new Float32Array(COUNT * 3);
  const random = new Float32Array(COUNT * 3);
  const colors = new Float32Array(COUNT * 3);

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = GRID;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Canvas 2D unavailable");
  const image = new Image();
  image.src = "/profile.png";

  return new Promise<{ photo: Float32Array; wave: Float32Array; helix: Float32Array; sphere: Float32Array; random: Float32Array; colors: Float32Array }>((resolve, reject) => {
    image.onload = () => {
      context.drawImage(image, 0, 0, GRID, GRID);
      const pixels = context.getImageData(0, 0, GRID, GRID).data;

      for (let i = 0; i < COUNT; i += 1) {
        const row = Math.floor(i / GRID);
        const col = i % GRID;
        const offset = i * 3;
        const pixelOffset = (row * GRID + col) * 4;

        photo[offset] = ((col - GRID / 2) / (GRID / 2)) * 3.65;
        photo[offset + 1] = ((GRID / 2 - row) / (GRID / 2)) * 3.65;
        photo[offset + 2] = 0;

        const waveX = ((col / (GRID - 1)) - .5) * 16;
        const waveY = ((row / (GRID - 1)) - .5) * 9;
        wave[offset] = waveX;
        wave[offset + 1] = waveY;
        wave[offset + 2] = Math.sin(waveX * .55 + waveY * .3) * .8;

        const helixT = (row / (GRID - 1)) * Math.PI * 8 + (col / (GRID - 1)) * .15;
        const helixRadius = 1.15 + (col / (GRID - 1)) * .7;
        helix[offset] = Math.cos(helixT) * helixRadius;
        helix[offset + 1] = ((row / (GRID - 1)) - .5) * 7.2;
        helix[offset + 2] = Math.sin(helixT) * helixRadius;

        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        const y = 1 - (i / (COUNT - 1)) * 2;
        const radius = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;
        sphere[offset] = Math.cos(theta) * radius * 2.9;
        sphere[offset + 1] = y * 2.9;
        sphere[offset + 2] = Math.sin(theta) * radius * 2.9;

        random[offset] = (Math.random() - .5) * 18;
        random[offset + 1] = (Math.random() - .5) * 12;
        random[offset + 2] = (Math.random() - .5) * 16;

        colors[offset] = pixels[pixelOffset] / 255;
        colors[offset + 1] = pixels[pixelOffset + 1] / 255;
        colors[offset + 2] = pixels[pixelOffset + 2] / 255;
      }
      resolve({ photo, wave, helix, sphere, random, colors });
    };
    image.onerror = () => reject(new Error("Portrait image failed to load"));
  });
}

function getScrollPosition() {
  const nodes = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
  if (!nodes.length) return 0;
  const scrollY = window.scrollY;
  for (let index = 0; index < nodes.length - 1; index += 1) {
    const start = nodes[index].offsetTop;
    const end = nodes[index + 1].offsetTop;
    if (scrollY >= start && scrollY < end) {
      const local = (scrollY - start) / Math.max(1, end - start);
      return index + smoothstep(.45, .95, local);
    }
  }
  return nodes.length - 1;
}

function getWeights(position: number) {
  const clamped = Math.max(0, Math.min(TARGET_SEQUENCE.length - 1, position));
  const index = Math.floor(clamped);
  const next = Math.min(TARGET_SEQUENCE.length - 1, index + 1);
  const transition = smoothstep(.45, .95, clamped - index);
  const weights = [0, 0, 0, 0];
  weights[TARGET_SEQUENCE[index]] += 1 - transition;
  weights[TARGET_SEQUENCE[next]] += transition;
  return weights;
}

export function ParticlePortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
    } catch {
      canvas.classList.add("webgl-fallback");
      return;
    }

    let disposed = false;
    let frame = 0;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, .1, 100);
    camera.position.z = 9;
    const portraitGroup = new THREE.Group();
    scene.add(portraitGroup);

    const pointVertex = `
      attribute vec3 aPhoto;
      attribute vec3 aWave;
      attribute vec3 aHelix;
      attribute vec3 aSphere;
      attribute vec3 aRandom;
      attribute vec3 aColor;
      uniform vec4 uWeights;
      uniform float uTime;
      uniform float uAssembly;
      uniform vec2 uMouse;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;

      mat2 rotate2d(float angle) {
        float s = sin(angle);
        float c = cos(angle);
        return mat2(c, -s, s, c);
      }

      void main() {
        vec3 target = aPhoto * uWeights.x + aWave * uWeights.y + aHelix * uWeights.z + aSphere * uWeights.w;
        float assembly = smoothstep(0.0, 1.0, uAssembly);
        vec3 pos = mix(aRandom, target, assembly);

        float waveStrength = uWeights.y;
        pos.z += sin(pos.x * .55 + pos.y * .3 + uTime * .85) * .28 * waveStrength;

        float helixStrength = uWeights.z;
        pos.xz = rotate2d(uTime * .12 * helixStrength) * pos.xz;
        float sphereStrength = uWeights.w;
        pos.xy = rotate2d(uTime * .07 * sphereStrength) * pos.xy;

        vec4 viewPosition = modelViewMatrix * vec4(pos, 1.0);
        vec2 mouseWorld = uMouse * 5.5;
        vec2 delta = viewPosition.xy - mouseWorld;
        float repel = smoothstep(1.25, 0.0, length(delta));
        viewPosition.xy += normalize(delta + .001) * repel * .55;
        viewPosition.z -= repel * .65;

        gl_Position = projectionMatrix * viewPosition;
        gl_PointSize = (3.1 + repel * 2.2) * uPixelRatio;
        vColor = mix(aColor, vec3(.38, .92, .83), uWeights.y * .15);
        vAlpha = 1.0;
      }
    `;

    const pointFragment = `
      varying vec3 vColor;
      varying float vAlpha;
      uniform vec3 uAccentA;
      uniform vec3 uAccentB;
      uniform float uPointOpacity;
      void main() {
        float d = distance(gl_PointCoord, vec2(.5));
        float alpha = 1.0 - smoothstep(.38, .5, d);
        if (alpha < .01) discard;
        vec3 color = mix(uAccentA, uAccentB, clamp(vColor.r * .55 + vColor.b * .45, 0.0, 1.0));
        color = mix(color, vColor, .72);
        gl_FragColor = vec4(color, alpha * vAlpha * uPointOpacity);
      }
    `;

    const photoVertex = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const photoFragment = `
      uniform sampler2D uTexture;
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        vec2 halfSize = vec2(.94);
        vec2 q = abs(p) - halfSize + .08;
        float distanceToCorner = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - .08;
        float mask = 1.0 - smoothstep(-.012, .018, distanceToCorner);
        vec4 texel = texture2D(uTexture, vUv);
        float sheen = smoothstep(.18, 0.0, abs(vUv.x - fract(uTime * .055)));
        vec3 color = texel.rgb + sheen * .11;
        gl_FragColor = vec4(color, mask * uOpacity);
      }
    `;

    createGridTargets().then((targets) => {
      if (disposed) return;
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(targets.photo, 3));
      geometry.setAttribute("aPhoto", new THREE.BufferAttribute(targets.photo, 3));
      geometry.setAttribute("aWave", new THREE.BufferAttribute(targets.wave, 3));
      geometry.setAttribute("aHelix", new THREE.BufferAttribute(targets.helix, 3));
      geometry.setAttribute("aSphere", new THREE.BufferAttribute(targets.sphere, 3));
      geometry.setAttribute("aRandom", new THREE.BufferAttribute(targets.random, 3));
      geometry.setAttribute("aColor", new THREE.BufferAttribute(targets.colors, 3));

      const pointMaterial = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: pointVertex,
        fragmentShader: pointFragment,
        uniforms: {
          uWeights: { value: new THREE.Vector4(1, 0, 0, 0) },
          uTime: { value: 0 },
          uAssembly: { value: 0 },
          uMouse: { value: new THREE.Vector2() },
          uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
          uAccentA: { value: new THREE.Color("#ffb347") },
          uAccentB: { value: new THREE.Color("#5eead4") },
          uPointOpacity: { value: 1 },
        },
      });
      const points = new THREE.Points(geometry, pointMaterial);
      portraitGroup.add(points);

      const texture = new THREE.TextureLoader().load("/profile.png");
      texture.colorSpace = THREE.SRGBColorSpace;
      const photoMaterial = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        vertexShader: photoVertex,
        fragmentShader: photoFragment,
        uniforms: {
          uTexture: { value: texture },
          uOpacity: { value: 0 },
          uTime: { value: 0 },
        },
      });
      const photo = new THREE.Mesh(new THREE.PlaneGeometry(4.9, 4.9), photoMaterial);
      photo.position.z = .08;
      portraitGroup.add(photo);

      const mouse = new THREE.Vector2();
      const targetMouse = new THREE.Vector2();
      const currentWeights = new THREE.Vector4(1, 0, 0, 0);
      let startTime = performance.now();
      let lastTime = 0;
      let isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      const onReduce = () => { isReduced = reduceQuery.matches; };
      reduceQuery.addEventListener("change", onReduce);

      const onPointer = (event: PointerEvent) => {
        targetMouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        targetMouse.y = -((event.clientY / window.innerHeight) * 2 - 1);
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      const resize = () => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        pointMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
      };
      resize();
      window.addEventListener("resize", resize);

      const themeColors = () => {
        const dark = document.documentElement.dataset.theme !== "light";
        pointMaterial.uniforms.uAccentA.value.set(dark ? "#ffb347" : "#c26a00");
        pointMaterial.uniforms.uAccentB.value.set(dark ? "#5eead4" : "#1d4ed8");
      };
      themeColors();
      const themeObserver = new MutationObserver(themeColors);
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

      const animate = (now: number) => {
        if (disposed) return;
        const time = now * .001;
        const delta = Math.min(.05, time - lastTime);
        lastTime = time;
        const assembly = isReduced ? 1 : Math.min(1, (now - startTime) / 3000);
        pointMaterial.uniforms.uAssembly.value = assembly;
        pointMaterial.uniforms.uTime.value = time;
        photoMaterial.uniforms.uTime.value = time;

        const position = getScrollPosition();
        const weights = getWeights(position);
        const smoothing = 1 - Math.pow(.001, delta);
        currentWeights.x += (weights[0] - currentWeights.x) * smoothing;
        currentWeights.y += (weights[1] - currentWeights.y) * smoothing;
        currentWeights.z += (weights[2] - currentWeights.z) * smoothing;
        currentWeights.w += (weights[3] - currentWeights.w) * smoothing;
        pointMaterial.uniforms.uWeights.value.copy(currentWeights);

        const sectionIndex = Math.round(position);
        const xValues = [3, 0, -3.4, 3.2, 0, 3.2, 3];
        const scaleValues = [1, 1.15, 1, 1, 1.2, 1, 1];
        const opacityValues = [1, .4, .95, .5, .32, .65, 1];
        const mobile = window.innerWidth < 820;
        const targetX = mobile ? 0 : xValues[sectionIndex];
        const targetY = mobile && sectionIndex > 0 ? 1.5 : 0;
        const targetScale = mobile ? .62 : scaleValues[sectionIndex];
        portraitGroup.position.x += (targetX - portraitGroup.position.x) * smoothing;
        portraitGroup.position.y += (targetY - portraitGroup.position.y) * smoothing;
        const scale = portraitGroup.scale.x + (targetScale - portraitGroup.scale.x) * smoothing;
        portraitGroup.scale.setScalar(scale);
        pointMaterial.uniforms.uPointOpacity.value += (opacityValues[sectionIndex] - pointMaterial.uniforms.uPointOpacity.value) * smoothing;

        mouse.lerp(targetMouse, .08);
        pointMaterial.uniforms.uMouse.value.copy(mouse);
        portraitGroup.rotation.x += ((targetMouse.y * .07) - portraitGroup.rotation.x) * .06;
        portraitGroup.rotation.y += ((targetMouse.x * .12) - portraitGroup.rotation.y) * .06;
        portraitGroup.position.y += Math.sin(time * .65) * .002;

        const photoOpacity = smoothstep(.68, .94, currentWeights.x);
        photoMaterial.uniforms.uOpacity.value += (photoOpacity - photoMaterial.uniforms.uOpacity.value) * smoothing;
        renderer.render(scene, camera);
        frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);

      return () => {
        disposed = true;
        cancelAnimationFrame(frame);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("resize", resize);
        reduceQuery.removeEventListener("change", onReduce);
        themeObserver.disconnect();
        geometry.dispose();
        pointMaterial.dispose();
        photo.geometry.dispose();
        photoMaterial.dispose();
        texture.dispose();
        renderer.dispose();
      };
    }).catch(() => {
      canvas.classList.add("webgl-fallback");
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="portrait-canvas" aria-hidden="true" />;
}
