export type ContextualPoint = {
  x: number;
  y: number;
};

export type ContextualPointer = {
  clientX: number;
  clientY: number;
};

export type ContextualProps = {
  keepalive?: boolean;
  visible?: boolean;
  backdrop?: "display" | "none" | "transparent";
  point?: ContextualPoint;
  event?: ContextualPointer;
  style?: unknown;
  class?: unknown;
  duration?: number;
  teleport?: string;
};

export type ContextualEvent = { (e: "close", type?: string): void };
