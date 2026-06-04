import React from "react";
import FormField from "../auth/FormField";
import { Button } from "../retroui/Button";
import { profilesUsernameSchema } from "./validation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

type TChangeUsername = {
  newUsername: string;
};

export default function UsernameForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TChangeUsername>({
    resolver: yupResolver(profilesUsernameSchema),
  });

  const processInputs = (data: TChangeUsername) => {
    // username
  };

  return (
    <form
      className="box-border p-5 pt-0"
      onSubmit={handleSubmit(processInputs)}
    >
      <section className="w-full mb-5 mt-3">
        <FormField
          title="New Username"
          id="new-username"
          type="text"
          placeholder="JohnDoe123"
          error={errors.newUsername?.message?.replace("newUsername", "This")}
          options={register("newUsername")}
        />
      </section>
      <div className="w-full flex justify-end">
        <Button type="submit">Submit</Button>
      </div>
    </form>
  );
}
