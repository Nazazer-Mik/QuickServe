import RectBg from "@/components/animation/RectBg";
import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import { Input } from "@/components/retroui/Input";
import { Label } from "@radix-ui/react-label";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import React from "react";
import { motion, useAnimate } from "motion/react";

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
    <div className="w-screen h-screen">
      <RectBg active={transitionActive} />

      <motion.div
        ref={scope}
        className="absolute top-[-50vh] left-[50vw] -translate-50"
        animate={{ top: "50vh" }}
        transition={{ type: "spring", bounce: 0.4, duration: 1.1 }}
      >
        <Card className="p-4">
          <Card.Title className="text-center">
            Sign in to{" "}
            <span className="underline decoration-3">
              Quick
              <span className="text-transparent bg-clip-text bg-linear-to-r from-teal-500 to-emerald-500">
                Serve
              </span>
            </span>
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
                  <Input
                    type="password"
                    id="password"
                    placeholder="WeirdFox!"
                  />
                </div>
              </div>

              <Button onClick={processTransition}>Login</Button>
            </div>
          </Card.Content>
        </Card>
      </motion.div>
    </div>
  );
}
