import { FiPlay } from "react-icons/fi";
import { VscDebugRestart } from "react-icons/vsc";
import { PiUploadSimpleBold, PiDownloadSimpleBold } from "react-icons/pi";
import { Button } from "@/components/retroui/Button";
import { RiDeleteBin6Line } from "react-icons/ri";

interface Props {
  onSwitch?(): void;
  onRestart?(): void;
  onUpload?(): void;
  onDownload?(): void;
}

export default function ActionPanel(props: Props) {
  const { onSwitch, onRestart, onUpload, onDownload } = props;

  return (
    <div className="bg-main-white p-5 shadow-[5px_5px_1px_rgba(0_0_0_/_1)] flex flex-col justify-between items-center gap-8">
      <Button className="aspect-square" onClick={onSwitch}>
        <FiPlay className="text-3xl stroke-main-black stroke-3 aspect-square w-7" />
      </Button>
      <Button className="aspect-square" onClick={onRestart}>
        <VscDebugRestart className="text-3xl stroke-main-black stroke-[0.5] aspect-square w-7" />
      </Button>
      <Button className="aspect-square" onClick={onUpload}>
        <PiUploadSimpleBold className="text-3xl stroke-main-black stroke-5 aspect-square w-7" />
      </Button>
      <Button className="aspect-square" onClick={onDownload}>
        <PiDownloadSimpleBold className="text-3xl stroke-main-black stroke-5 aspect-square w-7" />
      </Button>
      <Button
        className="aspect-square bg-main-red/70 hover:bg-main-red/100"
        onClick={onDownload}
      >
        <RiDeleteBin6Line className="text-3xl stroke-main-black stroke-1 aspect-square w-7" />
      </Button>
    </div>
  );
}
