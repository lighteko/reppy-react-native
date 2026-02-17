import React from "react";
import GluestackProvider from "./GluestackProvider";
import TanStackQueryProvider from "./TanStackQueryProvider";

interface Props {
  children: React.ReactNode;
}

const providers = [GluestackProvider, TanStackQueryProvider];

export default function Providers({ children }: Props) {
  return (
    <>
      {providers.reduceRight(
        (acc, CurrentProvider) => (
          <CurrentProvider>{acc}</CurrentProvider>
        ),
        children,
      )}
    </>
  );
}
