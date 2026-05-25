import React from "react";
import { Dialog } from "../retroui/Dialog";
import { Text } from "../retroui/Text";
import { Button } from "../retroui/Button";
import { useForm } from "react-hook-form";
import FormField from "../auth/FormField";

export type TDialogState = "none" | "username" | "email" | "password";

interface IChangeDialog {
  state: TDialogState;
  close(): void;
}

// Types for different windows, depending on what use is changing
type TChangeUsername = {
  newUsername: string;
};

type TChangeEmail = {
  newEmail: string;
  repeatEmail: string;
};

type TChangePassword = {
  oldPassword: string;
  newPassword: string;
  repeatPassword: string;
};

type TChangeCreds = TChangeUsername | TChangeEmail | TChangePassword;

export default function ChangeDialog({ state, close }: IChangeDialog) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TChangeCreds>();

  const processInputs = (data: TChangeCreds) => {
    switch (state) {
      case "username":
        break;
      case "email":
        break;
      case "password":
    }
  };

  return (
    <Dialog open={state !== "none"} onOpenChange={close}>
      <Dialog.Content>
        <Dialog.Header>
          <Text as={"h5"} className="mr-5">
            Update Account Information
          </Text>
        </Dialog.Header>
        <form
          className="box-border p-5 pt-0"
          onSubmit={handleSubmit(processInputs)}
        >
          <section className="w-full mb-5 mt-3">
            {state === "email" && (
              <>
                <FormField
                  title="New Email"
                  id="new-email"
                  type="text"
                  placeholder="new@example.com"
                  error={""}
                  options={register("newEmail")}
                />
                <FormField
                  title="Repeat Email"
                  id="repeat-email"
                  type="text"
                  placeholder="new@example.com"
                  error={""}
                  options={register("repeatEmail")}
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
                options={register("newUsername")}
              />
            )}
            {state === "password" && (
              <>
                <FormField
                  title="Old Password"
                  id="old-password"
                  type="password"
                  placeholder=""
                  error={""}
                  options={register("oldPassword")}
                />
                <FormField
                  title="New Password"
                  id="new-password"
                  type="password"
                  placeholder=""
                  error={""}
                  options={register("newPassword")}
                />
                <FormField
                  title="Repeat Password"
                  id="repeat-password"
                  type="password"
                  placeholder=""
                  error={""}
                  options={register("repeatPassword")}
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
