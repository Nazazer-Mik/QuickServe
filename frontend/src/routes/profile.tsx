import { Avatar } from "@/components/retroui/Avatar";
import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import { Text } from "@/components/retroui/Text";
import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/profile")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="w-screen min-h-screen bg-main-white">
      <Header />
      <HeaderSpacer />
      <div className="w-full mt-15 flex items-center justify-center flex-col gap-7 [&>*]:w-[40vw] [&>*]:px-5 [&>*]:py-3">
        <Card className="flex items-center gap-5">
          <Avatar />
          <Text as={"h3"}>
            <div>Nazazer_081315</div>
            <Text as={"p"} className="text-[#656565]">
              Created on 14 Feb, 2026
            </Text>
          </Text>
        </Card>
        <div className="flex justify-between gap-10 !p-0 [&>*]:grow [&>*]:px-5 [&>*]:py-3">
          <Card>
            <Text as={"h3"}>
              <div>Total Playtime</div>
              <Text as={"h5"} className="text-[#656565]">
                10 hours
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
            nazar.mikhai@gmail.com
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
            <Button>Change Username</Button>
            <Button>Change Email</Button>
            <Button>Change Password</Button>
          </div>
        </Card>
        <Button className="bg-main-red justify-center hover:bg-main-red/50">
          LOGOUT
        </Button>
      </div>
    </div>
  );
}
