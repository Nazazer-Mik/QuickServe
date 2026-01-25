import { Switch } from "../retroui/Switch";
import { Text } from "../retroui/Text";

interface IServerPreviewPropsEnabled {
  game: string;
  version: string;
  enabled: true;
  onClick(): void;
  players: { current: number; max: number };
}

interface IServerPreviewPropsDisabled {
  game: string;
  version: string;
  enabled: false;
  onClick(): void;
}

type IServerPreviewProps =
  | IServerPreviewPropsEnabled
  | IServerPreviewPropsDisabled;

export default function ServerPreview(props: IServerPreviewProps) {
  const { game, version, enabled, onClick } = props;

  return (
    <div
      className={`w-full border-3 border-main-black transition-colors ease-out duration-200 ${enabled ? "bg-main-yellow/30" : "bg-main-red/30"} px-4 py-2 flex justify-between items-center`}
    >
      <Text as={"p"} className="font-bold">
        {game} {version}
      </Text>
      <div className="flex justify-between items-center gap-3">
        <p>
          {enabled
            ? `Players: ${props.players.current}/${props.players.max}`
            : "Offline"}
        </p>
        <Switch
          id="notification"
          className="bg-main-white"
          checked={enabled}
          onClick={onClick}
        />
      </div>
    </div>
  );
}
