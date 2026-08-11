'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useMotionValue, animate } from 'framer-motion';
import { Code2, Rocket, RefreshCw } from 'lucide-react';
import { AVATAR_URL } from '@/data/projects';

export default function HeroAvatar() {
  const { scrollY } = useScroll();

  // Continuous auto-rotation value (0 to 360 degrees)
  const autoAngle = useMotionValue(0);

  useEffect(() => {
    // Animate autoAngle continuously for a smooth, infinite rotation loop
    const controls = animate(autoAngle, 360, {
      duration: 35, // 35 seconds per full rotation for a slow, premium look
      ease: 'linear',
      repeat: Infinity,
    });
    return () => controls.stop();
  }, [autoAngle]);

  // Scroll angle transform (0 to 360 degrees as scroll goes from 0 to 1000px)
  const scrollAngle = useTransform(scrollY, [0, 1000], [0, 360]);

  // Combined rotation angles for the 3 float badges (combining auto-rotation and scroll-rotation)
  // Badge 1 (Create) starts at 0 deg offset
  const angle1 = useTransform([autoAngle, scrollAngle], ([a, s]) => (a as number) + (s as number));
  // Badge 2 (Deploy) starts at 120 deg offset
  const angle2 = useTransform([autoAngle, scrollAngle], ([a, s]) => (a as number) + (s as number) + 120);
  // Badge 3 (Repeat) starts at 240 deg offset
  const angle3 = useTransform([autoAngle, scrollAngle], ([a, s]) => (a as number) + (s as number) + 240);

  // Counter-rotate the inner badges so they always stay upright
  const counterAngle1 = useTransform(angle1, (v) => -v);
  const counterAngle2 = useTransform(angle2, (v) => -v);
  const counterAngle3 = useTransform(angle3, (v) => -v);

  return (
    <div className="home-hero__avatar-wrap" style={{ position: 'relative' }}>
      <div className="home-hero__avatar-ring">
        <Image
          src={AVATAR_URL}
          alt="Ashwani Vishwakarma - Software Developer"
          width={260}
          height={260}
          priority
          className="home-hero__avatar"
        />
      </div>

      {/* Orbiting float 1: Create */}
      <motion.div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 0,
          height: 0,
          rotate: angle1,
        }}
      >
        <div
          style={{
            position: 'absolute',
            transform: 'translate(-50%, -50%) translateX(var(--orbit-radius-1, 175px))',
          }}
        >
          <motion.div 
            style={{ rotate: counterAngle1 }}
            whileHover={{ scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          >
            <div 
              className="home-hero__float home-hero__float--create" 
              style={{ position: 'relative', top: 'auto', left: 'auto', right: 'auto', bottom: 'auto' }}
            >
              <Code2 size={18} style={{ color: 'var(--blue)' }} aria-hidden="true" /> Create
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Orbiting float 2: Deploy */}
      <motion.div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 0,
          height: 0,
          rotate: angle2,
        }}
      >
        <div
          style={{
            position: 'absolute',
            transform: 'translate(-50%, -50%) translateX(var(--orbit-radius-2, 195px))',
          }}
        >
          <motion.div 
            style={{ rotate: counterAngle2 }}
            whileHover={{ scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          >
            <div 
              className="home-hero__float home-hero__float--deploy" 
              style={{ position: 'relative', top: 'auto', left: 'auto', right: 'auto', bottom: 'auto' }}
            >
              <Rocket size={18} style={{ color: 'var(--green)' }} aria-hidden="true" /> Deploy
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Orbiting float 3: Repeat */}
      <motion.div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 0,
          height: 0,
          rotate: angle3,
        }}
      >
        <div
          style={{
            position: 'absolute',
            transform: 'translate(-50%, -50%) translateX(var(--orbit-radius-3, 170px))',
          }}
        >
          <motion.div 
            style={{ rotate: counterAngle3 }}
            whileHover={{ scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          >
            <div 
              className="home-hero__float home-hero__float--repeat" 
              style={{ position: 'relative', top: 'auto', left: 'auto', right: 'auto', bottom: 'auto' }}
            >
              <RefreshCw size={18} style={{ color: 'var(--purple)' }} aria-hidden="true" /> Repeat
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
