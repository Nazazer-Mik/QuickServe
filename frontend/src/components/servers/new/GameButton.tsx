import { Button } from "@/components/retroui/Button";
import { Text } from "@/components/retroui/Text";

interface GameButtonProps {
  name: string;
  icon: string;
  onClick?(): void;
}

export default function GameButton(props: GameButtonProps) {
  return (
    <Button
      onClick={props.onClick}
      className="flex flex-col justify-center items-center aspect-square bg-main-white grayscale-100 hover:grayscale-0 w-fit"
    >
      <img src={"/src/assets" + props.icon} className="max-w-25 m-5" />
      <Text
        as={"p"}
        className="font-[Chakra_Petch] text-xl font-bold mb-2 text-shadow-sm"
      >
        {props.name.toUpperCase()}
      </Text>
    </Button>
  );
}
