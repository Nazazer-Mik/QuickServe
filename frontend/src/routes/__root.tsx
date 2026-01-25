import {
  Outlet,
  createRootRoute,
  useLocation,
  useNavigate,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";
import React from "react";
import useAuthStore from "@/store/authStore";
import { HistoryTracker } from "@/components/HistoryTracker";
import { Toaster } from "sonner";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const navigate = useNavigate({ from: "/" });
  const location = useLocation().pathname;
  const logOut = useAuthStore.use.logout();

  React.useEffect(() => {
    (async () => {
      const accessToken = localStorage.getItem("accessToken");

      if (
        !accessToken &&
        location !== "/" &&
        location !== "/auth/login" &&
        location !== "/auth/registration"
      ) {
        await logOut();
        await navigate({ to: "/auth/login" });
      }
    })();
  }, [location]);

  return (
    <>
      <HistoryTracker />
      <Outlet />
      <Toaster
        toastOptions={{
          style: {
            borderRadius: 0,
            borderWidth: 2,
            borderColor: "black",
            fontSize: "1rem",
          },
        }}
      />
      {/* <TanStackDevtools
        config={{
          position: 'bottom-right',
        }}
        plugins={[
          {
            name: 'Tanstack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      /> */}
    </>
  );
}
