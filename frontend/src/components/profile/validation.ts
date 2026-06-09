import {
  emailValidationRule,
  passwordValidationRule,
  usernameValidationRule,
} from "@/services/auth/validation";
import * as yup from "yup";

export const profilesUsernameSchema = yup.object({
  newUsername: usernameValidationRule,
});

export const profilesEmailSchema = yup.object({
  newEmail: emailValidationRule,
  repeatEmail: emailValidationRule.oneOf(
    [yup.ref("newEmail")],
    "Emails must match!",
  ),
});

export const profilesPasswordSchema = yup.object({
  oldPassword: passwordValidationRule,
  newPassword: passwordValidationRule,
  repeatPassword: passwordValidationRule.oneOf(
    [yup.ref("newPassword")],
    "Passwords must match!",
  ),
});
