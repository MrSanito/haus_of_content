import type { ReactNode } from 'react';
import { BRAND_COLORS, type ArtName } from '@/data/content';

const { pink: P, sun: Y, lilac: L, tang: O, ink: K, blush: B, white: W } = BRAND_COLORS;

const ART_DEFINITIONS: Record<ArtName, { bg: string; shapes: ReactNode }> = {
  play: {
    bg: Y,
    shapes: (
      <>
        <circle cx={50} cy={50} r={36} fill={K} />
        <path d="M40 32L70 50L40 68Z" fill={Y} />
      </>
    ),
  },
  eye: {
    bg: L,
    shapes: (
      <>
        <path d="M8 50Q50 5 92 50Q50 95 8 50" fill={W} />
        <circle cx={50} cy={50} r={20} fill={K} />
        <circle cx={50} cy={50} r={9} fill={P} />
      </>
    ),
  },
  heart: {
    bg: K,
    shapes: <path d="M50 82L18 50C2 30 30 8 50 32C70 8 98 30 82 50Z" fill={P} />,
  },
  arch: {
    bg: L,
    shapes: (
      <>
        <path d="M12 100V50a38 38 0 0176 0v50Z" fill={K} />
        <path d="M26 100V50a24 24 0 0148 0v50Z" fill={Y} />
        <path d="M39 100V52a11 11 0 0122 0v48Z" fill={P} />
      </>
    ),
  },
  rings: {
    bg: B,
    shapes: (
      <>
        <path d="M0 0A100 100 0 01100 100H0Z" fill={P} />
        <path d="M0 35A65 65 0 0165 100H0Z" fill={Y} />
        <path d="M0 65A35 35 0 0135 100H0Z" fill={K} />
      </>
    ),
  },
  star: {
    bg: O,
    shapes: <path d="M50 5Q55 45 95 50Q55 55 50 95Q45 55 5 50Q45 45 50 5" fill={W} />,
  },
  flower: {
    bg: Y,
    shapes: (
      <>
        <path
          d="M50 50Q5 50 8 8Q50 5 50 50Q50 5 92 8Q95 50 50 50Q95 50 92 92Q50 95 50 50Q50 95 8 92Q5 50 50 50"
          fill={K}
        />
        <circle cx={50} cy={50} r={11} fill={O} />
      </>
    ),
  },
  sun: {
    bg: O,
    shapes: (
      <>
        <path d="M20 100a30 30 0 0160 0Z" fill={Y} />
        <path d="M45 50L50 10L55 50ZM28 62L5 30L38 52ZM72 62L95 30L62 52Z" fill={W} />
      </>
    ),
  },
  person: {
    bg: Y,
    shapes: (
      <>
        <circle cx={50} cy={35} r={18} fill={K} />
        <path d="M15 100a35 38 0 0170 0Z" fill={P} />
      </>
    ),
  },
  chat: {
    bg: B,
    shapes: (
      <>
        <path d="M15 25H85V68H45L25 86V68H15Z" fill={P} />
        <circle cx={32} cy={47} r={6} fill={W} />
        <circle cx={50} cy={47} r={6} fill={W} />
        <circle cx={68} cy={47} r={6} fill={W} />
      </>
    ),
  },
  home: {
    bg: B,
    shapes: (
      <>
        <path d="M15 100V45L50 12L85 45V100Z" fill={P} />
        <path d="M38 100V75a12 12 0 0124 0v25Z" fill={Y} />
      </>
    ),
  },
  lips: {
    bg: B,
    shapes: (
      <>
        <path d="M38 45V20Q62 8 62 20V45Z" fill={P} />
        <path d="M32 45H68V92H32Z" fill={K} />
        <path d="M35 45H65V56H35Z" fill={Y} />
      </>
    ),
  },
};

interface ArtTileProps {
  name: ArtName;
}

export function ArtTile({ name }: ArtTileProps) {
  const { bg, shapes } = ART_DEFINITIONS[name];

  return (
    <svg className="tile" viewBox="0 0 100 100" aria-hidden="true">
      <rect width={100} height={100} fill={bg} />
      {shapes}
    </svg>
  );
}
