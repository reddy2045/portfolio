import React, { createContext, useContext } from "react";

const PresenceContext = createContext({});

export function PresenceGate({
  children,
}: {
  children: (props: { isPresent: boolean; gate: Record<string, never> }) => React.ReactNode;
}) {
  return <PresenceContext.Provider value={{}}>{children({ isPresent: true, gate: {} })}</PresenceContext.Provider>;
}
