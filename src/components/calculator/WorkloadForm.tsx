"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  BrainCircuit,
  Loader2,
  ArrowRight,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import { calculateCost } from "@/lib/calculateCost";

type Workload = Parameters<typeof calculateCost>[0];
type WorkloadFormData = Workload & {
  provider: string | null;
  monthlyRequests: number | null;
  inputTokensPerRequest: number | null;
  outputTokensPerRequest: number | null;
  taskType: string;
  qualityRequirements: string;
};

const initialWorkload: WorkloadFormData = {
  provider: null,
  model: "",
  requestsPerMonth: 0,
  inputTokens: 0,
  outputTokens: 0,
  repeatedPrompt: 0,
  batchRequests: 0,
  monthlyRequests: null,
  inputTokensPerRequest: null,
  outputTokensPerRequest: null,
  taskType: "",
  qualityRequirements: "",
};

export default function WorkloadForm() {
  const router = useRouter();

  const [description, setDescription] = useState(
    "I run a customer support chatbot with 40,000 requests per month. I use GPT-4o-mini and have a long system prompt.",
  );

  const [workload, setWorkload] = useState<WorkloadFormData>(initialWorkload);

  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [error, setError] = useState("");

  const updateField = (
    field: keyof WorkloadFormData,
    value: string | number | null,
  ) => {
    setWorkload((previous: WorkloadFormData) => ({
      ...previous,
      [field]: value,
    }));
  };

  // AI workload extraction
  const analyzeWorkload = async () => {
    setLoading(true);
    setError("");
    setAnalyzed(false);

    try {
      const response = await fetch("/api/analyze-workload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Analysis failed.");
      }

      setWorkload(result.data);
      setAnalyzed(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to analyze workload.",
      );
    } finally {
      setLoading(false);
    }
  };

  // TypeScript cost calculation and redirect
  const handleCalculate = () => {
    setError("");

    try {
      const costs = calculateCost(workload);

      const finalResult = {
        workload,
        ...costs,
      };

      sessionStorage.setItem("tokenwise-result", JSON.stringify(finalResult));

      router.push("/results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Calculation failed.");
    }
  };

  const handleReset = () => {
    setWorkload(initialWorkload);
    setAnalyzed(false);
    setError("");
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#080E19] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10";

  const fields: {
    label: string;
    key: keyof WorkloadFormData;
    placeholder: string;
    numeric?: boolean;
  }[] = [
    {
      label: "AI Provider",
      key: "provider",
      placeholder: "e.g. OpenAI",
    },
    {
      label: "AI Model",
      key: "model",
      placeholder: "e.g. gpt-4o-mini",
    },
    {
      label: "Monthly Requests",
      key: "monthlyRequests",
      placeholder: "e.g. 40000",
      numeric: true,
    },
    {
      label: "Input Tokens Per Request",
      key: "inputTokensPerRequest",
      placeholder: "e.g. 2000",
      numeric: true,
    },
    {
      label: "Output Tokens Per Request",
      key: "outputTokensPerRequest",
      placeholder: "e.g. 500",
      numeric: true,
    },
  ];

  return (
    <main className="min-h-screen bg-[#070B14] px-4 py-14 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-400">
            <Sparkles size={15} />
            AI POWERED WORKLOAD ANALYZER
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Describe your workload.
            <span className="block text-blue-500">
              Let AI do the extraction.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
            Describe your AI application in normal English. TokenWise will
            extract your workload information and prepare it for cost
            calculation.
          </p>
        </div>

        {/* AI Description */}
        <section className="rounded-2xl border border-white/10 bg-[#0D1422] p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
              <BrainCircuit size={24} />
            </div>

            <div>
              <h2 className="font-semibold">Describe your AI workload</h2>
              <p className="mt-1 text-xs text-slate-500">
                Explain how your application uses AI.
              </p>
            </div>
          </div>

          <textarea
            value={description}
            maxLength={5000}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Example: I run a customer support chatbot..."
            className="min-h-40 w-full resize-y rounded-xl border border-white/10 bg-[#080E19] p-5 text-sm leading-7 text-slate-200 outline-none transition placeholder:text-slate-600 focus:border-blue-500"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              {description.length}/5000 characters
            </span>

            <button
              onClick={analyzeWorkload}
              disabled={loading || description.trim().length < 10}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold transition hover:bg-blue-500 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  Analyze with AI
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        </section>

        {/* Extracted information */}
        {analyzed && (
          <section className="mt-8 rounded-2xl border border-blue-500/20 bg-[#0D1422] p-5 sm:p-7">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="text-emerald-400" size={20} />
                  <h2 className="text-xl font-bold">Workload extracted</h2>
                </div>

                <p className="mt-2 text-sm text-slate-400">
                  Review and edit your information.
                </p>
              </div>

              <button
                onClick={handleReset}
                className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 hover:text-white"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.key}>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    {field.label}
                  </label>

                  <input
                    type={field.numeric ? "number" : "text"}
                    min={field.numeric ? 0 : undefined}
                    step={field.numeric ? 1 : undefined}
                    value={
                      workload[field.key] === null
                        ? ""
                        : String(workload[field.key])
                    }
                    placeholder={field.placeholder}
                    onChange={(e) =>
                      updateField(
                        field.key,
                        field.numeric
                          ? e.target.value === ""
                            ? null
                            : Number(e.target.value)
                          : e.target.value,
                      )
                    }
                    className={inputClass}
                  />
                </div>
              ))}

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Task Type
                </label>

                <input
                  value={workload.taskType}
                  onChange={(e) => updateField("taskType", e.target.value)}
                  placeholder="e.g. Customer support chatbot"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Quality Requirements
                </label>

                <textarea
                  value={workload.qualityRequirements}
                  onChange={(e) =>
                    updateField("qualityRequirements", e.target.value)
                  }
                  placeholder="Describe your quality requirements..."
                  className={`${inputClass} min-h-24`}
                />
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
              <p className="text-sm font-semibold text-emerald-400">
                AI extraction successful
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                AI only extracted the workload details. Cost calculation will be
                performed separately using TypeScript.
              </p>
            </div>

            <button
              onClick={handleCalculate}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 text-sm font-bold transition hover:bg-blue-500"
            >
              Calculate Cost
              <ArrowRight size={18} />
            </button>
          </section>
        )}

        {error && (
          <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        <p className="mt-8 text-center text-xs text-slate-600">
          Powered by AI extraction. Calculated with TokenWise.
        </p>
      </div>
    </main>
  );
}
