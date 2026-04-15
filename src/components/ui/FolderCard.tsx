import React from 'react';
import styles from './FolderCard.module.css';

interface FolderCardProps {
  /** Content rendered in the main body (right column) of the folder */
  children: React.ReactNode;
  /** Optional content for the left tab strip (icon, label, etc.) */
  tabContent?: React.ReactNode;
  /** Background color of the entire folder shape. Default: milk (#faf7f2) */
  color?: string;
  className?: string;
  style?: React.CSSProperties;
  [key: string]: unknown;
}

/**
 * FolderCard — Reusable folder-shaped card.
 *
 * Shape: 240 × 168px, SVG clip-path with:
 *   - Left tab column  (x 6–96,   y 6–162)
 *   - Right body column (x 96–234, y 36–162)
 *   - Bezier connector at the top
 *
 * Shadow pattern: filter on outer wrapper, clip-path on inner div,
 * so drop-shadow bleds freely around the shape.
 *
 * Usage:
 *   <FolderCard color="#faf7f2" tabContent={<Icon />}>
 *     <p>Body content</p>
 *   </FolderCard>
 */
export default function FolderCard({
  children,
  tabContent,
  color = '#faf7f2',
  className = '',
  style,
  ...rest
}: FolderCardProps) {
  return (
    /* Outer: shadow only */
    <div className={`${styles.wrapper} ${className}`} style={style} {...rest}>
      {/* Inner: clip-path + background */}
      <div
        className={styles.folder}
        style={{ '--folder-color': color } as React.CSSProperties}
      >
        {tabContent && (
          <div className={styles.tabArea} aria-hidden="true">
            {tabContent}
          </div>
        )}
        <div className={styles.bodyArea}>
          {children}
        </div>
      </div>
    </div>
  );
}
