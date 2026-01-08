import Header from "@/components/structural/Header";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/home")({
  component: RouteComponent,
});

function RouteComponent() {
  const playHeaderAnimation = true;

  return (
    <div className="w-screen min-h-screen bg-main-white">
      <Header appear={true} />
    </div>
  );
}
