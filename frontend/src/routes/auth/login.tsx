import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import { Input } from "@/components/retroui/Input";
import { Label } from "@radix-ui/react-label";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import React from "react";
import { useAnimate } from "motion/react";
import AuthEnvironment from "@/components/auth/AuthEnvironment";
import Branding from "@/components/Branding";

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

  return (
    <AuthEnvironment transitionActive={transitionActive} blockScope={scope}>
      <Card className="p-4">
        <Card.Title className="text-center">
          Sign in to <Branding />
        </Card.Title>
        <Card.Content>
          <form className="flex justify-center items-center flex-col gap-8">
            <div className="w-80">
              <div className="mb-3">
                <Label htmlFor="email">Email address</Label>
                <Input
                  type="text"
                  id="email"
                  placeholder="example@domain.com"
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input type="password" id="password" placeholder="WeirdFox!" />
              </div>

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

            <Button type="button" onClick={processTransition}>
              Login
            </Button>
          </form>
        </Card.Content>
      </Card>
    </AuthEnvironment>
  );
}
