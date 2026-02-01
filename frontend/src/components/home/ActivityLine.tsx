import type { HomeActivity } from "@/interfaces/activity.interface";

export default function ActivityLine({
  details,
  opacity,
}: {
  details: HomeActivity;
  opacity: number;
}) {
  return (
    <div
      className="grid grid-cols-[50px_20px_1fr] items-center gap-2 text-lg text-main-black"
      style={{ opacity }}
    >
      <div>{details.time}</div>
      <div className="text-center">{details.sign}</div>
      <div>{details.info}</div>
    </div>
  );
}
