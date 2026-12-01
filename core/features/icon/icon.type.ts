/**
 * Something the host can render. SVG components from the bundler are objects.
 */
export type IconComponent = object;

export type IconMap = Record<string, IconComponent>;

export type IconSize = string;

export type IconProps = {
  name: string;
  size?: IconSize | number;
  role?: string;
};

export type IconAttrOptions = {
  role?: string;
  size?: IconSize | number;
};
