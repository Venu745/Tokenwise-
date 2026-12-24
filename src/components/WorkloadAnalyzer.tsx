"use client";

import { useState } from "react";
import {
  Sparkles,
  BrainCircuit,
  ArrowRight,
  Loader2,
  CheckCircle2,
  RotateCcw,
  Cpu,
  Activity,
  Zap,
  ShieldCheck,
} from "lucide-react";
import type { Workload } from "@/lib/workload";
import { emptyWorkload } from "@/lib/workload";

export default function WorkloadAnalyzer() {
  const [description, setDescription] = useState(
    "I run a customer support chatbot with 40,000 requests per month. I use GPT-4-class models and have a long system prompt."
  );

  const [workload, setWorkload] =
    useState<Workload>(emptyWorkload);

  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [error, setError] = useState("");

  const updateField = (
    field: keyof Workload,
    value: string | number | null
  ) => {
    setWorkload((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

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
        throw new Error(result.error || "Analysis failed");
      }

      setWorkload(result.data);
      setAnalyzed(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setWorkload(emptyWorkload);
    setAnalyzed(false);
    setError("");
  };

  const fields: {
    label: string;
    key: keyof Workload;
    placeholder: string;
    type?: string;
  }[] = [
    {
      label: "AI Provider",
      key: "provider",
      placeholder: "e.g. OpenAI",
    },
    {
      label: "AI Model",
      key: "model",
      placeholder: "e.g. GPT-4o",
    },
    {
      label: "Monthly Requests",
      key: "monthlyRequests",
      placeholder: "e.g. 40000",
      type: "number",
    },
    {
      label: "Input Tokens / Request",
      key: "inputTokensPerRequest",
      placeholder: "Not provided",
      type: "number",
    },
    {
      label: "Output Tokens / Request",
      key: "outputTokensPerRequest",
      placeholder: "Not provided",
      type: "number",
    },
  ];

  return (
    <main className="min-h-screen bg-[#070B14] px-4 py-12 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            <Sparkles size={15} />
            AI POWERED ANALYSIS
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            AI Workload
            <span className="text-blue-500"> Analyzer.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Describe how you use AI in normal English.
            Our AI extracts your workload information
            and converts it into an editable configuration.
          </p>
        </div>

        {/* Description card */}
        <section className="rounded-2xl border border-white/10 bg-[#0D1422] p-5 shadow-2xl shadow-blue-950/10 sm:p-7">

          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
              <BrainCircuit size={23} />
            </div>

            <div>
              <h2 className="font-semibold">
                Describe your workload
              </h2>
              <p className="text-xs text-slate-500">
                No technical forms required
              </p>
            </div>
          </div>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={5000}
            placeholder="Describe your AI application, monthly usage, model and requirements..."
            className="min-h-40 w-full resize-y rounded-xl border border-white/10 bg-[#080E19] p-5 text-sm leading-7 text-slate-200 outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              {description.length}/5000 characters
            </span>

            <button
              onClick={analyzeWorkload}
              disabled={loading || description.trim().length < 10}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  Analyze workload
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>

          {error && (
            <p className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}
        </section>

        {/* Extracted results */}
        {analyzed && (
          <section className="mt-8 animate-in fade-in slide-in-from-bottom-3 duration-500">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={19}
                    className="text-emerald-400"
                  />
                  <h2 className="text-xl font-bold">
                    Extracted Information
                  </h2>
                </div>
                <p className="mt-1 text-sm text-slate-500">
                  Review and edit the information below.
                </p>
              </div>

              <button
                onClick={reset}
                className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 transition hover:border-blue-500 hover:text-white"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            </div>

            <div className="rounded-2xl border border-blue-500/20 bg-[#0D1422] p-5 sm:p-7">

              <div className="mb-7 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    icon: Cpu,
                    title: "Model detected",
                    value: workload.model || "Not specified",
                  },
                  {
                    icon: Activity,
                    title: "Monthly requests",
                    value:
                      workload.monthlyRequests?.toLocaleString() ??
                      "Not specified",
                  },
                  {
                    icon: Zap,
                    title: "Task type",
                    value: workload.taskType || "Not specified",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/5 bg-[#080E19] p-4"
                  >
                    <item.icon
                      size={19}
                      className="mb-3 text-blue-400"
                    />
                    <p className="text-xs text-slate-500">
                      {item.title}
                    </p>
                    <p className="mt-1 break-words text-sm font-semibold text-slate-200">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mb-6 flex items-center gap-2">
                <div className="h-5 w-1 rounded-full bg-blue-500" />
                <h3 className="font-semibold">
                  Workload configuration
                </h3>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {fields.map((field) => (
                  <div key={field.key}>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      {field.label}
                    </label>

                    <input
                      type={field.type || "text"}
                      min={field.type === "number" ? 0 : undefined}
                      value={
                        workload[field.key] === null
                          ? ""
                          : String(workload[field.key])
                      }
                      onChange={(e) =>
                        updateField(
                          field.key,
                          field.type === "number"
                            ? e.target.value === ""
                              ? null
                              : Math.max(0, Number(e.target.value))
                            : e.target.value
                        )
                      }
                      placeholder={field.placeholder}
                      className="w-full rounded-xl border border-white/10 bg-[#080E19] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500"
                    />
                  </div>
                ))}

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Quality Requirements
                  </label>
                  <textarea
                    value={workload.qualityRequirements}
                    onChange={(e) =>
                      updateField("qualityRequirements", e.target.value)
                    }
                    placeholder="Quality requirements..."
                    className="min-h-24 w-full rounded-xl border border-white/10 bg-[#080E19] p-4 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Task Type
                </label>
                <input
                  value={workload.taskType}
                  onChange={(e) =>
                    updateField("taskType", e.target.value)
                  }
                  placeholder="e.g. Customer support chatbot"
                  className="w-full rounded-xl border border-white/10 bg-[#080E19] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                />
              </div>

              <div className="mt-7 flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <ShieldCheck
                  size={20}
                  className="shrink-0 text-emerald-400"
                />
                <div>
                  <p className="text-sm font-medium text-emerald-400">
                    AI extraction completed
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Only workload information was extracted.
                    No costs or pricing were calculated by AI.
                    You can edit all fields before continuing.
                  </p>
                </div>
              </div>

              <button
                onClick={() =>
                  console.log("Final editable workload:", workload)
                }
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 text-sm font-semibold transition hover:bg-blue-500"
              >
                Confirm workload
                <ArrowRight size={17} />
              </button>
            </div>
          </section>
        )}

        <p className="mt-8 text-center text-xs text-slate-600">
          AI extracts information. Your application handles calculations.
        </p>
      </div>
    </main>
  );
}