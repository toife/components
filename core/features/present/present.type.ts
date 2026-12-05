export type PresentPlacement = "top" | "left" | "right" | "center" | "bottom" | "point";

export type PresentPoint = {
  x: number;
  y: number;
};

// Present props
export type PresentProps = {
  keepalive?: boolean;
  visible?: boolean;
  backdrop?: "display" | "none" | "transparent";
  placement?: PresentPlacement;
  /** Viewport point for `placement="point"` (`x` / `y`, px). */
  point?: PresentPoint;
  style?: unknown;
  class?: unknown;
  bounce?: number | string | boolean;
  duration?: number;
  teleport?: string;
};

// Present emit
export type PresentEvent = { (e: "close", type?: string): void };

// Render options
// Parameters for render function
export type RenderOptions = {
  backdropTransitionDuration?: string;
  backdropOpacity?: number;
  presentTransitionDuration?: string;
  presentTranslate?: string;
  presentOpacity?: number;
};

export type PresentStyles = {
  backdropTransitionDuration: string;
  backdropOpacity: number | undefined;
  presentTransitionDuration: string;
  presentTranslate: string;
  presentOpacity: number;
};

export type PresentBackdropAttrOptions = {
  zIndex: number;
  backdropTransitionDuration: string;
  backdropOpacity?: number;
};
export type PresentAttrOptions = {
  zIndex: number;
  presentTransitionDuration: string;
  presentTranslate: string;
  presentOpacity: number;
  className?: unknown;
  placement: string;
  point?: PresentPoint;
  style?: unknown;
};
