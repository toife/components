import { cssPrefix, cssProperty } from "../../utils";
import type { IconAttrOptions, IconComponent, IconMap } from "./icon.type";

const isCssLength = (size: string | number) => typeof size === "number" || /^[\d.]/.test(size);

const toCssSize = (size: string | number) => {
  if (typeof size === "number" || /^\d+(\.\d+)?$/.test(String(size))) {
    return `${size}px`;
  }

  return String(size);
};

export const getIconAttrs = (options: IconAttrOptions) => {
  const size = options.size;
  const hasSize = size !== undefined && size !== "";
  const length = hasSize && isCssLength(size);

  return {
    class: [
      cssPrefix(["layer", "icon"]),
      cssPrefix("icon"),
      options.role ? cssPrefix(["role", options.role]) : "",
      hasSize && !length ? cssPrefix(["size", String(size)]) : "",
    ],
    style: length ? { [cssProperty("size")]: toCssSize(size) } : undefined,
  };
};

/**
 * Registry of named icons. A feature defines the icons it uses.
 * A name that is already registered is left as-is.
 */
class Icon {
  private readonly icons = new Map<string, IconComponent>();
  private readonly missing = new Set<string>();

  /**
   * Register `component` under `name`. Does nothing when that name exists.
   */
  define(name: string, component: IconComponent) {
    if (!name || this.icons.has(name)) return;

    this.icons.set(name, component);
    this.missing.delete(name);
  }

  /**
   * Register every entry. Existing names are left as-is.
   */
  defineMany(icons: IconMap) {
    for (const name of Object.keys(icons)) {
      this.define(name, icons[name]);
    }
  }

  /**
   * The component registered as `name`, or `undefined` when nobody defined it.
   */
  resolve(name: string): IconComponent | undefined {
    const found = this.icons.get(name);

    if (!found && name && !this.missing.has(name)) {
      this.missing.add(name);
      console.warn(`[icon] "${name}" is not defined`);
    }

    return found;
  }

  /**
   * Whether `name` was defined.
   */
  has(name: string) {
    return this.icons.has(name);
  }
}

export const icon = new Icon();

/**
 * Register one icon, or a set of icons.
 * A name that is already registered is left as-is.
 */
export function defineIcon(icons: IconMap): void;
export function defineIcon(name: string, component: IconComponent): void;
export function defineIcon(nameOrIcons: string | IconMap, component?: IconComponent) {
  if (typeof nameOrIcons === "string") {
    if (component) icon.define(nameOrIcons, component);
    return;
  }

  icon.defineMany(nameOrIcons);
}
