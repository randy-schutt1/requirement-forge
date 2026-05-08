"use client";

import { RequirementProvider } from "@/features/requirements/store";

export function Providers({ children }: { children: React.ReactNode }) {
  return <RequirementProvider>{children}</RequirementProvider>;
}
