import { Progress } from "@/components/retroui/Progress";
import { EntranceAnimation } from "../EntranceAnimation";
import { Text } from "@/components/retroui/Text";
import React from "react";
import useSseStreaming from "@/hooks/useSseStreaming";

interface Props {
  sessionId: string;
  setLink(val: string): void;
  nextPage(): void;
}

export default function LaunchingPage({ nextPage, setLink, sessionId }: Props) {
  const linkReceived = React.useRef<boolean>(false);
  const [progress, setProgress] = React.useState(0);

  const onSseUpdate = (data: string) => {
    const obj = JSON.parse(data);
    if (obj.link) {
      setProgress(100);
      setLink(obj.link);

      if (!linkReceived.current) {
        setTimeout(nextPage, 500);
        linkReceived.current = true;
      }
    } else if (obj.progress) {
      setProgress(obj.progress);
    }
  };

  useSseStreaming(`/sessions/creation/streaming/${sessionId}`, onSseUpdate);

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
