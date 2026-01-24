import { EntranceAnimation } from "../EntranceAnimation";
import { Button } from "@/components/retroui/Button";
import { Input } from "@/components/retroui/Input";
import HeadText from "../HeadText";
import { copyText } from "@/utils";
import { toast } from "sonner";

interface Props {
  link: string;
  exit(): void;
}

export default function LinkPage({ link, exit }: Props) {
  const onClick = () => {
    toast.success("Link copied!");
    copyText(link);
  };

  return (
    <EntranceAnimation delay={0}>
      <div className="flex flex-col items-center gap-8 w-[40vw]">
        <HeadText>Server created & started! </HeadText>
        <div className="font-[Space_Grotesk] text-main-white font-bold text-xl flex items-center justify-stretch gap-3 text-nowrap w-full">
          <div>Copy connection link:</div>
          <Input
            value={link}
            className="bg-main-white cursor-pointer shadow-none text-main-black active:bg-main-red block text-center w-full caret-transparent"
            onClick={onClick}
            onChange={() => {}}
          />
        </div>
        <Button onClick={exit}>Back to server list</Button>
      </div>
    </EntranceAnimation>
  );
}
