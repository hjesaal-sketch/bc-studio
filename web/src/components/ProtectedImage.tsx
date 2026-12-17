"use client";

import Image, { ImageProps } from "next/image";
import { useCallback } from "react";

type Props = ImageProps & {
  className?: string;
};

/**
 * Imagen de obra con protección básica:
 * - bloquea clic derecho
 * - bloquea arrastre
 */
export default function ProtectedImage({ className = "", onContextMenu, ...props }: Props) {
  const handleContext = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      if (onContextMenu) {
        onContextMenu(e as React.MouseEvent<HTMLImageElement>);
      }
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