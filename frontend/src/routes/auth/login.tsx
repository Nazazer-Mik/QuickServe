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

type Inputs = {
  email: string;
  password: string;
};

export const Route = createFileRoute("/auth/login")({
  component: RouteComponent,
});

function RouteComponent() {
  const [transitionActive, setTransitionActive] =
    React.useState<boolean>(false);
  const navigate = useNavigate({ from: "/auth/login" });
  const [scope, animate] = useAnimate();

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

  // Form data
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({ resolver: yupResolver(loginSchema) });

  // Send data to the server, once validation is done
  const processSubmit = (inputs: Inputs) => {
    console.log(inputs);

    processTransition();
  };

  return (
    <AuthEnvironment transitionActive={transitionActive} blockScope={scope}>
      <Card className="p-4">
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

            <Button type="submit">Login</Button>
          </form>
        </Card.Content>
      </Card>
    </AuthEnvironment>
  );
}
