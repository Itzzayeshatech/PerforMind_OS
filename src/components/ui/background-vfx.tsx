'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function BackgroundVFX() {
  const [mounted, setMounted] = useState(false);
  const [streams, setStreams] = useState<{ x: string, y: string, duration: number, delay: number }[]>([]);

  useEffect(() => {
    setMounted(true);
    const newStreams = [...Array(20)].map(() => ({
      x: Math.random() * 100 + "%",
      y: Math.random() * 100 + "%",
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 10
    }));
    setStreams(newStreams);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      <div className="absolute inset-0 bg-black" />
      
      {/* Dynamic Data Streams */}
      {streams.map((stream, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            y: stream.y, 
            x: stream.x 
          }}
          animate={{ 
            opacity: [0, 0.5, 0],
            y: [null, "-100%"],
            transition: { 
              duration: stream.duration, 
              repeat: Infinity, 
              ease: "linear",
              delay: stream.delay
            }
          }}
          className="absolute w-[2px] h-20 bg-gradient-to-t from-transparent via-primary/30 to-transparent"
        />
      ))}

      {/* Floating Blobs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -80, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-500/5 blur-[150px] rounded-full"
      />

      {/* Grid Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
    </div>
  );
}
