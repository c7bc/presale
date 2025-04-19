"use client";

import { useEffect } from "react";

export function DisableConsole() {
  useEffect(() => {
      console.error = () => {};
  }, []);

  return null;
}