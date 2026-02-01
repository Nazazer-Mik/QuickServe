import { Text } from "../retroui/Text";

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

export default HorizontalHeading;
