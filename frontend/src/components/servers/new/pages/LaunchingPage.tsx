import { Progress } from "@/components/retroui/Progress";
import { EntranceAnimation } from "../EntranceAnimation";
import { Text } from "@/components/retroui/Text";

interface Props {
  progress: number;
}

export default function LaunchingPage({ progress }: Props) {
  return (
    <EntranceAnimation delay={0}>
      <div className="flex flex-col items-center gap-8">
        <Progress value={progress} className="w-100 h-5 border-3" max={100} />
        <Text
          as={"p"}
          className="font-[Tomorrow] text-main-white font-bold text-2xl text-shadow-[2px_3px_1px_rgba(0_0_0_/_1)]"
        >
          Launching gameserver...
        </Text>
      </div>
    </EntranceAnimation>
  );
}
