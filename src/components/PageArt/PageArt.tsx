import type { ReactNode } from 'react';
import './PageArt.css';

/**
 * A page intro with an illustration beside it (How it works, Communities).
 * Big screens: the intro on the left, a square picture in the empty space on the right.
 * Phones: the picture comes first, as a wide banner, so it doesn't push the page down too far.
 */
export function PageArt({ small, large, children }: { small: string; large: string; children: ReactNode }) {
  return (
    <div className="page-art">
      {children}
      <img
        className="page-art__img"
        src={small}
        srcSet={`${small} 600w, ${large} 1000w`}
        sizes="(min-width: 56rem) 26rem, 100vw"
        width={1000}
        height={1000}
        alt=""
        decoding="async"
        fetchPriority="high"
      />
    </div>
  );
}
