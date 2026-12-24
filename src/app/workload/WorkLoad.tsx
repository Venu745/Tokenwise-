
"use client";

import { useEffect, useState } from "react";
import { calculateCost } from "@/lib/calculateCost";
import type { PublicReport } from "@/types/report";


interface WorkloadPageProps {
  onResultsCalculated: (
    result: ReturnType<typeof calculateCost>
  ) => void;
}

export default function WorkloadPage({
  onResultsCalculated,
}: WorkloadPageProps) {



  const [provider, setProvider] = useState("OpenAI");
  const [model, setModel] = useState("");
  const [requests, setRequests] = useState("100000");
  const [inputTokens, setInputTokens] = useState("2000");
  const [outputTokens, setOutputTokens] = useState("500");
  const [task, setTask] = useState("Customer Support");
  const [quality, setQuality] = useState("Good enough is fine");
  const [repeatedPrompt, setRepeatedPrompt] = useState(40);
  const [batchRequests, setBatchRequests] = useState(20);
  const [submitted, setSubmitted] = useState(false);
  


  const providers = [
    "OpenAI",
    "Anthropic",
    "Google Gemini",
    "Mistral",
    "DeepSeek",
    "Groq",
    "Together AI",
  ];

  useEffect(() => {
  const savedModel = localStorage.getItem("selectedAIModel");
  const savedWorkload = localStorage.getItem("aiWorkload");

  if (savedModel) {
    const selected = JSON.parse(savedModel);

    setModel(selected.id);

    if (selected.provider) {
      setProvider(selected.provider);
    }
  }

  if (savedWorkload) {
    const workload = JSON.parse(savedWorkload);

    setProvider(workload.provider || "OpenAI");
    setModel(workload.model || "");
    setRequests(String(workload.requests ?? 100000));
    setInputTokens(String(workload.inputTokens ?? 2000));
    setOutputTokens(String(workload.outputTokens ?? 500));
  }
}, []);
  

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  try {
    const workload = {
      model,
      requestsPerMonth: Number(requests),
      inputTokens: Number(inputTokens),
      outputTokens: Number(outputTokens),
      repeatedPrompt,
      batchRequests,
    };

    const result = calculateCost(workload);
       
    const report: PublicReport = {

  currentMonthlySpend: result.currentMonthlyCost,
  optimizedMonthlySpend: result.finalMonthlyCost,

  recommendedModels: [],

  techniqueSavings: [
    {
      technique: "Model downgrade",
      savings: result.modelDowngradeSavings,
    },
    {
      technique: "Prompt caching",
      savings: result.cachingSavings,
    },
    {
      technique: "Batch processing",
      savings: result.batchSavings,
    },
    {
      technique: "Intelligent model routing",
      savings: result.routingSavings,
    },
    {
      technique: "Meterline",
      savings: result.meterlineSavings,
    },
  ],
};
console.log("Workload Details:", workload);
console.log("Cost Analysis:", result);

// Send result to parent component
onResultsCalculated(result);

localStorage.setItem(
  "savedWorkload",
  JSON.stringify({
    provider,
    model,
    requests: Number(requests),
    inputTokens: Number(inputTokens),
    outputTokens: Number(outputTokens),
    task,
    quality,
    repeatedPrompt,
    batchRequests,
    report,
  })
);

setSubmitted(true);

window.location.href = "/connect";

setSubmitted(true);

  } catch (error) {
    console.error(error);
    alert(
      error instanceof Error
        ? error.message
        : "Unable to calculate costs."
    );
  }
}






 

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-gray-700";

  return (
    <main className="min-h-screen bg-[#080B14] px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-blue-600">
             WORKLOAD CONFIGURATION
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-gray-200 sm:text-4xl">
            Tell us about your AI workload
          </h1>

          <p className="mt-3 max-w-2xl text-gray-500">
            Enter your current AI usage details. We'll use this
            information to understand your workload and compare
            potential AI costs.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-2xl border border-gray-800 bg-[#0D1422] p-5 shadow-xl shadow-black/20 sm:p-8"
        >

          {/* Provider Information */}
          <section>
            <h2 className="mb-5 text-lg font-bold text-gray-200">
              1. AI Provider & Model
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  AI Provider
                </label>

                <select
                  value={provider}
                  onChange={(e) => {
                    setProvider(e.target.value);
                    setSubmitted(false);
                  }}
                  className={inputClass}
                >
                  {providers.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Model Name
                </label>

                <input
                  type="text"
                  required
                  value={model}
                  onChange={(e) => {
                    setModel(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="e.g. GPT-4.1"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          <div className="border-t border-gray-100" />

          {/* Usage Information */}
          <section>
            <h2 className="mb-5 text-lg font-bold text-gray-200">
              2. Monthly Usage
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Requests per month
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={requests}
                  onChange={(e) => setRequests(e.target.value)}
                  className={inputClass}
                  placeholder="100000"
                />
              </div>

              <div>
                <label className={labelClass}>
                  Average input tokens / request
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={inputTokens}
                  onChange={(e) => setInputTokens(e.target.value)}
                  className={inputClass}
                  placeholder="2000"
                />
              </div>

              <div>
                <label className={labelClass}>
                  Average output tokens / request
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={outputTokens}
                  onChange={(e) => setOutputTokens(e.target.value)}
                  className={inputClass}
                  placeholder="500"
                />
              </div>

              <div>
                <label className={labelClass}>
                  Primary AI Task
                </label>
                <select
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  className={inputClass}
                >
                  <option>Customer Support</option>
                  <option>Content Generation</option>
                  <option>Code Generation</option>
                  <option>Data Analysis</option>
                  <option>Chatbot</option>
                  <option>Document Processing</option>
                  <option>Research & Summarization</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </section>

          <div className="border-t border-gray-100" />

          {/* Quality */}
          <section>
            <h2 className="mb-5 text-lg font-bold text-gray-200">
              3. Quality Requirements
            </h2>

            <label className={labelClass}>
              How important is AI response quality?
            </label>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                "Good enough is fine",
                "Balanced quality",
                "Highest quality",
              ].map((item) => (
                <label
                  key={item}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border p-4 text-sm transition ${
                    quality === item
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="quality"
                    value={item}
                    checked={quality === item}
                    onChange={() => setQuality(item)}
                    className="accent-blue-600"
                  />
                  {item}
                </label>
              ))}
            </div>
          </section>

          <div className="border-t border-gray-100" />

          {/* Optimization */}
          <section>
            <h2 className="mb-2 text-lg font-bold text-gray-900">
              4. Optimization Opportunities
            </h2>

            <p className="mb-6 text-sm text-gray-400">
              Tell us how much of your workload could potentially
              benefit from optimization.
            </p>

            <div className="mb-7">
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-300">
                  Repeated prompts
                </label>
                <span className="font-bold text-blue-600">
                  {repeatedPrompt}%
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={repeatedPrompt}
                onChange={(e) =>
                  setRepeatedPrompt(Number(e.target.value))
                }
                className="w-full accent-blue-600"
              />

              <p className="mt-2 text-xs text-gray-500">
                Percentage of requests that reuse similar prompts
                or context.
              </p>
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-300">
                  Batch requests
                </label>
                <span className="font-bold text-blue-600">
                  {batchRequests}%
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={batchRequests}
                onChange={(e) =>
                  setBatchRequests(Number(e.target.value))
                }
                className="w-full accent-blue-600"
              />

              <p className="mt-2 text-xs text-gray-500">
                Percentage of requests that can be processed in
                batches instead of individually.
              </p>
            </div>
          </section>

          {/* Submit */}
          <div className="border-t border-gray-100 pt-6">
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.99]"
            >
              Save Workload & Continue →
            </button>

            {submitted && (
              <p className="mt-4 rounded-lg bg-green-50 p-3 text-center text-sm font-medium text-green-700">
                Workload details captured successfully!
                Check the browser console for the submitted data.
              </p>
            )}
          </div>

        </form>

        <p className="mt-5 text-center text-xs text-gray-400">
          Your workload information will be used for AI cost analysis.
        </p>

      </div>
    </main>
  );
}
