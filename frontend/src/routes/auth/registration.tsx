import AuthEnvironment from "@/components/auth/AuthEnvironment";
import Branding from "@/components/Branding";
import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import { Input } from "@/components/retroui/Input";
import { Label } from "@radix-ui/react-label";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useAnimate } from "motion/react";
import React from "react";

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

  return (
    <AuthEnvironment transitionActive={transitionActive} blockScope={scope}>
      <Card className="p-4">
        <Card.Title className="text-center">
          Welcome to <Branding />!
        </Card.Title>
        <Card.Content>
          <div className="flex justify-center items-center flex-col gap-10">
            <div className="w-80">
              <div className="mb-3">
                <Label htmlFor="name">Nickname</Label>
                <Input type="text" id="name" placeholder="LazyPotato" />
              </div>
              <div className="mb-3">
                <Label htmlFor="email">Email address</Label>
                <Input
                  type="email"
                  id="email"
                  placeholder="example@domain.com"
                />
              </div>
              <div>
                <Label htmlFor="pokemon">Password</Label>
                <Input type="password" id="password" placeholder="WeirdFox!" />
              </div>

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

            <Button onClick={processTransition}>Submit</Button>
          </div>
        </Card.Content>
      </Card>
    </AuthEnvironment>
  );
}
