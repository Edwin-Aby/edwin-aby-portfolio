import { Photo } from "./photo";

/** A poster; on devices with a pointer the script fades a short silent clip in over it. */
export const Preview = ({ poster, preview, alt, sizes }: { poster: string; preview?: string; alt: string; sizes: string }) =>
  <><Photo src={poster} alt={alt} sizes={sizes} className="media-image" />{preview && <span hidden data-preview={preview} />}</>;
