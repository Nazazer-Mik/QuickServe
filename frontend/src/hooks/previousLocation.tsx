import { useRouterState } from "@tanstack/react-router";

export function usePreviousLocation() {
  const location = useRouterState();
}
