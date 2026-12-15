"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const RAW_IMAGES = [
  "/images/B A R B A D A _ Bacalhau SRC on Behance.jpeg",
  "/images/CHANEL N°5.jpeg",
  "/images/Chinese-Inspired Smoking Cat Art Print _ Retro Cat Wall Decor.jpeg",
  "/images/Girl with pearl earring Mash-up by Melissa G.jpeg",
  "/images/Lucky 8 Ball Wall Art, Burgundy Glamour Print, Vintage Fashion Poster, Eclectic Home Decor, Digital Download - Etsy.jpeg",
  "/images/_ (1).jpeg",
  "/images/_ (2).jpeg",
  "/images/_ (3).jpeg",
  "/images/_.jpeg",
];

const ROWS = 11;
const COLS = 10;
const TOTAL_CARDS = ROWS * COLS;

interface CardState {
  mesh: THREE.Mesh;
  row: number;
  col: number;
  ringAngle: number;
  gridLocalPos: THREE.Vector3;
  gridWorldPos: THREE.Vector3;
  gridWorldQuat: THREE.Quaternion;
  delay: number;
}

function createRoundedCardGeometry(w: number, h: number, r: number) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;

  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  const geom = new THREE.ShapeGeometry(shape, 6);
  // Normalize UVs to [0, 1] so textures map cleanly across the rounded card
  const pos = geom.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = (pos.getX(i) - x) / w;
    uvs[i * 2 + 1] = (pos.getY(i) - y) / h;
  }
  geom.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  return geom;
}

function easeOutBack(t: number): number {
  const c1 = 1.15;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function easeInOutExpo(t: number): number {
  if (t === 0) return 0;
  if (t === 1) return 1;
  return t < 0.5
    ? Math.pow(2, 20 * t - 10) / 2
    : (2 - Math.pow(2, -20 * t + 10)) / 2;
}

interface Hero3DGridProps {
  active: boolean;
  onIntroSettled?: () => void;
}

export function Hero3DGrid({ active, onIntroSettled }: Hero3DGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    activeRef.current = active;
    if (active && startTimeRef.current === null) {
      startTimeRef.current = performance.now();
    }
  }, [active]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 11.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Load the 9 textures
    const loader = new THREE.TextureLoader();
    const textures = RAW_IMAGES.map((src) => {
      const tex = loader.load(encodeURI(src));
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      return tex;
    });

    const cardW = 1.48;
    const cardH = 2.12;
    const geometry = createRoundedCardGeometry(cardW, cardH, 0.1);
    const materials = textures.map(
      (map) =>
        new THREE.MeshBasicMaterial({
          map,
          side: THREE.DoubleSide,
        })
    );

    // Target tilted grid transform on the left 50% (YXZ applies Z in-plane slant first, then X/Y perspective tilt)
    const isDesktop = window.innerWidth >= 1024;
    const gridGroup = new THREE.Group();
    gridGroup.position.set(isDesktop ? -3.4 : 0, isDesktop ? 0.95 : 1.2, 0);
    gridGroup.rotation.set(-0.84, 0.42, 0.48, "YXZ");
    gridGroup.updateMatrixWorld(true);

    const gridQuat = new THREE.Quaternion().setFromEuler(gridGroup.rotation);
    const stepX = 1.65;
    const stepY = 2.28;

    const cards: CardState[] = [];
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const idx = row * COLS + col;
        const mat = materials[(row * 3 + col) % materials.length];
        const mesh = new THREE.Mesh(geometry, mat);
        scene.add(mesh);

        const lx = (col - (COLS - 1) / 2) * stepX;
        const ly = ((ROWS - 1) / 2 - row) * stepY;
        const gridLocalPos = new THREE.Vector3(lx, ly, 0);
        const gridWorldPos = gridLocalPos
          .clone()
          .applyMatrix4(gridGroup.matrixWorld);

        cards.push({
          mesh,
          row,
          col,
          ringAngle: (idx / TOTAL_CARDS) * Math.PI * 2,
          gridLocalPos,
          gridWorldPos,
          gridWorldQuat: gridQuat.clone(),
          delay: 0.78 + row * 0.08 + col * 0.012,
        });
      }
    }

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const ringQuat = new THREE.Quaternion();
    const ringEuler = new THREE.Euler();
    const tempPos = new THREE.Vector3();
    const tempLocal = new THREE.Vector3();
    let settledNotified = false;
    let rafId = 0;

    if (reducedMotion && activeRef.current) {
      settledNotified = true;
      onIntroSettled?.();
    }

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const isStarted = activeRef.current && startTimeRef.current !== null;
      const elapsed = reducedMotion
        ? 10
        : isStarted
          ? (performance.now() - startTimeRef.current!) / 1000
          : 0;

      // Notify parent right as final rows land so right-half copy & clip activate
      if (!settledNotified && (reducedMotion || elapsed >= 1.72)) {
        settledNotified = true;
        onIntroSettled?.();
      }

      // Scroll-driven opposite row offset relative to this section leaving the viewport
      const rect = container.getBoundingClientRect();
      const scrollRatio = Math.min(
        Math.max(-rect.top / Math.max(rect.height, 1), 0),
        1.2
      );

      // Ring spin during 0.0s -> 1.1s
      const spinT = Math.min(elapsed / 1.05, 1);
      const spinAngle = easeInOutExpo(spinT) * Math.PI * 0.85;
      const ringRadius = 2.45;

      for (let i = 0; i < cards.length; i++) {
        const c = cards[i];
        const rowShift =
          (c.row % 2 === 0 ? -1 : 1) * scrollRatio * 2.2;

        tempLocal.set(c.gridLocalPos.x + rowShift, c.gridLocalPos.y, 0);
        c.gridWorldPos.copy(tempLocal).applyMatrix4(gridGroup.matrixWorld);
        c.gridWorldQuat.copy(gridQuat);

        if (elapsed <= c.delay) {
          // Sitting in the 3D hollow radial ring
          const a = c.ringAngle + spinAngle;
          c.mesh.position.set(
            Math.cos(a) * ringRadius,
            -0.15,
            Math.sin(a) * ringRadius + 2.2
          );
          ringEuler.set(-0.22, -a, 0, "YXZ");
          c.mesh.quaternion.setFromEuler(ringEuler);
        } else {
          const flyDur = 0.68;
          const rawT = Math.min((elapsed - c.delay) / flyDur, 1);

          if (rawT >= 1) {
            c.mesh.position.copy(c.gridWorldPos);
            c.mesh.quaternion.copy(c.gridWorldQuat);
          } else {
            const p = easeOutBack(rawT);
            const a = c.ringAngle + spinAngle;
            tempPos.set(
              Math.cos(a) * ringRadius,
              -0.15,
              Math.sin(a) * ringRadius + 2.2
            );
            ringEuler.set(-0.22, -a, 0, "YXZ");
            ringQuat.setFromEuler(ringEuler);

            c.mesh.position.lerpVectors(tempPos, c.gridWorldPos, p);
            // Smooth 3D arc lift during flight
            c.mesh.position.z += Math.sin(rawT * Math.PI) * 1.15;
            c.mesh.quaternion.slerpQuaternions(ringQuat, c.gridWorldQuat, p);
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onIntroSettled]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
