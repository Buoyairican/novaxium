"use client";

import { useRef, useEffect, useState } from "react";

const SVG_PATHS = [
  "M458.835,497.39c-98.544-68.34-195.016-135.567-291.893-202.206-25.483-17.529-33.113-44.628-17.021-67.943,15.458-22.4,44.59-26.588,68.8-9.52q158.964,112.088,317.727,224.46c44.472,31.622,43.521,82.345-1.136,113.691Q376.858,667.093,218.436,778.354c-23.738,16.677-52.9,12.412-68.479-10.218-15.106-21.938-9.1-49.742,14.267-65.933q136.8-94.806,273.588-189.621C444.206,508.149,450.431,503.473,458.835,497.39Z",
  "M787.276,497.058C848.443,538.673,907.31,578.5,965.928,618.682q61.2,41.955,121.811,84.76c22.173,15.634,27,44.359,11.741,65.413-15.526,21.42-43.586,26.186-65.633,10.742Q872.255,666.4,710.815,552.986c-39.339-27.667-39.22-81.972.44-109.976q160.418-113.269,321.238-225.966c23.231-16.312,52.54-11.649,67.064,10.234,16.536,24.914,9.542,51.008-15.815,68.12C985.292,361.836,887.292,428.942,787.276,497.058Z",
  "M578.552,795.327c.023-40.987-.183-81.975.1-122.959.178-26.072,19.97-45.549,45.741-45.838,26.72-.3,47.121,17.411,47.335,44.148.674,84.379.562,168.767.122,253.148-.128,24.6-21.143,43.978-45.793,44.445-25.629.486-46.8-18.423-47.3-44.566C577.927,880.927,578.529,838.121,578.552,795.327Z",
  "M671.653,203.95c0,39.81.195,79.621-.063,119.429-.2,30.185-17.759,48.134-46.438,48.237-28.012.1-46.661-18.644-46.759-48.448q-.4-120.333.088-240.668c.133-30.936,18.972-50.771,46.72-50.78,27.84-.01,46.466,20.154,46.6,50.991.181,40.412.045,80.826.045,121.239Z",
];

const VIEWBOX = "100 0 1100 1000";

export function Logo3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    const bloomPos = { x: 0, y: 0 };
    const targetPos = { x: 0, y: 0 };

    const onMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetPos.x = nx * 30;
      targetPos.y = ny * 30;
    };

    const animate = () => {
      bloomPos.x += (targetPos.x - bloomPos.x) * 0.05;
      bloomPos.y += (targetPos.y - bloomPos.y) * 0.05;
      if (bloomRef.current) {
        bloomRef.current.style.transform = `translate(${bloomPos.x}px, ${bloomPos.y}px)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Keyframes for logo animation */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes logo-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes sheen-travel {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(120%); }
        }
      `}} />

      {/* Specular bloom — cursor responsive */}
      <div
        ref={bloomRef}
        className="absolute inset-0 -z-10 flex items-center justify-center"
      >
        <div
          className="h-[60%] w-[60%] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(199,210,254,0.12) 40%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      {/* SVG logo with gradient fill + sheen */}
      <svg
        viewBox={VIEWBOX}
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full"
        style={{
          animation: reducedMotion ? "none" : "logo-rotate 45s linear infinite",
        }}
      >
        <defs>
          {/* Icy gradient fill for frosted-glass depth */}
          <linearGradient
            id="logo-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1.0" />
            <stop offset="30%" stopColor="#eef2ff" stopOpacity="0.92" />
            <stop offset="65%" stopColor="#c7d2fe" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#a5b4fc" stopOpacity="0.65" />
          </linearGradient>

          {/* Sheen streak gradient — brighter for glass reflection */}
          <linearGradient id="logo-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="40%" stopColor="white" stopOpacity="0" />
            <stop offset="50%" stopColor="white" stopOpacity="0.6" />
            <stop offset="60%" stopColor="white" stopOpacity="0" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>

          {/* Frost grain filter — static noise texture */}
          <filter id="logo-frost">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.5 0" />
          </filter>

          {/* Clip path for masking sheen to logo shape */}
          <clipPath id="logo-clip">
            {SVG_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </clipPath>
        </defs>

        {/* Base filled paths with lit glass edge + luminous glow */}
        <g style={{ filter: "drop-shadow(0 0 18px rgba(199,210,254,0.35))" }}>
          {SVG_PATHS.map((d, i) => (
            <path key={i} d={d} fill="url(#logo-gradient)" stroke="rgba(255,255,255,0.55)" strokeWidth="2.5" />
          ))}
        </g>

        {/* Sheen + frost overlay masked to logo shape */}
        <g clipPath="url(#logo-clip)">
          {/* Static frost grain texture */}
          <rect
            x="100"
            y="0"
            width="1100"
            height="1000"
            filter="url(#logo-frost)"
            opacity="0.08"
          />
          {/* Traveling sheen streak */}
          <rect
            x="100"
            y="0"
            width="1100"
            height="1000"
            fill="url(#logo-sheen)"
            style={{
              animation: reducedMotion
                ? "none"
                : "sheen-travel 7s ease infinite",
            }}
          />
        </g>
      </svg>
    </div>
  );
}
