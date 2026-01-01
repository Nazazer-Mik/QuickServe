import type { ReactNode } from "react";

export default function ErrorWrapper({ children }: { children?: ReactNode }) {
  return <p className="text-sm text-red-500">{children}</p>;
}
