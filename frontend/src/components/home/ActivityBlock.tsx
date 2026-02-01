import type { HomeActivity } from "@/interfaces/activity.interface";

import ActivityLine from "./ActivityLine";

export default function ActivityBlock(props: { activity: HomeActivity[] }) {
  return (
    <div className="w-full bg-main-white shadow-[5px_5px_1px_rgba(0_0_0_/_1)] border-7 border-main-red px-3 py-2 font-semibold">
      {props.activity
        .reverse()
        .map((a, i) => (
          <ActivityLine
            details={a}
            opacity={(100 - i * 25) / 100}
            key={a.time + a.info}
          />
        ))
        .reverse()}
    </div>
  );
}
