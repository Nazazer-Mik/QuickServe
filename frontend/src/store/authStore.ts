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
  ) => Promise<void>;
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
      const res = await $api.post("/registration", inputs);

      console.log(res);

      // proceed();
    } catch (e) {
      if (e instanceof AxiosError) {
        console.log(e);
      }
    }
  },
  login: async (inputs, proceed, lock) => {
    try {
      //   const res = await $api.post("/login", inputs);

      proceed();
    } catch (e) {
      if (e instanceof AxiosError) {
        console.log(e);
      }
    }
  },
}));

const useAuthStore = createSelectors(useAuthStoreBase);

export default useAuthStore;
