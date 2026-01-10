import { Button } from "@/components/retroui/Button";
import { Text } from "@/components/retroui/Text";
import ServerPreview from "@/components/servers/serverPreview";
import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import { Switch } from "@radix-ui/react-switch";
import { createFileRoute } from "@tanstack/react-router";
import { FaPlus } from "react-icons/fa6";

export const Route = createFileRoute("/servers")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="w-screen min-h-screen bg-main-white">
      <Header />
      <HeaderSpacer />

      <div className="flex justify-center">
        <div className="w-[40vw]">
          <div className="w-full mt-5 mb-5 pl-5 flex justify-between items-center">
            <Text
              as="h5"
              className="uppercase text-transparent bg-clip-text bg-linear-to-r from-teal-500 to-emerald-500"
            >
              Your game servers
            </Text>
            <Button className="mr-1">
              <FaPlus className="mr-3 text-lg stroke-5" /> Host game
            </Button>
          </div>

          <hr className="h-[3px] bg-main-black mb-5" />

          <div className="mt-10 space-y-3">
            <ServerPreview
              game="Minecraft"
              version="v1.23.5"
              players={{ current: 2, max: 10 }}
              enabled
            />
            <ServerPreview
              game="Terraria"
              version="v1.3.21"
              players={{ current: 2, max: 10 }}
              enabled={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
