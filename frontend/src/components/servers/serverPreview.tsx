import { Switch } from "@radix-ui/react-switch";
import { Text } from "../retroui/Text";

interface IServerPreviewProps {
  game: string;
  version: string;
  players: { current: number; max: number };
  enabled: boolean;
}

export default function ServerPreview({
  game,
  version,
  players,
  enabled,
}: IServerPreviewProps) {
  return (
    <div
      className={`w-full border-3 border-main-black ${enabled ? "bg-main-yellow/40" : "bg-main-red/40"} px-4 py-2 flex justify-between items-center`}
    >
      <Text as={"p"} className="font-bold">
        {game} {version}
      </Text>
      <div className="flex justify-between items-center gap-3">
        <p>
          Players: {players.current}/{players.max}
        </p>
        <Switch id="notification" className="w-10 h-5" />
      </div>
    </div>
  );
}
