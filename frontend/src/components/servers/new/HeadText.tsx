import { Text } from "@/components/retroui/Text";
import { type ReactNode } from "react";

export default function HeadText(props: { children: ReactNode }) {
  return (
    <Text
      as={"h3"}
      className="text-main-white text-3xl text-shadow-[3px_4px_1px_rgba(0_0_0_/_1)]"
    >
      {props.children}
    </Text>
  );
}
