import { GluestackUIProvider } from "@/src/shared/components/ui/gluestack-ui-provider";
import React from "react";

interface Props {
  children: React.ReactNode;
}

export default function GluestackProvider({ children }: Props) {
  return <GluestackUIProvider>{children}</GluestackUIProvider>;
}
