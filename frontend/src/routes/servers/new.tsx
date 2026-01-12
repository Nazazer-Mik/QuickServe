import BackButton from "@/components/servers/new/BackButton";
import { EntranceAnimation } from "@/components/servers/new/EntranceAnimation";
import GameButton from "@/components/servers/new/GameButton";
import HeadText from "@/components/servers/new/HeadText";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence } from "motion/react";
import React, { type ReactNode } from "react";

export const Route = createFileRoute("/servers/new")({
  component: RouteComponent,
});

function RouteComponent() {
  // pageNum: 1 - game; 2 - version; 3 - password;
  const [pageNum, setPageNum] = React.useState(1);
  const [oldPageNum, setOldPageNum] = React.useState(1);
  const navigate = useNavigate({ from: "/servers/new" });

  const processBack = () => {
    if (pageNum === 1) {
      navigate({ to: "/servers" });
    } else {
      setPageNum((s) => s - 1);
    }
  };

  const pages: Record<number, ReactNode> = {
    1: (
      <>
        <EntranceAnimation delay={0}>
          <BackButton onClick={processBack} />
          <HeadText>Which game would you like to host server for?</HeadText>
        </EntranceAnimation>
        <EntranceAnimation delay={0.5}>
          <div className="grid grid-cols-2 gap-8 w-fit">
            <GameButton
              name="Minecraft"
              icon="/minecraft.png"
              onClick={() => setPageNum((s) => s + 1)}
            />
            <GameButton name="Terraria" icon="/terraria.png" />
            <GameButton name="Factorio" icon="/factorio.png" />
            <GameButton name="Mindustry" icon="/mindustry.png" />
          </div>
        </EntranceAnimation>
      </>
    ),
    2: (
      <>
        <EntranceAnimation delay={0}>
          <BackButton onClick={processBack} />
          <HeadText>Which version of server would you like?</HeadText>
        </EntranceAnimation>
        <EntranceAnimation delay={0.5}>/</EntranceAnimation>
      </>
    ),
  };
  const [page, setPage] = React.useState<ReactNode>(pages[pageNum]);

  React.useEffect(() => {
    setTimeout(() => {
      setOldPageNum(pageNum);
      setPage(pages[pageNum]);
    }, 1000);
  }, [pageNum]);

  return (
    <div className="w-screen min-h-screen overflow-hidden bg-linear-to-br from-cyan-500 to-green-500 bg-size-[300%] animate-bgmovement flex justify-center items-center flex-col">
      <AnimatePresence>{pageNum === oldPageNum && page}</AnimatePresence>
    </div>
  );
}
