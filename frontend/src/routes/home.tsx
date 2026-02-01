import ActivityBlock from "@/components/home/ActivityBlock";
import InfoBlock from "@/components/home/InfoBlock";
import { AreaChart } from "@/components/retroui/charts/AreaChart";
import { Text } from "@/components/retroui/Text";
import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import type { HomeActivity } from "@/interfaces/activity.interface";
import useHistoryStore from "@/store/historyStore";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/home")({
  component: RouteComponent,
});

function HorizontalHeading(props: { title: string; shadow: string }) {
  return (
    <Text
      as="h3"
      className={`self-start text-4xl tracking-wide text-main-black ${props.shadow} mb-4`}
    >
      {props.title}
    </Text>
  );
}

function RouteComponent() {
  const { previous: prevPage } = useHistoryStore();

  // --------- Template Data ---------
  const chartData = [
    { time: "00:00", players: 1 },
    { time: "06:00", players: 0 },
    { time: "10:00", players: 3 },
    { time: "10:00", players: 0 },
    { time: "14:00", players: 2 },
    { time: "20:00", players: 1 },
  ];

  const activity: HomeActivity[] = [
    {
      time: "14:20",
      sign: ">",
      info: "Backup created for Terraria server “Forests”",
    },
    {
      time: "15:13",
      sign: "-",
      info: "Player x2d3z left Minecraft server “First”",
    },
    {
      time: "15:46",
      sign: "+",
      info: "Player 1urkil joined Factorio server “University Team”",
    },
  ];

  return (
    <div className="w-screen min-h-screen bg-main-white">
      <Header appear={prevPage === "/auth/login"} />
      <HeaderSpacer />
      <div className="w-full flex justify-center items-center mt-15">
        <div className="w-[60vw] flex flex-col justify-center items-center">
          <HorizontalHeading
            title="Dashboard"
            shadow="text-shadow-[4px_0px_1px_rgba(255_204_0_/_1)]"
          />
          <div className="w-full flex flex-row justify-between items-stretch gap-5 mb-20">
            <div className="shadow-[5px_5px_1px_rgba(0_0_0_/_1)] border-7 border-main-blue">
              <img src="src/assets/meme.gif" />
            </div>
            <div className="shadow-[5px_5px_1px_rgba(0_0_0_/_1)] border-7 border-main-yellow p-3">
              <AreaChart
                index="time"
                categories={["players"]}
                data={chartData}
                className="h-full w-[35vw]"
              />
            </div>
            <div className="flex flex-col justify-between gap-8">
              <InfoBlock value={"8/12"} subtitle="Servers Online" />
              <InfoBlock value={"5"} subtitle="Total Players" />
            </div>
          </div>
          <HorizontalHeading
            title="Latest Activity:"
            shadow="text-shadow-[4px_0px_1px_rgba(231_111_81_/_1)]"
          />
          <ActivityBlock activity={activity} />
        </div>
      </div>
    </div>
  );
}
