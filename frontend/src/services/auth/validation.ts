import * as yup from "yup";

export const usernameValidationRule = yup
  .string()
  .required()
  .min(3, "username must have at least 3 characters");

export const emailValidationRule = yup
  .string()
  .required()
  .email("incorrect format of email address");

export const passwordValidationRule = yup
  .string()
  .required()
  .min(8, "password must have at least 8 characters")
  .matches(/[a-z]/, "password must contain a lowercase letter")
  .matches(/[A-Z]/, "password must contain a uppercase letter")
  .matches(/\d/, "password must contain a number")
  .matches(/[^a-zA-Z0-9]/, "password must contain a special character");

const email = {
  email: emailValidationRule,
};

const passwordLogin = {
  password: yup.string().required(),
};

export const loginSchema = yup.object({ ...email, ...passwordLogin });

export const registrartionSchema = yup.object({
  ...email,
  password: passwordValidationRule,
  username: usernameValidationRule,
});
