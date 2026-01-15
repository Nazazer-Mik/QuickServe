import { Button } from "@/components/retroui/Button";
import { Input } from "@/components/retroui/Input";
import { Progress } from "@/components/retroui/Progress";
import { Text } from "@/components/retroui/Text";
import BackButton from "@/components/servers/new/BackButton";
import { EntranceAnimation } from "@/components/servers/new/EntranceAnimation";
import GameButton from "@/components/servers/new/GameButton";
import HeadText from "@/components/servers/new/HeadText";
import VersionButton from "@/components/servers/new/VersionButton";
import { copyText } from "@/utils";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence } from "motion/react";
import React, { type ReactNode } from "react";

export const Route = createFileRoute("/servers/new")({
  component: RouteComponent,
});

function RouteComponent() {
  // pageNum: 1 - game; 2 - version; 3 - password;
  // 4 - progress bar; 5 - completed
  const [pageNum, setPageNum] = React.useState(1);
  const [oldPageNum, setOldPageNum] = React.useState(1);
  const navigate = useNavigate({ from: "/servers/new" });

  const nextPage = () => setPageNum((s) => s + 1);
  const prevPage = () => {
    if (pageNum === 1) {
      navigate({ to: "/servers" });
    } else {
      setPageNum((s) => s - 1);
    }
  };
  const exitPage = () => {
    navigate({ to: "/servers" });
  };

  // ------------------- FOR TESTING ONLY -------------------
  const LINK = "longhashedlink.quickserve.app";

  const pages: Record<number, ReactNode> = {
    1: (
      <>
        <EntranceAnimation delay={0}>
          <BackButton onClick={prevPage} />
          <HeadText>Which game would you like to host server for?</HeadText>
        </EntranceAnimation>
        <EntranceAnimation delay={0.25}>
          <div className="grid grid-cols-2 gap-8 w-fit">
            <GameButton
              name="Minecraft"
              icon="/minecraft.png"
              onClick={nextPage}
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
          <BackButton onClick={prevPage} />
          <HeadText>Which version of server would you like?</HeadText>
        </EntranceAnimation>
        <EntranceAnimation delay={0.25}>
          <div className="flex flex-wrap justify-center gap-6 max-w-[40vw]">
            {new Array(50)
              .fill("1.21.")
              .map((v, i) => v + i)
              .map((v) => (
                <VersionButton onClick={nextPage}>{v}</VersionButton>
              ))}
          </div>
        </EntranceAnimation>
      </>
    ),
    3: (
      <>
        <EntranceAnimation delay={0}>
          <BackButton onClick={prevPage} />
          <HeadText>Please set the password for your server:</HeadText>
        </EntranceAnimation>
        <EntranceAnimation delay={0.25}>
          <div className="flex flex-col items-center gap-5 w-[25vw]">
            <Input
              type="password"
              placeholder="CrazyPassword67!"
              className="bg-main-white w-full text-center"
            />
            <Button onClick={nextPage}>Launch server!</Button>
          </div>
        </EntranceAnimation>
      </>
    ),
    4: (
      <EntranceAnimation delay={0}>
        <div className="flex flex-col items-center gap-8">
          <Progress value={50} className="w-100 h-5 border-3" />
          <Text
            as={"p"}
            className="font-[Tomorrow] text-main-white font-bold text-2xl text-shadow-[2px_3px_1px_rgba(0_0_0_/_1)]"
          >
            Launching gameserver...
          </Text>
        </div>
      </EntranceAnimation>
    ),
    5: (
      <>
        <EntranceAnimation delay={0}>
          <div className="flex flex-col items-center gap-8 w-[40vw]">
            <HeadText>Server created & started! </HeadText>
            <Text className="font-[Space_Grotesk] text-main-white font-bold text-xl flex items-center justify-stretch gap-3 text-nowrap w-full">
              <div>Copy connection link:</div>
              <Input
                onClick={() => copyText(LINK)}
                value={LINK}
                className="bg-main-white cursor-pointer shadow-none text-main-black active:bg-main-red block text-center w-full"
                disabled
              />
            </Text>
            <Button onClick={exitPage}>Back to server list</Button>
          </div>
        </EntranceAnimation>
      </>
    ),
  };
  const [page, setPage] = React.useState<ReactNode>(pages[pageNum]);

  React.useEffect(() => {
    setTimeout(() => {
      setOldPageNum(pageNum);
      setPage(pages[pageNum]);
    }, 1000);

    // ----------------------------FOR TESTING ONLY----------------------------
    if (pageNum === 4) {
      setTimeout(() => {
        nextPage();
      }, 3000);
    }
    // ----------------------------
  }, [pageNum]);

  return (
    <div
      className={`w-screen min-h-screen overflow-hidden bg-linear-to-br from-cyan-500 to-green-500
      bg-size-[300%] animate-bgmovement flex justify-center items-center flex-col transition duration-200 delay-300`}
    >
      <AnimatePresence>{pageNum === oldPageNum && page}</AnimatePresence>
    </div>
  );
}
