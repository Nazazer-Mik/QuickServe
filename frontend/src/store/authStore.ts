import $api from "@/http/axios-client";
import type { LoginInputs } from "@/routes/auth/login";
import type { RegistrationInputs } from "@/routes/auth/registration";
import createSelectors from "@/services/zustand/propsCreator";
import { AxiosError } from "axios";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface AuthState {
  userData: {
    username: string;
    email: string;
  };
}

interface AuthActions {
  registration: (
    inputs: RegistrationInputs,
    proceed: () => void,
  ) => Promise<string | void>;
  login: (inputs: LoginInputs, proceed: () => void) => Promise<string | void>;
  logout: () => Promise<void>;
}

const useAuthStoreBase = create<AuthState & AuthActions>()(
  devtools((set) => ({
    userData: { username: "", email: "" },
    registration: async (inputs, proceed) => {
      try {
        await $api.post("/registration", inputs);
        proceed();
      } catch (e) {
        if (e instanceof AxiosError) {
          if (e.status === 409) {
            return "This email already exists!";
          } else {
            return "Internal server error!";
          }
        }
      }
    },
    login: async (inputs, proceed) => {
      try {
        const res = await $api.post("/login", inputs);
        const { username, email, accessToken } = res.data;

        set((state) => ({
          userData: { username, email },
        }));

        localStorage.setItem("accessToken", accessToken);

        proceed();
      } catch (e) {
        if (e instanceof AxiosError) {
          if (e.status === 409) {
            return "Incorrect syntax of credentials";
          } else {
            return "Internal server error!";
          }
        }
      }
    },
    logout: async () => {
      try {
        await $api.post("/logout");

        localStorage.removeItem("accessToken");
        set(() => ({ userData: { username: "", email: "" } }));
      } catch (e) {
        console.log(e);
      }
    },
  })),
);

const useAuthStore = createSelectors(useAuthStoreBase);

export default useAuthStore;
