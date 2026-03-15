import GameSelectionPage from "@/components/servers/new/pages/GameSelectionPage";
import LaunchingPage from "@/components/servers/new/pages/LaunchingPage";
import LinkPage from "@/components/servers/new/pages/LinkPage";
import PasswordSelectionPage from "@/components/servers/new/pages/PasswordSelectionPage";
import type { Selection } from "@/components/servers/new/pages/selection.type";
import VersionSelectionPage from "@/components/servers/new/pages/VersionSelectionPage";
import useSseStreaming from "@/hooks/useSseStreaming";
import $api from "@/http/axios-client";
import type { GameWithVersions } from "@/interfaces/games.interface";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence } from "motion/react";
import React, { type ReactNode } from "react";

async function fetchGames(): Promise<GameWithVersions[]> {
  const { data } = await $api.get("/versions");
  return data;
}

export const Route = createFileRoute("/servers/new")({
  loader: fetchGames,
  component: RouteComponent,
});

async function sendCreateReq(pref: Selection): Promise<string | void> {
  try {
    const { id } = (await $api.post("/sessions", pref)).data;
    return id;
  } catch (e) {
    console.log(e);
  }
}

function RouteComponent() {
  // Fetching games details
  const games = Route.useLoaderData();
  const [selection, setSelection] = React.useState<Selection>({
    game: "",
    version: "",
    title: "",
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
  const processSelection = async <k extends keyof Selection>(
    key: k,
    value: Selection[k],
  ) => {
    setSelection((state) => ({ ...state, [key]: value }));
    nextPage();
  };

  // Progress page setup
  // const [progress, setProgress] = React.useState(0);
  const [link, setLink] = React.useState("");
  const [sessionId, setSessionId] = React.useState("");
  // const processCreation = async () => {
  //   const sessionId = await sendCreateReq(selection);

  //   const onSseUpdate = (data: string) => {
  //     const obj = JSON.parse(data);
  //     if (obj.link) {
  //       setProgress(100);
  //       setLink(obj.link);

  //       setTimeout(nextPage, 300);
  //     } else if (obj.progress) {
  //       setProgress(obj.progress);
  //     }
  //   };

  //   useSseStreaming(`/sessions/creation/streaming/${sessionId}`, onSseUpdate);
  // };

  // List containing all pages components
  const pages: Record<number, ReactNode> = {
    1: (
      <GameSelectionPage
        games={games}
        back={prevPage}
        selectGame={processSelection}
      />
    ),
    2: (
      <VersionSelectionPage
        versions={games.filter((g) => g.name === selection.game)[0]?.versions}
        back={prevPage}
        selectVersion={processSelection}
      />
    ),
    3: <PasswordSelectionPage setOption={processSelection} back={prevPage} />,
    4: (
      <>
        {sessionId && (
          <LaunchingPage
            nextPage={nextPage}
            setLink={setLink}
            sessionId={sessionId}
          />
        )}
      </>
    ),
    5: <LinkPage link={link} exit={exitPage} />,
  };

  React.useEffect(() => {
    setTimeout(() => {
      setOldPageNum(pageNum);
    }, 1000);

    const sendWrapper = async () => {
      const id = await sendCreateReq(selection);
      if (id) {
        setSessionId(id);
      }
    };

    // If last page with inputs is completed, send all the data for server creation
    if (pageNum === 4 && selection.password && selection.title) {
      sendWrapper();
    }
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
