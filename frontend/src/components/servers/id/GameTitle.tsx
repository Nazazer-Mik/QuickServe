import { Text } from "@/components/retroui/Text";
import type { ServerStatus } from "@/interfaces/servers.interface";
import BackButton from "../new/BackButton";

interface Props {
  title: string;
  game: string;
  version: string;
  status: ServerStatus;
  back(): void;
}

export default function GameTitle(props: Props) {
  const { title, game, version, status, back } = props;

  const statusColor = {
    creating: "bg-main-yellow",
    starting: "bg-main-yellow",
    stopping: "bg-main-yellow",
    online: "bg-main-blue",
    stopped: "bg-main-red",
    crashed: "bg-main-red",
  };

  return (
    <div className="relative w-full bg-main-white p-5 shadow-[5px_5px_1px_rgba(0_0_0_/_1)] flex flex-row justify-between items-center mb-10">
      <div className="absolute -left-5">
        <BackButton onClick={back} />
      </div>
      <div className="flex flex-row gap-5">
        <img
          src={`/src/assets/${game.toLowerCase()}.png`}
          className="max-w-15 max-h-15 shadow-[4px_4px_1px_rgba(0_0_0_/_1)] aspect-square"
        />
        <div className="flex flex-col justify-center">
          <Text as={"h3"}>{title}</Text>
          <p className="font-bold text-lg text-[#636363]">
            {game} v{version}
          </p>
        </div>
      </div>
      <div
        className={`${statusColor[status]} shadow-[5px_5px_1px_rgba(0_0_0_/_1)] p-5 flex justify-center items-center select-none`}
      >
        <p className="font-bold text-lg">{status.toUpperCase()}</p>
      </div>
    </div>
  );
}
