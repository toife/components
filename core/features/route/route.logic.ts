/** Path + hash only — query-only rematches (e.g. shell `__shell`) must not remount. */
export function routeStackPathKey(fullPath: string): string {
  const query = fullPath.indexOf("?");
  const hash = fullPath.indexOf("#");
  const pathEnd = query >= 0 ? query : fullPath.length;
  const path = fullPath.slice(0, pathEnd);
  const suffix = hash >= 0 ? fullPath.slice(hash) : "";

  return path + suffix;
}

/** Leaf pages are unique by path+hash; layout segments stay unique by route name. */
export const getRouteStackKey = (name: string, isLeaf: boolean, fullPath: string): string =>
  isLeaf && fullPath ? routeStackPathKey(fullPath) : name;
