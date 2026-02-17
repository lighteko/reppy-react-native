import Providers from "@/src/_providers";
import { Slot } from "expo-router";
import React from "react";
import "@/global.css";

export default function RootLayout() {
  return (
    <Providers>
      <Slot />
    </Providers>
  );
}
