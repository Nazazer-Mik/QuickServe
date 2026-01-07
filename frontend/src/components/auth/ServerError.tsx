import type { ReactNode } from "react";

export default function ServerError({ children }: { children: ReactNode }) {
  return (
    <>{children && <p className="text-red-500 font-medium">{children}</p>}</>
  );
}
