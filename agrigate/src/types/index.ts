/** A local image in /public with its intrinsic size (required by next/image). */
export interface ImageAsset {
  src: string;
  width: number;
  height: number;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  icon: ImageAsset;
}

export interface VisionFigure {
  id: string;
  className: string;
  person: ImageAsset;
}
