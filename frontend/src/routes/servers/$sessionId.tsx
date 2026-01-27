import { Button } from "@/components/retroui/Button";
import { Text } from "@/components/retroui/Text";
import { Textarea } from "@/components/retroui/Textarea";
import ActionPanel from "@/components/servers/id/ActionPanel";
import GameTitle from "@/components/servers/id/GameTitle";
import PlayerCounter from "@/components/servers/id/PlayerCounter";
import StatsCard from "@/components/servers/id/StatsCard";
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
      <div className="w-full flex justify-center items-center mt-15">
        <div className="flex flex-row justify-center gap-10 w-[60vw]">
          <div className="w-full">
            <GameTitle
              title="University Team"
              game="Minecraft"
              version="1.21.2"
              status="crashed"
            />
            <div className="flex flex-row justify-between items-stretch gap-5">
              <ActionPanel />
              <Textarea
                className={`bg-main-black border-main-white border-4 text-main-yellow font-[Source_Code_Pro] 
                    resize-none text-sm shadow-[5px_5px_1px_rgba(0_0_0_/_1)]`}
                value={"$> console.log('text'); \n$> text"}
                disabled
              />
              <div className="flex flex-col justify-between items-center">
                <StatsCard
                  info="75 hours"
                  description="uptime"
                  color="bg-main-red"
                />
                <StatsCard
                  info="18 Sep 2026"
                  description="created"
                  color="bg-main-yellow"
                />
              </div>
            </div>
          </div>
          <PlayerCounter players={0} maxPlayers={10} />
        </div>
      </div>
    </motion.div>
  );
}
