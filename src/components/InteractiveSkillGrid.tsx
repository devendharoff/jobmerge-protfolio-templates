import React, { useState, useRef, useMemo, useEffect } from 'react';

interface InteractiveSkillGridProps {
  images: { src: string }[];
  columns?: number;
  rows?: number;
  gap?: number;
  rounded?: number;
  cardFill?: string;
  cardBorder?: string;
  shadow?: boolean;
  glow?: boolean;
  logoScale?: number;
  perspective?: number;
}

export const InteractiveSkillGrid: React.FC<InteractiveSkillGridProps> = ({
  images = [],
  columns = 6,
  rows = 3,
  gap = 14,
  rounded = 16,
  cardFill = "rgba(15, 15, 20, 0.85)",
  cardBorder = "rgba(255, 255, 255, 0.2)",
  shadow = false,
  glow = false,
  logoScale = 4,
  perspective = 1000
}) => {
  const G = Math.max(1, Math.round(columns));
  const te = Math.max(1, Math.round(rows));
  const totalCells = G * te;

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const neighbors = useMemo(() => {
    if (hoveredIdx === null) return [];
    const list: number[] = [];
    if (hoveredIdx % G !== 0) list.push(hoveredIdx - 1);
    if (hoveredIdx % G !== G - 1) list.push(hoveredIdx + 1);
    list.push(hoveredIdx - G);
    list.push(hoveredIdx + G);
    return list.filter((idx) => idx >= 0 && idx < totalCells);
  }, [hoveredIdx, G, totalCells]);

  const handlePointerEnter = (idx: number) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setHoveredIdx(idx);
  };

  const handlePointerLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setHoveredIdx(null);
    }, 200);
  };

  const logoScalePercent = Math.min(10, Math.max(1, Math.round(logoScale))) * 20;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box"
      }}
    >
      <div
        onPointerLeave={handlePointerLeave}
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${G}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${te}, minmax(0, 1fr))`,
          gap: gap,
          width: "100%",
          height: "100%",
          transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg)`,
          transformStyle: "preserve-3d"
        }}
      >
        {Array.from({ length: totalCells }).map((_, idx) => {
          const isHovered = hoveredIdx === idx;
          const isNeighbor = !isHovered && neighbors.includes(idx);
          const currentImage = images[idx % images.length]?.src || "";

          return (
            <div
              key={idx}
              onPointerEnter={() => handlePointerEnter(idx)}
              className={[
                "ag-card",
                shadow && "ag-shadow",
                isHovered && "ag-big",
                isNeighbor && "ag-small",
                glow && isHovered && "ag-glow-big",
                glow && isNeighbor && "ag-glow-small"
              ]
                .filter(Boolean)
                .join(" ")}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px 12px",
                background: cardFill,
                border: `1px solid ${cardBorder}`,
                borderRadius: rounded,
                boxSizing: "border-box",
                minWidth: 0,
                minHeight: 0,
                overflow: "visible",
                zIndex: isHovered ? totalCells + 1 : idx + 1,
                cursor: "pointer"
              }}
            >
              <img
                src={currentImage}
                alt=""
                draggable={false}
                style={{
                  width: `${logoScalePercent}%`,
                  height: `${logoScalePercent}%`,
                  objectFit: "contain",
                  display: "block",
                  margin: "0 auto",
                  userSelect: "none",
                  pointerEvents: "none"
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
