import React from "react";
import { profilesPasswordSchema } from "./validation";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import FormField from "../auth/FormField";
import { Button } from "../retroui/Button";
import $api from "@/http/axios-client";
import { toast } from "sonner";

type TChangePassword = {
  oldPassword: string;
  newPassword: string;
  repeatPassword: string;
};

export default function PasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TChangePassword>({
    resolver: yupResolver(profilesPasswordSchema),
  });
  const [error, setError] = React.useState("");
  const [oldPasswordError, setOldPasswordError] = React.useState("");

  const processInputs = async (data: TChangePassword) => {
    if (data.newPassword !== data.repeatPassword) {
      setError("Passwords must match!");
      return;
    }

    setError("");

    try {
      await $api.post("/check", {
        type: "password",
        password: data.oldPassword,
      });
    } catch (e) {
      setOldPasswordError("Incorrect old password!");
      return;
    }

    setOldPasswordError("");

    try {
      await $api.put("/change", {
        type: "password",
        password: data.newPassword,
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
          title="Old Password"
          id="old-password"
          type="password"
          placeholder=""
          error={
            errors.oldPassword?.message?.replace("oldPassword", "this") ??
            oldPasswordError
          }
          options={register("oldPassword")}
        />
        <FormField
          title="New Password"
          id="new-password"
          type="password"
          placeholder=""
          error={
            errors.newPassword?.message?.replace("newPassword", "this") ?? error
          }
          options={register("newPassword")}
        />
        <FormField
          title="Repeat Password"
          id="repeat-password"
          type="password"
          placeholder=""
          error={
            errors.repeatPassword?.message?.replace("repeatPassword", "this") ??
            error
          }
          options={register("repeatPassword")}
        />
      </section>
      <div className="w-full flex justify-end">
        <Button type="submit">Submit</Button>
      </div>
    </form>
  );
}
