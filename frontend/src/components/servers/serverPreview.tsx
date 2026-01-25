import { Link } from "@tanstack/react-router";
import { Switch } from "../retroui/Switch";
import { Text } from "../retroui/Text";

interface DefaultProps {
  title: string;
  game: string;
  version: string;
  href: string;
  onClick(): void;
}

interface IServerPreviewPropsEnabled extends DefaultProps {
  enabled: true;
  players: { current: number; max: number };
}

interface IServerPreviewPropsDisabled extends DefaultProps {
  enabled: false;
}

type IServerPreviewProps =
  | IServerPreviewPropsEnabled
  | IServerPreviewPropsDisabled;

export default function ServerPreview(props: IServerPreviewProps) {
  const { title, game, version, enabled, href, onClick } = props;

  return (
    <Link
      to={href}
      className={`w-full block border-3 border-main-black ease-out duration-200 
        ${enabled ? "bg-main-yellow/30 hover:bg-main-yellow/100" : "bg-main-red/30 hover:bg-main-red/80"} px-4 py-2 flex justify-between items-center cursor-pointer`}
    >
      <Text
        as={"p"}
        className="font-bold flex justify-between items-center gap-3"
      >
        <span
          className="w-40 block whitespace-nowrap overflow-hidden text-ellipsis"
          title={title}
        >
          {title}
        </span>
        <span className="font-normal block">
          {game} {version}
        </span>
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
          onClick={(e) => {
            e.preventDefault();
            onClick();
          }}
        />
      </div>
    </Link>
  );
}
