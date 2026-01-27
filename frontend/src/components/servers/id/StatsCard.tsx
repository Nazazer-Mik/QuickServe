import { Text } from "@/components/retroui/Text";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  description: string;
  color: string;
}

export default function StatsCard(props: Props) {
  const { children, description, color } = props;

  return (
    <div className="bg-main-white shadow-[5px_5px_1px_rgba(0_0_0_/_1)] flex flex-col justify-between items-center w-full">
      {children}
      <p
        className={`w-full font-bold p-1 ${color} font-[Tomorrow] text-center`}
      >
        {description}
      </p>
    </div>
  );
}
