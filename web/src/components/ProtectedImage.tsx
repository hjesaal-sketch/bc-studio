"use client";

import Image, { ImageProps } from "next/image";
import { useCallback } from "react";

type Props = ImageProps & {
  className?: string;
};

/**
 * Artwork image with basic protection against casual download:
 * - blocks right-click context menu
 * - blocks drag
 * - blocks text selection on the image
 * Note: determined users can still capture via screenshot / devtools.
 */
export default function ProtectedImage({ className = "", onContextMenu, ...props }: Props) {
  const handleContext = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      onContextMenu?.(e);
    },
    [onContextMenu]
  );

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  return (
    <div
      className={`protected-image ${className}`}
      onContextMenu={handleContext}
      onDragStart={handleDrag}
    >
      <Image
        {...props}
        draggable={false}
        onContextMenu={handleContext}
        style={{ ...props.style, pointerEvents: "none", userSelect: "none" }}
      />
    </div>
  );
}
