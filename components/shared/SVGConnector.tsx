"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";

interface SVGConnectorProps {
  className?: string;
}

export default function SVGConnector({ className = "" }: SVGConnectorProps) {
  const ref = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [pathLength, setPathLength] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const length = ref.current.getTotalLength();
      setPathLength(length);
    }
  }, []);

  return (
    <div ref={containerRef} className={`absolute inset-0 pointer-events-none ${className}`}>
      <svg
        className="w-full h-full"
        viewBox="0 0 800 60"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          ref={ref}
          d="M 60 30 C 200 30, 200 30, 400 30 C 600 30, 600 30, 740 30"
          stroke="#1A7F5A"
          strokeWidth="1.5"
          strokeDasharray={pathLength || 700}
          strokeDashoffset={isInView ? 0 : pathLength || 700}
          style={{
            transition: isInView
              ? "stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
          }}
          strokeLinecap="round"
        />
        {/* Step dots */}
        <circle cx="60" cy="30" r="5" fill="#1A7F5A" opacity={isInView ? 1 : 0}
          style={{ transition: "opacity 0.3s 0.3s" }} />
        <circle cx="400" cy="30" r="5" fill="#1A7F5A" opacity={isInView ? 1 : 0}
          style={{ transition: "opacity 0.3s 0.7s" }} />
        <circle cx="740" cy="30" r="5" fill="#1A7F5A" opacity={isInView ? 1 : 0}
          style={{ transition: "opacity 0.3s 1.1s" }} />
      </svg>
    </div>
  );
}
