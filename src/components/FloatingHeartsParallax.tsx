import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxHeartItem {
  id: number;
  left: string;
  top: string;
  size: number;
  depth: 1 | 2 | 3;
  opacity: number;
  color: string;
}

const PARALLAX_HEARTS: ParallaxHeartItem[] = [
  { id: 1, left: '7%', top: '18%', size: 22, depth: 1, opacity: 0.25, color: '#fb7185' },
  { id: 2, left: '89%', top: '22%', size: 28, depth: 2, opacity: 0.22, color: '#fbcfe8' },
  { id: 3, left: '14%', top: '48%', size: 32, depth: 3, opacity: 0.18, color: '#e8b4a0' },
  { id: 4, left: '84%', top: '54%', size: 20, depth: 1, opacity: 0.26, color: '#fda4af' },
  { id: 5, left: '10%', top: '76%', size: 26, depth: 2, opacity: 0.2, color: '#f43f5e' },
  { id: 6, left: '91%', top: '82%', size: 34, depth: 3, opacity: 0.18, color: '#fbcfe8' },
];

export function FloatingHeartsParallax({ enabled }: { enabled: boolean }) {
  const { scrollYProgress } = useScroll();
  const yLayer1 = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const yLayer2 = useTransform(scrollYProgress, [0, 1], [0, -210]);
  const yLayer3 = useTransform(scrollYProgress, [0, 1], [0, -320]);

  const layerMap = {
    1: yLayer1,
    2: yLayer2,
    3: yLayer3,
  };

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {PARALLAX_HEARTS.map((item) => (
        <motion.div
          key={item.id}
          style={{
            left: item.left,
            top: item.top,
            y: layerMap[item.depth],
            opacity: item.opacity,
            transformStyle: 'preserve-3d',
          }}
          animate={{
            y: [0, -10, 0],
            scale: [1, 1.07, 1],
            rotateY: [0, 32, 0],
          }}
          transition={{
            duration: 4.5 + item.id * 0.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute will-change-transform"
        >
          <svg
            width={item.size}
            height={item.size}
            viewBox="0 0 24 24"
            fill={item.color}
            style={{ filter: `drop-shadow(0 0 12px ${item.color})` }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
