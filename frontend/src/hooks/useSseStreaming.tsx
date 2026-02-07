import React from "react";

function useSseStreaming(url: string, onMessage: (message: string) => void) {
  const esHandle = React.useRef<null | EventSource>(null);

  const connectSSE = () => {
    if (!esHandle.current) {
      esHandle.current = new EventSource(
        import.meta.env.VITE_ENDPOINT_ADDRESS + url,
        { withCredentials: true },
      );
    }

    esHandle.current.onmessage = (ev) => {
      onMessage(ev.data);
    };

    esHandle.current.onerror = (ev) => {
      console.log("SSE ERROR!");
      console.log(ev);
    };
  };

  const disconnectSSE = () => {
    if (esHandle.current) {
      esHandle.current.close();
      esHandle.current = null;
    }
  };

  React.useEffect(() => {
    connectSSE();

    return disconnectSSE;
  }, []);
}

export default useSseStreaming;
