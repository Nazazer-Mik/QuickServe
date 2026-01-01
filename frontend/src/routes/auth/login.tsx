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

  // Once login is successful complete animations and forward to home page
  const processTransition = () => {
    setTransitionActive(true);

    setTimeout(() => {
      animate(
        scope.current,
        { top: "-50vh" },
        { type: "spring", duration: 0.75 }
      );

      setTimeout(() => {
        navigate({ to: "/home" });
      }, 800);
    }, 1300);
  };

  return (
    <AuthEnvironment transitionActive={transitionActive} blockScope={scope}>
      <Card className="p-4">
        <Card.Title className="text-center">
          Sign in to <Branding />
        </Card.Title>
        <Card.Content>
          <div className="flex justify-center items-center flex-col gap-10">
            <div className="w-80">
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
            </div>

            <Button onClick={processTransition}>Login</Button>
          </div>
        </Card.Content>
      </Card>
    </AuthEnvironment>
  );
}
