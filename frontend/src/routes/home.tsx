import Header from "@/components/structural/Header";
import useHistoryStore from "@/store/historyStore";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/home")({
  component: RouteComponent,
});

function RouteComponent() {
  const playHeaderAnimation = true;
  const { previous: prevPage } = useHistoryStore();

  return (
    <div className="w-screen min-h-screen bg-main-white">
      <Header appear={prevPage === "/auth/login"} />
    </div>
  );
}
