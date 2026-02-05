import { Button } from "@/components/retroui/Button";
import type { ReactNode } from "react";

export default function VersionButton(props: {
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Button className="bg-main-white" onClick={props.onClick}>
      {props.children === "latest" ? "" : "v"}
      {props.children}
    </Button>
  );
}
