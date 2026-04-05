'use client';

import { useEffect, useRef, useState } from 'react';

type ParallaxPanelProps = {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
};

export default function ParallaxPanel({
  children,
  className = '',
  intensity = 9,
}: ParallaxPanelProps) {
  const frameRef = useRef<number | null>(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
  });

  const animateTo = (transform: string) => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      setStyle({ transform });
    });
  };

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * intensity * 0.35;
    const rotateX = ((centerY - y) / centerY) * intensity * 0.35;

    animateTo(`perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.008, 1.008, 1.008)`);
  };

  const reset = () => {
    animateTo('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <div
      className={`parallax-panel ${className}`.trim()}
      style={style}
      onMouseMove={onMove}
      onMouseLeave={reset}
      onBlur={reset}
    >
      {children}
    </div>
  );
}
