import React from "react";
import { Dialog } from "../retroui/Dialog";
import { Text } from "../retroui/Text";
import { Button } from "../retroui/Button";
import { useForm } from "react-hook-form";
import { Label } from "../retroui/Label";
import { Input } from "../retroui/Input";
import FormField from "../auth/FormField";

export type TDialogState = "none" | "username" | "email" | "password";

interface IChangeDialog {
  state: TDialogState;
  close(): void;
}

export default function ChangeDialog({ state, close }: IChangeDialog) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <Dialog open={state !== "none"} onOpenChange={close}>
      <Dialog.Content>
        <Dialog.Header>
          <Text as={"h5"} className="mr-5">
            Update Account Information
          </Text>
        </Dialog.Header>
        <form className="box-border p-5 pt-0">
          <section className="w-full mb-5 mt-3">
            {state === "email" && (
              <>
                <FormField
                  title="Old Email"
                  id="old-email"
                  type="text"
                  placeholder="old@example.com"
                  error={""}
                  options={register("old-email")}
                />
                <FormField
                  title="New Email"
                  id="new-email"
                  type="text"
                  placeholder="new@example.com"
                  error={""}
                  options={register("new-email")}
                />
              </>
            )}
            {state === "username" && (
              <FormField
                title="New Username"
                id="new-username"
                type="text"
                placeholder="JohnDoe123"
                error={""}
                options={register("new-username")}
              />
            )}
            {state === "password" && (
              <>
                <FormField
                  title="Old Password"
                  id="old-password"
                  type="password"
                  error={""}
                  options={register("old-password")}
                />
                <FormField
                  title="New Password"
                  id="new-password"
                  type="password"
                  error={""}
                  options={register("new-password")}
                />
                <FormField
                  title="Repeat Password"
                  id="repeat-password"
                  type="password"
                  error={""}
                  options={register("repeat-password")}
                />
              </>
            )}
          </section>
          <div className="w-full flex justify-end">
            <Button type="submit">Submit</Button>
          </div>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
