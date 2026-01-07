import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import React from "react";
import { useAnimate } from "motion/react";
import AuthEnvironment from "@/components/auth/AuthEnvironment";
import Branding from "@/components/Branding";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "@/services/auth/validation";
import FormField from "@/components/auth/FormField";
import useAuthStore from "@/store/authStore";
import ServerError from "@/components/auth/ServerError";
import { Loader } from "@/components/retroui/Loader";

export type LoginInputs = {
  email: string;
  password: string;
};

export const Route = createFileRoute("/auth/login")({
  component: RouteComponent,
});

const LOCK_TIME = 1500; // ms

function RouteComponent() {
  const [transitionActive, setTransitionActive] =
    React.useState<boolean>(false);
  const navigate = useNavigate({ from: "/auth/login" });
  const [scope, animate] = useAnimate();
  const [serverError, setServerError] = React.useState("");

  // Form data
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInputs>({ resolver: yupResolver(loginSchema) });

  // When crenetials are incorrect, lock window to prevents DOS
  const [windowLocked, setWindowLocked] = React.useState(false);

  // Animation of leaving
  const leavePage = (to: string) => {
    animate(
      scope.current,
      { top: "-50vh" },
      { type: "spring", duration: 0.75 }
    );

    setTimeout(() => {
      navigate({ to });
    }, 800);
  };

  // Once login is successful complete animations and forward to home page
  const processTransition = () => {
    setTransitionActive(true);

    setTimeout(() => {
      leavePage("/home");
    }, 1300);
  };

  // Send data to the server, once validation is done
  const login = useAuthStore.use.login();

  const processSubmit = async (data: LoginInputs) => {
    const res = await login(data, () => processTransition());
    if (res) {
      setWindowLocked(true);

      setTimeout(() => {
        setWindowLocked(false);
        setServerError(res);
      }, LOCK_TIME);
    } else {
      setServerError("");
    }
  };

  const LoaderBlock = () => (
    <div className="absolute inset-0 flex items-center justify-center z-1">
      <Loader />
    </div>
  );

  return (
    <AuthEnvironment transitionActive={transitionActive} blockScope={scope}>
      {windowLocked && LoaderBlock()}
      <Card
        className={`p-4 duration-150 ease-out ${windowLocked ? "grayscale-80 pointer-events-none brightness-50" : ""}`}
      >
        <Card.Title className="text-center">
          Sign in to <Branding />
        </Card.Title>
        <Card.Content>
          <form
            className="flex justify-center items-center flex-col gap-8"
            onSubmit={handleSubmit(processSubmit)}
          >
            <div className="w-80">
              <FormField
                title="Email address"
                id="email"
                type="text"
                placeholder="example@domain.com"
                error={errors.email?.message}
                options={register("email")}
              />
              <FormField
                title="Password"
                id="password"
                type="password"
                placeholder="WeirdFox12!"
                error={errors.password?.message}
                options={register("password")}
              />

              <p className="mt-3 text-center">
                Don't have account yet? Register{" "}
                <span
                  className="underline cursor-pointer"
                  onClick={() => leavePage("/auth/registration")}
                >
                  here
                </span>
                .
              </p>
            </div>

            <ServerError>{serverError}</ServerError>

            <Button type="submit">Login</Button>
          </form>
        </Card.Content>
      </Card>
    </AuthEnvironment>
  );
}
