import { EntranceAnimation } from "../EntranceAnimation";
import BackButton from "../BackButton";
import HeadText from "../HeadText";
import VersionButton from "../VersionButton";

interface Props {
  back(): void;
  versions: string[];
  selectVersion(key: any, value: any): void;
}

export default function VersionSelectionPage({
  back,
  versions,
  selectVersion,
}: Props) {
  return (
    <>
      <EntranceAnimation delay={0}>
        <BackButton onClick={back} />
        <HeadText>Which version of server would you like?</HeadText>
      </EntranceAnimation>
      <EntranceAnimation delay={0.25}>
        <div className="flex flex-wrap justify-center gap-6 max-w-[40vw]">
          {versions.map((v) => (
            <VersionButton onClick={() => selectVersion("version", v)}>
              {v}
            </VersionButton>
          ))}
        </div>
      </EntranceAnimation>
    </>
  );
}
