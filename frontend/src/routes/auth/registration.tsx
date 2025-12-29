import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/registration")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <div>anythign!!</div>

      <div>anythign</div>

      <div>anythign</div>
    </div>
  );
}
