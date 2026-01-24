import ErrorWrapper from "@/components/auth/ErrorWrapper";
import { Button } from "@/components/retroui/Button";
import { Input } from "@/components/retroui/Input";
import { Progress } from "@/components/retroui/Progress";
import { Text } from "@/components/retroui/Text";
import BackButton from "@/components/servers/new/BackButton";
import { EntranceAnimation } from "@/components/servers/new/EntranceAnimation";
import GameButton from "@/components/servers/new/GameButton";
import HeadText from "@/components/servers/new/HeadText";
import VersionButton from "@/components/servers/new/VersionButton";
import $api from "@/http/axios-client";
import type { Game } from "@/interfaces/games.interface";
import { copyText } from "@/utils";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence } from "motion/react";
import React, { type ReactNode } from "react";
import { useForm } from "react-hook-form";

type GameWithVersions = Game & { versions: string[] };

async function fetchGames(): Promise<GameWithVersions[]> {
  const { data } = await $api.get("/versions");
  return data;
}

export const Route = createFileRoute("/servers/new")({
  loader: fetchGames,
  component: RouteComponent,
});

function RouteComponent() {
  // Fetching games details
  const games = Route.useLoaderData();
  type Selection = {
    game: string;
    version: string;
    password: string;
  };
  const [selection, setSelection] = React.useState<Selection>({
    game: "",
    version: "",
    password: "",
  });

  // Pages setup

  // pageNum: 1 - game; 2 - version; 3 - password;
  // 4 - progress bar; 5 - completed
  const [pageNum, setPageNum] = React.useState(1);
  const [oldPageNum, setOldPageNum] = React.useState(1);
  const navigate = useNavigate({ from: "/servers/new" });

  const exitPage = () => {
    navigate({ to: "/servers" });
  };
  const nextPage = () => setPageNum((s) => s + 1);
  const prevPage = () => {
    if (pageNum === 1) {
      exitPage();
    } else {
      setPageNum((s) => s - 1);
    }
  };

  // Function for setting selection
  const processSelection = (key: keyof Selection, value: string) => {
    setSelection((state) => ({ ...state, [key]: value }));
    nextPage();
  };

  // Password page
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ password: string }>();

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
            {games.map((g) => (
              <GameButton
                name={g.name}
                icon={`/${g.name.toLowerCase()}.png`}
                onClick={() => processSelection("game", g.name)}
              />
            ))}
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
            {games
              .filter((g) => g.name === selection.game)[0]
              ?.versions.map((v) => (
                <VersionButton onClick={() => processSelection("version", v)}>
                  {v}
                </VersionButton>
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
          <form
            onSubmit={handleSubmit((d) =>
              processSelection("password", d.password),
            )}
          >
            <div className="flex flex-col items-center gap-5 w-[25vw]">
              <Input
                type="password"
                placeholder="CrazyPassword67!"
                className="bg-main-white w-full text-center"
                {...register("password", { required: true })}
                aria-invalid={!!errors.password}
              />
              <ErrorWrapper>
                <b className="text-shadow-lg/30 text-lg text-[#e63946]">
                  {!!errors.password && "Server must have a password."}
                </b>
              </ErrorWrapper>
              <Button type="submit">Launch server!</Button>
            </div>
          </form>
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

  React.useEffect(() => {
    setTimeout(() => {
      setOldPageNum(pageNum);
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
      <AnimatePresence>
        {pageNum === oldPageNum && pages[pageNum]}
      </AnimatePresence>
    </div>
  );
}
