import { Button } from "@/components/retroui/Button";
import $api from "@/http/axios-client";
import { downloadFile } from "@/utils";
import { PiDownloadSimpleBold } from "react-icons/pi";
import { toast } from "sonner";

export default function DownloadSaveButton(props: {
  sessionId: string;
  disabled: boolean;
}) {
  const requestFile = async () => {
    try {
      const res = await $api.get(`/sessions/download/${props.sessionId}`, {
        responseType: "blob",
      });

      const filename = res.headers["content-disposition"]
        .split("filename=")[1]
        .replaceAll(`"`, "");
      downloadFile(new Blob([res.data]), filename);
    } catch (e) {
      console.log(e);
      toast.error("Something went wrong!");
    }
  };

  return (
    <Button
      className={`aspect-square ${props.disabled ? "grayscale select-none pointer-events-none" : ""}`}
      onClick={requestFile}
      disabled={props.disabled}
    >
      <PiDownloadSimpleBold className="text-3xl stroke-main-black stroke-5 aspect-square w-7" />
    </Button>
  );
}
