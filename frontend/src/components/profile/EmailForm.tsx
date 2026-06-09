import { yupResolver } from "@hookform/resolvers/yup";
import React from "react";
import { useForm } from "react-hook-form";
import { profilesEmailSchema } from "./validation";
import FormField from "../auth/FormField";
import { Button } from "../retroui/Button";
import $api from "@/http/axios-client";
import { toast } from "sonner";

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

  const processInputs = async (data: TChangeEmail) => {
    const { newEmail } = data;

    try {
      await $api.put("/change", {
        type: "email",
        email: newEmail,
      });
      window.location.reload();
    } catch (e) {
      console.log(e);
      toast.error("Something went wrong!");
    }
  };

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
