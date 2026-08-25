"use client";

import { useEffect, useState } from "react";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme");
    const theme = savedTheme || "dark";

    document.documentElement.classList.toggle("dark", theme === "dark");
    setReady(true);
  }, []);

  return <>{ready ? children : null}</>;
}
