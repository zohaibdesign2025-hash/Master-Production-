import { motion } from 'motion/react';

export interface LogoTile {
  id: string;
  arm: 'top' | 'right' | 'bottom' | 'left';
  cx: number;
  cy: number;
  w: number;
  h: number;
  angle: number;
  role: 'red' | 'contrast';
  entryX: number;
  entryY: number;
  delay: number;
}

const LOGO_TILES: LogoTile[] = [
  // Top V-arm (pointing down)
  { id: 't-apex', arm: 'top', cx: 60, cy: 43, w: 11.5, h: 11.5, angle: 45, role: 'contrast', entryX: 0, entryY: -54, delay: 0.18 },
  { id: 't-l1', arm: 'top', cx: 50, cy: 33, w: 11, h: 9.2, angle: 45, role: 'red', entryX: -24, entryY: -52, delay: 0.28 },
  { id: 't-r1', arm: 'top', cx: 70, cy: 33, w: 9.2, h: 11, angle: 45, role: 'red', entryX: 24, entryY: -52, delay: 0.28 },
  { id: 't-l2', arm: 'top', cx: 41.5, cy: 24.5, w: 10.5, h: 6.2, angle: 45, role: 'contrast', entryX: -40, entryY: -64, delay: 0.38 },
  { id: 't-r2', arm: 'top', cx: 78.5, cy: 24.5, w: 6.2, h: 10.5, angle: 45, role: 'contrast', entryX: 40, entryY: -64, delay: 0.38 },

  // Left >-arm (pointing right)
  { id: 'l-apex', arm: 'left', cx: 43, cy: 60, w: 11.5, h: 11.5, angle: 45, role: 'red', entryX: -54, entryY: 0, delay: 0.22 },
  { id: 'l-t1', arm: 'left', cx: 33, cy: 50, w: 9.2, h: 11, angle: 45, role: 'red', entryX: -52, entryY: -24, delay: 0.32 },
  { id: 'l-b1', arm: 'left', cx: 33, cy: 70, w: 11, h: 9.2, angle: 45, role: 'red', entryX: -52, entryY: 24, delay: 0.32 },
  { id: 'l-t2', arm: 'left', cx: 24.5, cy: 41.5, w: 6.2, h: 10.5, angle: 45, role: 'red', entryX: -64, entryY: -40, delay: 0.42 },
  { id: 'l-b2', arm: 'left', cx: 24.5, cy: 78.5, w: 10.5, h: 6.2, angle: 45, role: 'red', entryX: -64, entryY: 40, delay: 0.42 },

  // Right <-arm (pointing left)
  { id: 'r-apex', arm: 'right', cx: 77, cy: 60, w: 11.5, h: 11.5, angle: 45, role: 'contrast', entryX: 54, entryY: 0, delay: 0.26 },
  { id: 'r-t1', arm: 'right', cx: 87, cy: 50, w: 11, h: 9.2, angle: 45, role: 'red', entryX: 52, entryY: -24, delay: 0.36 },
  { id: 'r-b1', arm: 'right', cx: 87, cy: 70, w: 9.2, h: 11, angle: 45, role: 'red', entryX: 52, entryY: 24, delay: 0.36 },
  { id: 'r-t2', arm: 'right', cx: 95.5, cy: 41.5, w: 10.5, h: 6.2, angle: 45, role: 'red', entryX: 64, entryY: -40, delay: 0.46 },
  { id: 'r-b2', arm: 'right', cx: 95.5, cy: 78.5, w: 6.2, h: 10.5, angle: 45, role: 'red', entryX: 64, entryY: 40, delay: 0.46 },

  // Bottom ^-arm (pointing up)
  { id: 'b-apex', arm: 'bottom', cx: 60, cy: 77, w: 11.5, h: 11.5, angle: 45, role: 'red', entryX: 0, entryY: 54, delay: 0.3 },
  { id: 'b-l1', arm: 'bottom', cx: 50, cy: 87, w: 9.2, h: 11, angle: 45, role: 'red', entryX: -24, entryY: 52, delay: 0.4 },
  { id: 'b-r1', arm: 'bottom', cx: 70, cy: 87, w: 11, h: 9.2, angle: 45, role: 'red', entryX: 24, entryY: 52, delay: 0.4 },
  { id: 'b-l2', arm: 'bottom', cx: 41.5, cy: 95.5, w: 6.2, h: 10.5, angle: 45, role: 'red', entryX: -40, entryY: 64, delay: 0.5 },
  { id: 'b-r2', arm: 'bottom', cx: 78.5, cy: 95.5, w: 10.5, h: 6.2, angle: 45, role: 'red', entryX: 40, entryY: 64, delay: 0.5 },
];

interface MasterProductionLogoProps {
  size?: number;
  tone?: 'light' | 'dark';
  monochromeWhite?: boolean;
  animateTiles?: boolean;
  className?: string;
}

export function MasterProductionLogo({
  size = 96,
  tone = 'light',
  monochromeWhite = false,
  animateTiles = false,
  className = '',
}: MasterProductionLogoProps) {
  const redColor = monochromeWhite ? '#FFFFFF' : '#DC1E2D';
  const contrastColor = monochromeWhite
    ? '#FFFFFF'
    : tone === 'dark'
    ? '#FFFFFF'
    : '#0D0E12';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="Master Production Logo"
      className={className}
    >
      {LOGO_TILES.map((tile) => {
        const fill = tile.role === 'red' ? redColor : contrastColor;
        const x = tile.cx - tile.w / 2;
        const y = tile.cy - tile.h / 2;

        if (!animateTiles) {
          return (
            <rect
              key={tile.id}
              x={x}
              y={y}
              width={tile.w}
              height={tile.h}
              rx={2.1}
              fill={fill}
              transform={`rotate(${tile.angle} ${tile.cx} ${tile.cy})`}
            />
          );
        }

        return (
          <motion.g
            key={tile.id}
            initial={{
              opacity: 0,
              x: tile.entryX,
              y: tile.entryY,
              scale: 0.35,
            }}
            animate={{
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
            }}
            transition={{
              type: 'spring',
              stiffness: 320,
              damping: 24,
              delay: tile.delay,
            }}
          >
            <rect
              x={x}
              y={y}
              width={tile.w}
              height={tile.h}
              rx={2.1}
              fill={fill}
              transform={`rotate(${tile.angle} ${tile.cx} ${tile.cy})`}
            />
          </motion.g>
        );
      })}
    </svg>
  );
}
