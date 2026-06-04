import { yupResolver } from "@hookform/resolvers/yup";
import React from "react";
import { useForm } from "react-hook-form";
import { profilesEmailSchema } from "./validation";
import FormField from "../auth/FormField";
import { Button } from "../retroui/Button";

type TChangeEmail = {
  newEmail: string;
  repeatEmail: string;
};

export default function EmailForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TChangeEmail>({
    resolver: yupResolver(profilesEmailSchema),
  });

  const processInputs = (data: TChangeEmail) => {
    //
  };

  console.log(errors);

  return (
    <form
      className="box-border p-5 pt-0"
      onSubmit={handleSubmit(processInputs)}
    >
      <section className="w-full mb-5 mt-3">
        <FormField
          title="New Email"
          id="new-email"
          type="text"
          placeholder="new@example.com"
          error={errors.newEmail?.message?.replace("newEmail", "this")}
          options={register("newEmail")}
        />
        <FormField
          title="Repeat Email"
          id="repeat-email"
          type="text"
          placeholder="new@example.com"
          error={errors.repeatEmail?.message?.replace("repeatEmail", "this")}
          options={register("repeatEmail")}
        />
      </section>
      <div className="w-full flex justify-end">
        <Button type="submit">Submit</Button>
      </div>
    </form>
  );
}
