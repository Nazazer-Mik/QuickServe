import { FiPlay } from "react-icons/fi";
import { VscDebugRestart } from "react-icons/vsc";
import { PiUploadSimpleBold, PiDownloadSimpleBold } from "react-icons/pi";
import { Button } from "@/components/retroui/Button";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaPause } from "react-icons/fa6";
import type { SessionStatus } from "@/interfaces/servers.interface";
import { isStatusPositive, isValueInArray } from "@/utils";

interface Props {
  onSwitch?(): void;
  onRestart?(): void;
  onUpload?(): void;
  onDownload?(): void;
  status: SessionStatus;
}

export default function ActionPanel(props: Props) {
  const { onSwitch, onRestart, onUpload, onDownload, status } = props;
  const launchButtonDisabled = !isValueInArray(status, [
    "online",
    "stopped",
    "crashed",
  ]);

  return (
    <div className="bg-main-white p-5 shadow-[5px_5px_1px_rgba(0_0_0_/_1)] flex flex-col justify-between items-center gap-8">
      <Button
        className={`aspect-square ${launchButtonDisabled ? "grayscale select-none pointer-events-none" : ""}`}
        onClick={onSwitch}
        disabled={launchButtonDisabled}
      >
        {isStatusPositive(status) ? (
          <FaPause className="text-3xl stroke-main-black aspect-square w-7" />
        ) : (
          <FiPlay className="text-3xl stroke-main-black stroke-3 aspect-square w-7" />
        )}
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
