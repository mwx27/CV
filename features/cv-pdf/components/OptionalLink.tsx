import type { ComponentProps, ReactNode } from "react";
import { Link } from "@react-pdf/renderer";

type LinkStyle = ComponentProps<typeof Link>["style"];

export function OptionalLink({ src, style, children }: { src?: string; style?: LinkStyle; children: ReactNode }) {
  return src ? <Link src={src} style={style}>{children}</Link> : <>{children}</>;
}
