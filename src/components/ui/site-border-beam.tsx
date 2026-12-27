import React from "react";
import BorderBeam from "./border-beam-search";

interface SiteBorderBeamProps {
  children: React.ReactNode;
  className?: string;
  borderRadius?: number;
  duration?: number;
  active?: boolean;
}

export default function SiteBorderBeam({
  children,
  className,
  borderRadius = 16,
  duration = 3.8,
  active = true,
}: SiteBorderBeamProps) {
  return (
    <BorderBeam
      size="md"
      colorVariant="forest"
      theme="light"
      duration={duration}
      active={active}
      borderRadius={borderRadius}
      strength={0.72}
      saturation={1}
      glowSize={0.75}
      staticColors={false}
      className={className ? `relative ${className}` : "relative"}
    >
      {children}
    </BorderBeam>
  );
}
