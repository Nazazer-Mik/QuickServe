import { Accordion } from "@/components/retroui/Accordion";
import { Text } from "@/components/retroui/Text";
import AnimatedList from "@/components/structural/AnimatedList";
import Header from "@/components/structural/Header";
import HeaderSpacer from "@/components/structural/HeaderSpacer";
import { copyText } from "@/utils";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { motion } from "motion/react";

export const Route = createFileRoute("/faq")({
  component: RouteComponent,
});

function SupportEmail() {
  const email: string = import.meta.env.VITE_SUPPORT_EMAIL;
  const onClick = () => {
    copyText(email);
    toast.success("Address copied!");
  };

  return (
    <u
      className="font-bold decoration-2 decoration-main-yellow cursor-pointer"
      onClick={onClick}
    >
      {email}
    </u>
  );
}

function RouteComponent() {
  const QAs = {
    "How does it work?": `Once you create a game in our online portal, our servers
                automatically spin up a headless game server in the cloud. When
                it’s up and running, you can find and copy the connection link
                and paste it into your game client to join.`,
    "Should I stop the server when nobody is playing?": `Not necessarily. You can leave the server running if you want
                the game world to continue living while you’re away.`,
    "What if the game or game version I’m looking for is not in the list?": (
      <>
        `Please feel free to contact us at {<SupportEmail />} with a request to
        add your game or specific version.`
      </>
    ),
    "Are my game saves stored in a safe place?": `Yes. In addition to being stored on the server itself, your game
                saves are regularly backed up to dedicated file storage.`,
    "I can’t connect to the game server. What should I do?": (
      <>
        `Please check the developer console for any error details (Ctrl + Shift
        + i → Console), take a screenshot, and send it to our support team at{" "}
        {<SupportEmail />}.`
      </>
    ),
  };

  const QAsWrapped = Object.entries(QAs).map(([question, answer], i) => (
    <Accordion.Item
      value={`q -${i}`}
      className={`data-[state="open"]:bg-main-yellow`}
    >
      <Accordion.Header>{question}</Accordion.Header>
      <Accordion.Content>{answer}</Accordion.Content>
    </Accordion.Item>
  ));

  return (
    <div className="w-screen min-h-screen bg-main-white">
      <Header />
      <HeaderSpacer />
      <div className="w-full mt-15 flex items-center justify-center flex-col">
        <motion.div
          className="w-[40vw] text-left"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            type: "tween",
            duration: 0.3,
            delay: 0.1,
          }}
        >
          <Text
            as={"h3"}
            className="text-3xl text-main-black text-shadow-[4px_0px_1px_rgba(255_204_0_/_1)]"
          >
            Welcome to our Knowledge Base Hub!
          </Text>
          <div className="w-full h-0 border-3 border-main-black mt-5 mb-8" />
        </motion.div>
        <div className="w-[40vw]">
          <Accordion type="single" collapsible className="space-y-5">
            <AnimatedList
              list={QAsWrapped}
              ids={Array.from(Array(QAsWrapped.length).keys().toString())}
            />
          </Accordion>
        </div>
      </div>
    </div>
  );
}
