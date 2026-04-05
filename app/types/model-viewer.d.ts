// Type declaration for <model-viewer> web component
// https://modelviewer.dev/docs/index.html

import type { CSSProperties, DetailedHTMLProps, HTMLAttributes } from "react";

type ModelViewerProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  src?: string;
  alt?: string;
  poster?: string;
  "camera-controls"?: boolean | "";
  "auto-rotate"?: boolean | "";
  "auto-rotate-delay"?: number;
  "rotation-per-second"?: string;
  "shadow-intensity"?: string | number;
  "shadow-softness"?: string | number;
  "environment-image"?: string;
  exposure?: string | number;
  "camera-orbit"?: string;
  "field-of-view"?: string;
  ar?: boolean | "";
  "ar-modes"?: string;
  loading?: "auto" | "lazy" | "eager";
  style?: CSSProperties;
  className?: string;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerProps;
    }
  }
}
