import AuthEnvironment from "@/components/auth/AuthEnvironment";
import ErrorWrapper from "@/components/auth/ErrorWrapper";
import Branding from "@/components/Branding";
import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import { Input } from "@/components/retroui/Input";
import { Label } from "@radix-ui/react-label";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useAnimate } from "motion/react";
import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { capitilize } from "@/utils";
import { registrartionSchema } from "@/components/services/authValidation";
import FormField from "@/components/auth/FormField";

type Inputs = {
  username: string;
  email: string;
  password: string;
};

export const Route = createFileRoute("/auth/registration")({
  component: RouteComponent,
});

function RouteComponent() {
  const [transitionActive, setTransitionActive] =
    React.useState<boolean>(false);
  const navigate = useNavigate({ from: "/auth/registration" });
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

  // Once registration is successful complete animations and forward to home page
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
  } = useForm<Inputs>({ resolver: yupResolver(registrartionSchema) });

  // Send data to the server, once validation is done
  const processSubmit = (inputs: Inputs) => {
    console.log(inputs);

    processTransition();
  };

  return (
    <AuthEnvironment transitionActive={transitionActive} blockScope={scope}>
      <Card className="p-4">
        <Card.Title className="text-center">
          Welcome to <Branding />!
        </Card.Title>
        <Card.Content>
          <form
            className="flex justify-center items-center flex-col gap-8"
            onSubmit={handleSubmit(processSubmit)}
          >
            <div className="w-80">
              <FormField
                title="Nickname"
                id="name"
                type="text"
                placeholder="LazyPotato"
                error={errors.username?.message}
                options={register("username")}
              />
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
                Already have account? Login{" "}
                <span
                  className="underline cursor-pointer"
                  onClick={() => leavePage("/auth/login")}
                >
                  here
                </span>
                .
              </p>
            </div>

            <Button type="submit">Submit</Button>
          </form>
        </Card.Content>
      </Card>
    </AuthEnvironment>
  );
}
