import ChangeDialog, {
  type TDialogState,
} from "@/components/profile/ChangeDialog";
import { Avatar } from "@/components/retroui/Avatar";
import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import { Text } from "@/components/retroui/Text";
import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import $api from "@/http/axios-client";
import useAuthStore from "@/store/authStore";
import { dateStrToHumanFormat } from "@/utils";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import React, { type ChangeEvent } from "react";
import { toast } from "sonner";

interface ProfileStats {
  username: string;
  email: string;
  createdTime: string;
  totalPlaytime: string;
  avatar: string;
}

async function getAvatar() {
  const avatarRes = await $api.get(`/profile/avatar`, { responseType: "blob" });
  const avatarURL = URL.createObjectURL(avatarRes.data);

  return avatarURL;
}

async function getStats(): Promise<ProfileStats> {
  const stats = await $api.get("/profile");
  const avatarURL = await getAvatar();

  return { ...stats.data, avatar: avatarURL };
}

export const Route = createFileRoute("/profile")({
  loader: getStats,
  component: RouteComponent,
});

function RouteComponent() {
  const statsPreloaded = Route.useLoaderData();
  const [stats, setStats] = React.useState(statsPreloaded);
  const { logout } = useAuthStore();
  const navigate = useNavigate({ from: "/profile" });

  const [dialogState, setDialogState] = React.useState<TDialogState>("none");

  const wrapProperties = (val: any) => val ?? "Loading...";
  const logoutRedirect = async () => {
    await logout();
    navigate({ to: "/auth/login" });
  };

  const processAvatar = async (e: ChangeEvent<HTMLInputElement>) => {
    try {
      if (!e.target.files?.length) return;

      const file = e.target.files[0];
      const formData = new FormData();
      formData.append("avatar", file);

      await $api.post("/profile/avatar", formData);

      const newAvatarURL = await getAvatar();
      setStats((prev) => ({ ...prev, avatar: newAvatarURL }));

      toast.success("Avatar uploaded successfully!");
    } catch (e) {
      console.error(e);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="w-screen min-h-screen bg-main-white">
      <Header />
      <HeaderSpacer />
      <div className="w-full mt-15 flex items-center justify-center flex-col gap-7 [&>*]:w-[40vw] [&>*]:px-5 [&>*]:py-3">
        <Card className="flex items-center gap-5">
          <Avatar>
            <Avatar.Image src={stats.avatar} />
            <input
              id="avatar"
              type="file"
              className="hidden"
              accept="image/png, image/jpeg"
              onChange={processAvatar}
            />
            <label htmlFor="avatar" className="absolute inset-0 rounded-full">
              <Avatar.Image
                src="/src/assets/edit.png"
                className="opacity-0 hover:opacity-100 cursor-pointer transition ease-out rounded-full"
              />
            </label>
          </Avatar>
          <Text as={"h3"}>
            <div>{wrapProperties(stats.username)}</div>
            <Text as={"p"} className="text-[#656565]">
              Created on {dateStrToHumanFormat(stats.createdTime)}
            </Text>
          </Text>
        </Card>
        <div className="flex justify-between gap-10 !p-0 [&>*]:grow [&>*]:px-5 [&>*]:py-3">
          <Card>
            <Text as={"h3"}>
              <div>Total Playtime</div>
              <Text as={"h5"} className="text-[#656565]">
                {wrapProperties(stats.totalPlaytime)}
              </Text>
            </Text>
          </Card>
          <Card>
            <Text as={"h3"}>
              <div>Membership type</div>
              <Text as={"h5"} className="text-[#656565]">
                Standard
              </Text>
            </Text>
          </Card>
        </div>
        <Card className="flex justify-start gap-5">
          <Text as={"h5"}>EMAIL:</Text>
          <Text as={"p"} className="text-lg">
            {wrapProperties(stats.email)}
          </Text>
        </Card>
        <Card>
          <Text
            as={"h3"}
            className="text-shadow-[4px_0px_1px_rgba(231_111_81_/_1)]"
          >
            Danger Zone
          </Text>
          <div className="flex justify-start gap-3 mt-3">
            <Button onClick={() => setDialogState("username")}>
              Change Username
            </Button>
            <Button onClick={() => setDialogState("email")}>
              Change Email
            </Button>
            <Button onClick={() => setDialogState("password")}>
              Change Password
            </Button>
          </div>
        </Card>
        <Button
          className="bg-main-red justify-center hover:bg-main-red/50"
          onClick={logoutRedirect}
        >
          LOGOUT
        </Button>
      </div>
      <ChangeDialog state={dialogState} close={() => setDialogState("none")} />
    </div>
  );
}
