export type RouteStack = {
  name: string;
  component: unknown;
  stack: RouteStack[];
  /** Unique identity: leaf pages use path+hash, layouts use route `name`. */
  key: string;
  /** Location `fullPath` when this entry was last activated. */
  fullPath: string;
};
