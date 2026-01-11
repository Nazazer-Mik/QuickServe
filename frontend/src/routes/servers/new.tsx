import { Text } from "@/components/retroui/Text";
import { EntranceAnimation } from "@/components/servers/new/EntranceAnimation";
import GameButton from "@/components/servers/new/GameButton";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/servers/new")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="w-screen min-h-screen overflow-hidden bg-linear-to-br from-cyan-500 to-green-500 bg-size-[300%] animate-bgmovement flex justify-center items-center flex-col">
      <EntranceAnimation delay={0}>
        <Text
          as={"h3"}
          className="text-main-white text-3xl text-shadow-[3px_4px_1px_rgba(0_0_0_/_1)]"
        >
          Which game would you like to host server for?
        </Text>
      </EntranceAnimation>
      <EntranceAnimation delay={0.5}>
        <div className="grid grid-cols-2 gap-8 mt-15">
          <GameButton name="Minecraft" icon="/minecraft.png" />
          <GameButton name="Terraria" icon="/terraria.png" />
          <GameButton name="Factorio" icon="/factorio.png" />
          <GameButton name="Mindustry" icon="/mindustry.png" />
        </div>
      </EntranceAnimation>
    </div>
  );
}
