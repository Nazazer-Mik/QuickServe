import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/servers/new")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="w-screen min-h-screen overflow-hidden bg-linear-to-br from-cyan-500 to-green-500 bg-size-[300%] animate-bgmovement"></div>
  );
}
