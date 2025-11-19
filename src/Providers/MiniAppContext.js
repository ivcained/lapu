"use client";
import { createContext, useContext, useEffect, useState } from "react";
import sdk from "@farcaster/miniapp-sdk";
import NoMiniApp from "@/components/NoMiniApp";

const MiniAppContext = createContext(null);

export const useMiniApp = () => useContext(MiniAppContext);

export function MiniAppProvider({ children }) {
  const [state, setState] = useState({
    context: null,
    user: null,
    error: null,
  });

  useEffect(() => {
    const init = async () => {
      try {
        const context = await sdk.context;
        const authResponse = await fetch("/api/auth", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fid: context.user.fid,
          }),
        }).catch(() => null);

        const user = authResponse ? await authResponse.json() : { fid: context.user.fid };

        setState({
          context,
          user,
          error: null,
        });

        sdk.actions.ready();
      } catch (error) {
        setState((prev) => ({ ...prev, error }));
      }
    };

    init();
  }, []);

  if (state.error) {
    return <NoMiniApp />;
  }

  if (!state.context) {
    return null;
  }

  return (
    <MiniAppContext.Provider value={state}>{children}</MiniAppContext.Provider>
  );
}
