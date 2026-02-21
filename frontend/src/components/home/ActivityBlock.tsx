import type { HomeActivity } from "@/interfaces/activity.interface";

import ActivityLine from "./ActivityLine";
import { Loader } from "../retroui/Loader";

export default function ActivityBlock({
  activity,
}: {
  activity?: null | HomeActivity[];
}) {
  return (
    <div className="w-full h-35 bg-main-white shadow-[5px_5px_1px_rgba(0_0_0_/_1)] border-7 border-main-red px-3 py-2 font-semibold">
      <div className="w-full h-full flex flex-col justify-center gap-1 overflow-hidden">
        {activity ? (
          activity
            .reverse()
            .map((a, i) => (
              <ActivityLine
                details={a}
                opacity={(100 - i * 25) / 100}
                visible={i < 3}
                key={a.time + a.info}
              />
            ))
            .reverse()
        ) : (
          <div className="flex items-center w-full h-full bg-main-black/20 py-7 justify-center">
            <Loader />
          </div>
        )}
      </div>
    </div>
  );
}
