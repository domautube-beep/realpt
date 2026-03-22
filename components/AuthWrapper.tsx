"use client";

import PasswordGate from "./PasswordGate";

export default function AuthWrapper({ children }: { children: React.ReactNode }) {
  return <PasswordGate>{children}</PasswordGate>;
}
