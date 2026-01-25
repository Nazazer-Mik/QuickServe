import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";

export const Route = createFileRoute("/servers/$sessionId")({
  component: RouteComponent,
});

function RouteComponent() {
  const { sessionId } = Route.useParams();
  return (
    <motion.div
      className="w-full min-h-screen overflow-x-hidden"
      initial={{ backgroundColor: "#f5f5f5" }}
      animate={{ backgroundColor: "#989898" }}
      transition={{ duration: 1 }}
    >
      <Header />
      <HeaderSpacer />
      <div className="w-full">{sessionId}</div>
    </motion.div>
  );
}
