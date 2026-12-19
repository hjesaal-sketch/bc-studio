"use client";

import Image, { ImageProps } from "next/image";
import { useCallback } from "react";

type Props = ImageProps & {
  className?: string;
};

export default function ProtectedImage({
  className = "",
  onContextMenu,
  ...props
}: Props) {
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
      className={`protected-image relative ${className}`}
      onContextMenu={handleContext}
      onDragStart={handleDrag}
      style={props.fill ? { position: "absolute", inset: 0 } : undefined}
    >
      <Image
        {...props}
        className={props.fill ? `object-cover ${className}` : className}
        draggable={false}
        onContextMenu={handleContext}
        style={{
          ...props.style,
          pointerEvents: "none",
          userSelect: "none",
        }}
      />
    </div>
  );
}