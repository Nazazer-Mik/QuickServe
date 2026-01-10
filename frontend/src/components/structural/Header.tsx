import { motion } from "motion/react";
import { Text } from "../retroui/Text";
import { Link } from "@tanstack/react-router";

export default function Header({ appear = false }: { appear?: boolean }) {
  const TOP_SPACING = 110;
  const BORDER_WIDTH = 3;

  const top = "-" + (TOP_SPACING + BORDER_WIDTH) + "px";

  return (
    <motion.div
      className={`absolute ${appear ? "-top-100" : "-top-[113px]"} left-[50vw] translate-x-[-20vw]`}
      animate={{ top }}
      transition={{ type: "spring", bounce: 0.4, duration: 1.1 }}
    >
      <div
        className={`bg-main-blue h-50 w-[40vw] border-3 border-main-black relative`}
      >
        <div className={`h-[110px] w-full`} />
        <div
          className={`absolute inset-x-0 bottom-0 top-[110px] flex items-center justify-evenly`}
        >
          {["Home", "Servers", "FAQ", "Memberships", "Profile"].map(
            (pageName) => (
              <Text
                as="h4"
                className="text-main-black cursor-pointer hover:underline decoration-main-yellow"
                key={pageName}
              >
                <Link
                  to={"/" + pageName.toLowerCase()}
                  activeProps={{
                    className: "underline decoration-main-yellow",
                  }}
                >
                  {pageName}
                </Link>
              </Text>
            )
          )}
        </div>
      </div>
    </motion.div>
  );
}
