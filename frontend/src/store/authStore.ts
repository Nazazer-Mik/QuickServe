import $api from "@/http/axios-client";
import type { LoginInputs } from "@/routes/auth/login";
import type { RegistrationInputs } from "@/routes/auth/registration";
import createSelectors from "@/services/zustand/propsCreator";
import { AxiosError } from "axios";
import { create } from "zustand";

interface AuthState {
  username: string;
  email: string;
}

interface AuthActions {
  registration: (
    inputs: RegistrationInputs,
    proceed: () => void
  ) => Promise<string | void>;
  login: (
    inputs: LoginInputs,
    proceed: () => void,
    lock: () => void
  ) => Promise<void>;
}

const useAuthStoreBase = create<AuthState & AuthActions>((set) => ({
  username: "",
  email: "",
  registration: async (inputs, proceed) => {
    try {
      await $api.post("/registration", inputs);
      proceed();
    } catch (e) {
      if (e instanceof AxiosError) {
        if (e.status === 409) {
          return "This email already exists!";
        }
        console.log(e);
      }
    }
  },
  login: async (inputs, proceed, lock) => {
    try {
      const res = await $api.post("/login", inputs);

      // NEED TO SAVE TOKENS

      proceed();
    } catch (e) {
      if (e instanceof AxiosError) {
        console.log(e);

        // NEED TO DISPLAY SERVER ERRORS
      }
    }
  },
}));

const useAuthStore = createSelectors(useAuthStoreBase);

export default useAuthStore;
