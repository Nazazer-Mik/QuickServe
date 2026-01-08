import Header from "@/components/structural/Header";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/faq")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="w-screen min-h-screen bg-main-white">
      <Header />
    </div>
  );
}
