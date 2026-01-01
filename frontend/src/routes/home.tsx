import { Text } from "@/components/retroui/Text";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";

export const Route = createFileRoute("/home")({
  component: RouteComponent,
});

function RouteComponent() {
  const HEADER_TOP_SPACING = 110; // was 30
  const BORDER_WIDTH = 3;

  return (
    <div className="w-screen min-h-screen bg-main-white">
      <motion.div
        className="absolute -top-100 left-[50vw] translate-x-[-20vw]"
        animate={{ top: "-" + (HEADER_TOP_SPACING + BORDER_WIDTH) + "px" }}
        transition={{ type: "spring", bounce: 0.4, duration: 1.1 }}
      >
        <div
          className={`bg-main-blue h-50 w-[40vw] border-3 border-main-black relative`} // was h-30
        >
          <div className={`h-[110px] w-full`} />
          <div
            className={`absolute inset-x-0 bottom-0 top-[110px] flex items-center justify-evenly`}
          >
            {["Home", "Games", "Servers", "FAQ", "Profile"].map((pageName) => (
              <Text as="h4" className="text-main-black">
                {pageName}
              </Text>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
