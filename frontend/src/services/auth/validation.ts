import * as yup from "yup";

const username = {
  username: yup
    .string()
    .required()
    .min(3, "username must have at least 3 characters"),
};

const email = {
  email: yup.string().required().email("incorrect format of email address"),
};

const passwordRegistration = {
  password: yup
    .string()
    .required()
    .min(8, "password must have at least 8 characters")
    .matches(/[a-z]/, "password must contain a lowercase letter")
    .matches(/[A-Z]/, "password must contain a uppercase letter")
    .matches(/\d/, "password must contain a number")
    .matches(/[^a-zA-Z0-9]/, "password must contain a special character"),
};

const passwordLogin = {
  password: yup.string().required(),
};

export const loginSchema = yup.object({ ...email, ...passwordLogin });

export const registrartionSchema = yup.object({
  ...username,
  ...email,
  ...passwordRegistration,
});
