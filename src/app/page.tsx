"use client";

import { useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import LandingPage from "@/components/landing/LandingPage";

import Workload from "./workload/WorkLoad";
import ResultsDashboard from "./workload/ResultsDashboard";

import type { WorkloadResults } from "./workload/types";

export default function Home() {
  const [results, setResults] = useState<WorkloadResults | null>(null);

  return (
    <main className="min-h-screen bg-[#080B14] text-white">
      <Navbar />

      <LandingPage />

      <Features />

      <HowItWorks />

      <Workload
        onResultsCalculated={(result) =>
          setResults(result as unknown as WorkloadResults)
        }
      />

      {results && <ResultsDashboard results={results} />}

      <Footer />
    </main>
  );
}
