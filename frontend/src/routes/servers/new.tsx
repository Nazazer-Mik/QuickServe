import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/servers/new")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/servers/new"!</div>;
}
