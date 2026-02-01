import { Button } from "@/components/retroui/Button";
import $api from "@/http/axios-client";
import { AxiosError } from "axios";
import React, { type ChangeEvent } from "react";
import { PiUploadSimpleBold } from "react-icons/pi";
import { toast } from "sonner";

export default function UploadSaveButton(props: {
  sessionId: string;
  game: string;
}) {
  const uploadRef = React.useRef<HTMLInputElement | null>(null);

  const processUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    try {
      if (!e.target.files?.length) return;

      const file = e.target.files[0];
      const formData = new FormData();
      formData.append("saveFile", file);

      await $api.post(`/sessions/upload/${props.sessionId}`, formData);

      toast.success("Save uploaded successfully!");
      // Clear file picker
      if (uploadRef.current) {
        uploadRef.current.value = "";
      }
    } catch (e) {
      if (e instanceof AxiosError) {
        if (e.status === 400) {
          toast.error(e.response?.data.message);
        } else {
          console.log(e);
          toast.error("Something went wrong!");
        }
      }
    }
  };

  const chooseExtension = () => {
    switch (props.game) {
      case "Terraria":
        return ".wld";
      case "Mindustry":
        return ".msav";
      default:
        return ".zip";
    }
  };

  return (
    <form onSubmit={() => console.log("SUBMITTED")}>
      <Button
        className="aspect-square"
        type="button"
        onClick={() => uploadRef.current?.click()}
      >
        <PiUploadSimpleBold className="text-3xl stroke-main-black stroke-5 aspect-square w-7" />
      </Button>

      <input
        type="file"
        name="save"
        accept={chooseExtension()}
        className="hidden"
        ref={uploadRef}
        onChange={processUpload}
      />
    </form>
  );
}
