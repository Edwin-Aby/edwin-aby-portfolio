/* Photographs go through Next's image resizer, so these widths must be the ones listed in next.config.ts. */
const widths = [256, 384, 640, 828, 1200, 1920, 2400];
export const resized = (src: string, width: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
export const srcSet = (src: string) => widths.map((width) => `${resized(src, width)} ${width}w`).join(", ");

type Props = { src: string; alt: string; sizes: string; first?: boolean; fill?: boolean; className?: string; active?: boolean; /** Which part stays in view when the box crops it, such as "70% 50%". */ focus?: string };

/** A picture that fills its box. Everything but the first one on a page waits until it is near the screen. */
export function Photo({ src, alt, sizes, first, className = "", active, focus }: Props) {
  return <img className={`fill ${className}`} src={resized(src, 828)} srcSet={srcSet(src)} sizes={sizes} alt={alt} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} decoding="async" data-active={active} style={focus ? { objectPosition: focus } : undefined} />;
}
