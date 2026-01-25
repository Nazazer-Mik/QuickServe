import { EntranceAnimation } from "../EntranceAnimation";
import BackButton from "../BackButton";
import HeadText from "../HeadText";
import GameButton from "../GameButton";
import type { GameWithVersions } from "@/interfaces/games.interface";
import type { Selection } from "./selection.type";

interface Props {
  back(): void;
  games: GameWithVersions[];
  selectGame(key: keyof Selection, value: string): void;
}

export default function GameSelectionPage({ back, games, selectGame }: Props) {
  return (
    <>
      <EntranceAnimation delay={0}>
        <BackButton onClick={back} />
        <HeadText>Which game would you like to host server for?</HeadText>
      </EntranceAnimation>
      <EntranceAnimation delay={0.25}>
        <div className="grid grid-cols-2 gap-8 w-fit">
          {games.map((g) => (
            <GameButton
              key={g.name}
              name={g.name}
              icon={`/${g.name.toLowerCase()}.png`}
              onClick={() => selectGame("game", g.name)}
            />
          ))}
        </div>
      </EntranceAnimation>
    </>
  );
}
