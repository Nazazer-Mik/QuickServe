import useHistoryStore from "@/store/historyStore";
import { useRouterState } from "@tanstack/react-router";
import React from "react";

export function HistoryTracker() {
  const currentPath = useRouterState({ select: (state) => state.location }) as {
    href: string;
  };
  const { setPath } = useHistoryStore();

  React.useEffect(() => {
    setPath(currentPath.href);
  }, [currentPath]);

  return null;
}
