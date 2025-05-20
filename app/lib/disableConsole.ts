"use client"; // Necessário para App Router no lado do cliente

import { useEffect } from "react";

export function DisableConsole() {
  useEffect(() => {
      console.error = () => {};
  }, []);

  return null;
}