import { EntranceAnimation } from "../EntranceAnimation";
import BackButton from "../BackButton";
import HeadText from "../HeadText";
import { Input } from "@/components/retroui/Input";
import ErrorWrapper from "@/components/auth/ErrorWrapper";
import { Button } from "@/components/retroui/Button";
import { useForm } from "react-hook-form";
import type { Selection } from "./selection.type";
import { Label } from "@/components/retroui/Label";

interface Props {
  back(): void;
  setOption(key: keyof Selection, value: string): void;
}

interface Preferences {
  title: string;
  password: string;
}

function PrefLabel(props: { id: string; text: string }) {
  return (
    <Label
      htmlFor={props.id}
      className="self-start font-bold text-main-white text-shadow-[2px_3px_1px_rgba(0_0_0_/_1)] mt-2 -mb-2 text-xl"
    >
      {props.text}
    </Label>
  );
}

export default function PasswordSelectionPage({ back, setOption }: Props) {
  // Password page
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Preferences>();

  const processSubmit = (data: Preferences) => {
    setOption("title", data.title);
    back();
    setOption("password", data.password);
  };

  return (
    <>
      <EntranceAnimation delay={0}>
        <BackButton onClick={back} />
        <HeadText>Set preferences for your server:</HeadText>
      </EntranceAnimation>
      <EntranceAnimation delay={0.25}>
        <form onSubmit={handleSubmit(processSubmit)}>
          <div className="flex flex-col items-center gap-5 w-[25vw]">
            <PrefLabel id="title" text="Server Name:" />
            <Input
              type="text"
              placeholder="Name to show on dashboard"
              className="bg-main-white w-full text-center"
              {...register("title", { required: true })}
              maxLength={30}
              aria-invalid={!!errors.title}
            />
            <PrefLabel id="password" text="Server password:" />
            <Input
              type="password"
              placeholder="CrazyPassword67!"
              className="bg-main-white w-full text-center"
              {...register("password", { required: true })}
              maxLength={40}
              aria-invalid={!!errors.password}
            />
            <ErrorWrapper>
              <b className="text-shadow-lg/30 text-lg text-[#e63946]">
                {(!!errors.password || !!errors.title) &&
                  "Please fill all the fields above."}
              </b>
            </ErrorWrapper>
            <Button type="submit">Launch server!</Button>
          </div>
        </form>
      </EntranceAnimation>
    </>
  );
}
