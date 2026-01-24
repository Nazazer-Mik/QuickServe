import { EntranceAnimation } from "../EntranceAnimation";
import BackButton from "../BackButton";
import HeadText from "../HeadText";
import { Input } from "@/components/retroui/Input";
import ErrorWrapper from "@/components/auth/ErrorWrapper";
import { Button } from "@/components/retroui/Button";
import { useForm } from "react-hook-form";
import type { Selection } from "./selection.type";

interface Props {
  back(): void;
  setPassword(key: keyof Selection, value: string): void;
}

export default function PasswordSelectionPage({ back, setPassword }: Props) {
  // Password page
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ password: string }>();

  return (
    <>
      <EntranceAnimation delay={0}>
        <BackButton onClick={back} />
        <HeadText>Please set the password for your server:</HeadText>
      </EntranceAnimation>
      <EntranceAnimation delay={0.25}>
        <form
          onSubmit={handleSubmit((d) => setPassword("password", d.password))}
        >
          <div className="flex flex-col items-center gap-5 w-[25vw]">
            <Input
              type="password"
              placeholder="CrazyPassword67!"
              className="bg-main-white w-full text-center"
              {...register("password", { required: true })}
              aria-invalid={!!errors.password}
            />
            <ErrorWrapper>
              <b className="text-shadow-lg/30 text-lg text-[#e63946]">
                {!!errors.password && "Server must have a password."}
              </b>
            </ErrorWrapper>
            <Button type="submit">Launch server!</Button>
          </div>
        </form>
      </EntranceAnimation>
    </>
  );
}
