
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CalculatorPage() {
  const router = useRouter();

  const [provider, setProvider] = useState("OpenAI");
  const [model, setModel] = useState("GPT-4.1");
  const [requests, setRequests] = useState("100000");
  const [inputTokens, setInputTokens] = useState("2000");
  const [outputTokens, setOutputTokens] = useState("500");

  const [loading, setLoading] = useState(false);

 
const handleCalculate = () => {
  if (
    !requests ||
    !inputTokens ||
    !outputTokens ||
    !model.trim()
  ) {
    alert("Please fill in all fields.");
    return;
  }

  const calculatorData = {
    provider,
    model,
    requests: Number(requests),
    inputTokens: Number(inputTokens),
    outputTokens: Number(outputTokens),
  };

  localStorage.setItem(
    "aiWorkload",
    JSON.stringify(calculatorData)
  );

  router.push("/connect");
};


  const inputClass =
    "w-full rounded-xl border border-gray-700 bg-[#111827] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500";

  return (
    <main className="min-h-screen bg-[#080B14] px-4 py-12 text-white sm:px-8">

      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-10 text-center">

          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-400">
            AI COST OPTIMIZER
          </span>

          <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-5xl">
            AI Cost <span className="text-blue-500">Calculator</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Understand your AI usage and estimate your monthly
            expenses. Discover opportunities to optimize your
            AI infrastructure and reduce costs.
          </p>

        </div>

        {/* Main Card */}
        <div className="rounded-3xl border border-gray-800 bg-[#0D1422] p-5 shadow-2xl shadow-black/30 sm:p-9">

          <div className="mb-8 flex items-center justify-between">

            <div>
              <h2 className="text-xl font-semibold">
                Usage Configuration
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Enter your current AI usage details.
              </p>
            </div>

            <div className="hidden h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 sm:flex">
              <span className="text-2xl">⌘</span>
            </div>

          </div>

          <div className="grid gap-6 sm:grid-cols-2">

            {/* Provider */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                AI Provider
              </label>

              <select
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className={inputClass}
              >
                <option>OpenAI</option>
                <option>Anthropic</option>
                <option>Google Gemini</option>
                <option>Mistral</option>
                <option>DeepSeek</option>
                <option>Groq</option>
                <option>Together AI</option>
              </select>
            </div>

            {/* Model */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Model Name
              </label>

              <input
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. GPT-4.1"
                className={inputClass}
              />
            </div>

            {/* Requests */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Monthly Requests
              </label>

              <input
                type="number"
                min="1"
                value={requests}
                onChange={(e) => setRequests(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Input Tokens */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Average Input Tokens
              </label>

              <input
                type="number"
                min="0"
                value={inputTokens}
                onChange={(e) => setInputTokens(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Output Tokens */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Average Output Tokens
              </label>

              <input
                type="number"
                min="0"
                value={outputTokens}
                onChange={(e) => setOutputTokens(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Monthly usage info */}
            <div className="flex items-center rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">

              <div>
                <p className="text-sm font-semibold text-blue-400">
                  Usage Estimation
                </p>

                <p className="mt-1 text-xs leading-5 text-gray-400">
                  Your actual costs will depend on the selected
                  model's pricing and token usage.
                </p>
              </div>

            </div>

          </div>

          {/* Button */}
          <button
            onClick={handleCalculate}
            disabled={loading}
            className="mt-9 w-full rounded-xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Opening..." : "Continue to Workload Configuration →"}
          </button>

          <p className="mt-4 text-center text-xs text-gray-500">
            Configure optimization opportunities in the next step.
          </p>

        </div>

        {/* Bottom Features */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">

          {[
            {
              icon: "📊",
              title: "Usage Analysis",
              description: "Understand your AI consumption."
            },
            {
              icon: "⚡",
              title: "Cost Optimization",
              description: "Identify potential savings."
            },
            {
              icon: "🔒",
              title: "Simple Configuration",
              description: "Configure your workload easily."
            }
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-800 bg-[#0D1422] p-5"
            >
              <span className="text-2xl">{item.icon}</span>

              <h3 className="mt-3 text-sm font-semibold text-gray-200">
                {item.title}
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>

    </main>
  );
}
