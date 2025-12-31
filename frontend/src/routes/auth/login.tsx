import RectBg from "@/components/animation/RectBg";
import { Button } from "@/components/retroui/Button";
import { createFileRoute } from "@tanstack/react-router";
import React from "react";

export const Route = createFileRoute("/auth/login")({
  component: RouteComponent,
});

function RouteComponent() {
  const [bgActive, setBgActive] = React.useState<boolean>(false);

  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <RectBg active={bgActive} />
      <Button onClick={() => setBgActive(true)}>Login</Button>
    </div>
  );
}
