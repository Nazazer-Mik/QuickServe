import { Dialog } from "../retroui/Dialog";
import { Text } from "../retroui/Text";
import UsernameForm from "./UsernameForm";
import EmailForm from "./EmailForm";
import PasswordForm from "./PasswordForm";

export type TDialogState = "none" | "username" | "email" | "password";

interface IChangeDialog {
  state: TDialogState;
  close(): void;
}

export default function ChangeDialog({ state, close }: IChangeDialog) {
  const showForm = () => {
    if (state === "username") return <UsernameForm />;
    else if (state === "email") return <EmailForm />;
    else if (state === "password") return <PasswordForm />;
  };

  return (
    <Dialog open={state !== "none"} onOpenChange={close}>
      <Dialog.Content>
        <Dialog.Header>
          <Text as={"h5"} className="mr-5">
            Update Account Information
          </Text>
        </Dialog.Header>
        {showForm()}
      </Dialog.Content>
    </Dialog>
  );
}
