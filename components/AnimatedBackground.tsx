'use client';

import React, { useEffect, useState } from 'react';

export default function AnimatedBackground() {
  const [mousePos, setMousePos] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#050507]">
      {/* Soft Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      {/* Mouse / Touch Following Glow */}
      <div
        className="absolute w-[350px] h-[350px] rounded-full blur-[100px] bg-purple-600/15 transition-transform duration-300 ease-out pointer-events-none"
        style={{
          transform: `translate(${mousePos.x - 175}px, ${mousePos.y - 175}px)`,
        }}
      />

      {/* Slowly moving ambient gradient blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-900/20 rounded-full blur-[120px] animate-pulse duration-10000" />
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-violet-600/15 rounded-full blur-[100px] animate-pulse duration-7000" />
      <div className="absolute -bottom-20 left-1/4 w-[500px] h-[500px] bg-indigo-950/30 rounded-full blur-[140px]" />

      {/* Light beam accents */}
      <div className="absolute top-0 right-1/4 w-px h-96 bg-gradient-to-b from-purple-500/0 via-purple-500/20 to-purple-500/0 transform -rotate-45" />
      <div className="absolute top-1/2 left-10 w-px h-80 bg-gradient-to-b from-indigo-500/0 via-purple-400/15 to-indigo-500/0 transform rotate-12" />

      {/* Floating subtle glowing particles */}
      <div className="absolute top-[15%] left-[20%] w-1.5 h-1.5 rounded-full bg-purple-400/40 blur-[1px] animate-ping duration-[4000ms]" />
      <div className="absolute top-[45%] right-[15%] w-2 h-2 rounded-full bg-violet-400/30 blur-[1px] animate-ping duration-[6000ms]" />
      <div className="absolute bottom-[25%] left-[40%] w-1 h-1 rounded-full bg-purple-300/50 blur-[0.5px] animate-pulse duration-[3000ms]" />
      <div className="absolute top-[75%] right-[35%] w-1.5 h-1.5 rounded-full bg-indigo-400/40 blur-[1px]" />
    </div>
  );
}
