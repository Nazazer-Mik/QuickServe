import { FiPlay } from "react-icons/fi";
import { VscDebugRestart } from "react-icons/vsc";
import { PiUploadSimpleBold, PiDownloadSimpleBold } from "react-icons/pi";
import { Button } from "@/components/retroui/Button";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaPause } from "react-icons/fa6";
import type { SessionStatus } from "@/interfaces/servers.interface";
import { isStatusPositive, isValueInArray } from "@/utils";
import { toast } from "sonner";
import $api from "@/http/axios-client";

interface Props {
  // onSwitch?(): void;
  // onRestart?(): void;
  // onUpload?(): void;
  // onDownload?(): void;
  status: SessionStatus;
  sessionId: string;
}

export default function ActionPanel(props: Props) {
  // const { onSwitch, onRestart, onUpload, onDownload } = props;
  const { status, sessionId } = props;

  const launchButtonDisabled = !isValueInArray(status, [
    "online",
    "stopped",
    "crashed",
  ]);

  // Action buttons
  type Action = "switch" | "restart" | "upload" | "download" | "delete";
  const processAction = async (action: Action) => {
    try {
      let msg = "";

      switch (action) {
        case "switch":
          msg =
            (isStatusPositive(status) ? "Stopping" : "Starting") +
            " the server...";
          break;
        case "restart":
          msg = "Server restart initiated!";
          break;
      }

      if (msg) toast.info(msg);

      await $api.post(`/sessions/action/${sessionId}`, { action });
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="bg-main-white p-5 shadow-[5px_5px_1px_rgba(0_0_0_/_1)] flex flex-col justify-between items-center gap-8">
      <Button
        className={`aspect-square ${launchButtonDisabled ? "grayscale select-none pointer-events-none" : ""}`}
        onClick={() => processAction("switch")}
        disabled={launchButtonDisabled}
      >
        {isStatusPositive(status) ? (
          <FaPause className="text-3xl stroke-main-black aspect-square w-7" />
        ) : (
          <FiPlay className="text-3xl stroke-main-black stroke-3 aspect-square w-7" />
        )}
      </Button>
      <Button
        className="aspect-square"
        onClick={() => processAction("restart")}
      >
        <VscDebugRestart className="text-3xl stroke-main-black stroke-[0.5] aspect-square w-7" />
      </Button>
      <Button className="aspect-square" onClick={() => processAction("upload")}>
        <PiUploadSimpleBold className="text-3xl stroke-main-black stroke-5 aspect-square w-7" />
      </Button>
      <Button
        className="aspect-square"
        onClick={() => processAction("download")}
      >
        <PiDownloadSimpleBold className="text-3xl stroke-main-black stroke-5 aspect-square w-7" />
      </Button>
      <Button
        className="aspect-square bg-main-red/70 hover:bg-main-red/100"
        onClick={() => processAction("delete")}
      >
        <RiDeleteBin6Line className="text-3xl stroke-main-black stroke-1 aspect-square w-7" />
      </Button>
    </div>
  );
}
