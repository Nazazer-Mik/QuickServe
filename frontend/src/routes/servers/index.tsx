import { Button } from "@/components/retroui/Button";
import { Text } from "@/components/retroui/Text";
import ServerPreview from "@/components/servers/serverPreview";
import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { FaPlus } from "react-icons/fa6";
import { motion } from "motion/react";
import AnimatedList from "@/components/structural/AnimatedList";
import React from "react";
import ExitAnimationWrapper from "@/components/servers/ExitAnimationWrapper";
import $api from "@/http/axios-client";
import type {
  ServersShort,
  ServerStatus,
} from "@/interfaces/servers.interface";
import { toast } from "sonner";
import Placeholder from "@/components/Placeholder";
import { FcTimeline } from "react-icons/fc";

async function fetchServers(): Promise<ServersShort[]> {
  const { data: servers } = await $api.get("/sessions");
  return servers;
}

export const Route = createFileRoute("/servers/")({
  loader: fetchServers,
  component: RouteComponent,
  gcTime: 0,
  shouldReload: false,
});

function isServerOn(status: ServerStatus) {
  if (status === "creating" || status === "starting" || status === "online") {
    return true;
  }
  return false;
}

function RouteComponent() {
  const navigate = useNavigate({ from: "/servers/" });
  const [pageVisible, setPageVisible] = React.useState(true);

  // Actual servers data
  const serversOnload = Route.useLoaderData();
  const [servers, setServers] = React.useState(serversOnload);

  const switchServerState = async (id: string) => {
    try {
      await $api.put("/sessions/switch", { id });
      const serversUpdated = await fetchServers();
      setServers(serversUpdated);
    } catch (e) {
      toast.error("Something went wrong!");
      console.log(e);
    }
  };

  const serversWrapped = servers.map((s) => (
    <ServerPreview
      title={s.title}
      game={s.name}
      version={"v" + s.version}
      href={`/servers/${s.id}`}
      players={{ current: s.players, max: s.maxPlayers }}
      enabled={isServerOn(s.status)}
      onClick={() => switchServerState(s.id)}
    />
  ));

  const hostNewServer = () => {
    setPageVisible(false);

    setTimeout(() => {
      navigate({ to: "/servers/new" });
    }, 1000);
  };

  return (
    <div
      className={`w-full min-h-screen overflow-x-hidden bg-linear-to-br bg-size-[300%] ${pageVisible ? "from-main-white to-main-white" : "from-cyan-500 to-green-500"} transition-colors duration-600 ease-out delay-500`}
    >
      <ExitAnimationWrapper show={pageVisible} exitDelay={0.3}>
        <Header />
        <HeaderSpacer />
      </ExitAnimationWrapper>

      <div className="flex justify-center">
        <div className="w-[40vw]">
          <ExitAnimationWrapper show={pageVisible} exitDelay={0.2}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75 }}
            >
              <div className="w-full mt-5 mb-5 pl-5 flex justify-between items-center">
                <Text
                  as="h5"
                  className="uppercase text-transparent bg-clip-text bg-linear-to-r from-teal-500 to-emerald-500"
                >
                  Your game servers
                </Text>

                <Button className="mr-1" onClick={hostNewServer}>
                  <FaPlus className="mr-3 text-lg stroke-5" /> Host game
                </Button>
              </div>

              <hr className="h-[3px] bg-main-black mb-5" />
            </motion.div>
          </ExitAnimationWrapper>

          <ExitAnimationWrapper show={pageVisible} exitDelay={0.1}>
            <div className="mt-12 mb-25 space-y-4">
              {serversWrapped.length ? (
                <AnimatedList
                  list={serversWrapped}
                  ids={servers.map((s) => s.id)}
                />
              ) : (
                <Placeholder itemName="servers" />
              )}
            </div>
          </ExitAnimationWrapper>
        </div>
      </div>
    </div>
  );
}
