"use client";

import { Suspense } from "react";
import Dashboard from "../components/pages/dashboard/dashboard";

export default function IndexPage() {
  return (
    <Suspense>
      <Dashboard />
    </Suspense>
  );
}
