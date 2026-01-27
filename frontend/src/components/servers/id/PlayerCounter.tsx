import { Text } from "@/components/retroui/Text";
import React from "react";

interface Props {
  players: number;
  maxPlayers: number;
  active: boolean;
}

function Mark({ pos, color }: { pos: string; color: string }) {
  return (
    <div
      className={`absolute -left-5 -right-5 h-5 border-4 border-main-white ${color} translate-y-[50%]`}
      style={{ bottom: pos }}
    ></div>
  );
}

function MarkLabel({
  bottom,
  text,
  color,
}: {
  bottom: string;
  text: number | string;
  color: string;
}) {
  return (
    <p
      className={`absolute inset-x-0 text-center text-3xl ${color} font-[Black_Ops_One]`}
      style={{ bottom }}
    >
      {text}
    </p>
  );
}

export default function PlayerCounter(props: Props) {
  const { players, maxPlayers, active } = props;
  const posFromBottom = (100 * players) / maxPlayers + "%";

  return (
    <div className={`h-full select-none ${active ? "" : "grayscale"}`}>
      <div className="h-full w-13 bg-main-black border-main-white border-4 relative shadow-[5px_5px_1px_rgba(0_0_0_/_1)]">
        <div
          className={`absolute bg-main-yellow inset-x-0 bottom-0`}
          style={{ height: posFromBottom }}
        ></div>
        <MarkLabel bottom={"90%"} text={maxPlayers} color={"text-main-white"} />
        <MarkLabel
          bottom={(100 * players) / maxPlayers - 10 + "%"}
          text={players}
          color={"text-main-black"}
        />
        <Mark pos={posFromBottom} color="bg-main-blue" />
        <Mark pos="100%" color="bg-main-red" />

        <Text
          as={"h3"}
          className="absolute top-[50%] translate-y-[-50%] rotate-90 -right-26 underline decoration-4 tracking-wide text-shadow-[1px_2px_1px_rgba(255_255_255_/_1)]"
        >
          PLAYERS
        </Text>
      </div>
    </div>
  );
}
