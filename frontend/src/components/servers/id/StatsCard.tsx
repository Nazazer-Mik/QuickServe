import { Text } from "@/components/retroui/Text";

interface Props {
  info: string;
  description: string;
  color: string;
}

export default function StatsCard(props: Props) {
  const { info, description, color } = props;

  return (
    <div className="bg-main-white shadow-[5px_5px_1px_rgba(0_0_0_/_1)] relative">
      <Text as={"h3"} className="p-6 pb-12 text-center">
        {info}
      </Text>
      <p
        className={`absolute bottom-0 left-0 right-0 font-bold p-1 ${color} font-[Tomorrow] text-center`}
      >
        {description}
      </p>
    </div>
  );
}
