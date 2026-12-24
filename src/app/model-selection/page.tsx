
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  BrainCircuit,
  Check,
  Search,
  ArrowRight,
  Zap,
} from "lucide-react";

const models = [
  {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    inputPrice: 2.5,
    outputPrice: 10,
    description: "Powerful model for complex tasks and reasoning.",
    category: "Premium",
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o Mini",
    provider: "OpenAI",
    inputPrice: 0.15,
    outputPrice: 0.6,
    description: "Affordable model for everyday AI workloads.",
    category: "Budget",
  },
  {
    id: "claude-3-5-sonnet",
    name: "Claude 3.5 Sonnet",
    provider: "Anthropic",
    inputPrice: 3,
    outputPrice: 15,
    description: "Strong performance for coding and analysis.",
    category: "Premium",
  },
  {
    id: "claude-3-haiku",
    name: "Claude 3 Haiku",
    provider: "Anthropic",
    inputPrice: 0.25,
    outputPrice: 1.25,
    description: "Fast and cost-effective for simple tasks.",
    category: "Budget",
  },
  {
    id: "gemini-2-flash",
    name: "Gemini 2.0 Flash",
    provider: "Google",
    inputPrice: 0.1,
    outputPrice: 0.4,
    description: "Fast model designed for high-volume workloads.",
    category: "Budget",
  },
];

export default function ModelSelectionPage() {
  const router = useRouter();

  const [selectedModel, setSelectedModel] = useState("gpt-4o-mini");
  const [search, setSearch] = useState("");
  const [provider, setProvider] = useState("All");

  const filteredModels = models.filter((model) => {
    const matchesSearch = model.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesProvider =
      provider === "All" || model.provider === provider;

    return matchesSearch && matchesProvider;
  });

  const selected = models.find(
    (model) => model.id === selectedModel
  );

  const monthlyRequests = 10000;
  const inputTokensPerRequest = 1000;
  const outputTokensPerRequest = 500;

  const estimatedCost = selected
    ? (monthlyRequests *
        inputTokensPerRequest *
        selected.inputPrice) /
        1_000_000 +
      (monthlyRequests *
        outputTokensPerRequest *
        selected.outputPrice) /
        1_000_000
    : 0;

  function handleContinue() {
    if (!selected) return;

    localStorage.setItem(
      "selectedAIModel",
      JSON.stringify(selected)
    );

    router.push("/calculator");
  }

  return (
    <main className="min-h-screen bg-[#080D18] px-5 py-12 text-white md:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-2 text-sm text-blue-400">
            <BrainCircuit size={18} />
            AI COST OPTIMIZER
          </div>

          <h1 className="text-3xl font-bold md:text-4xl">
            Choose Your AI Model
          </h1>

          <p className="mt-3 max-w-2xl text-gray-400">
            Select an AI model to compare pricing and estimate
            your monthly API expenses.
          </p>
        </div>

        {/* Search and filters */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row">
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#111827] px-4">
            <Search size={19} className="text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search AI models..."
              className="w-full bg-transparent py-4 text-white outline-none placeholder:text-gray-500"
            />
          </div>

          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#111827] px-5 py-4 text-white outline-none"
          >
            <option value="All">All Providers</option>
            <option value="OpenAI">OpenAI</option>
            <option value="Anthropic">Anthropic</option>
            <option value="Google">Google</option>
          </select>
        </div>

        {/* Model cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredModels.map((model) => {
            const isSelected = selectedModel === model.id;

            return (
              <button
                key={model.id}
                type="button"
                onClick={() => setSelectedModel(model.id)}
                className={`relative rounded-2xl border p-6 text-left transition duration-200 hover:-translate-y-1 ${
                  isSelected
                    ? "border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/10"
                    : "border-white/10 bg-[#111827] hover:border-blue-500/50"
                }`}
              >
                {isSelected && (
                  <span className="absolute right-5 top-5 flex h-7 w-7 items-center justify-center rounded-full bg-blue-500">
                    <Check size={16} />
                  </span>
                )}

                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                    <BrainCircuit size={24} />
                  </div>

                  <div>
                    <h2 className="font-semibold">{model.name}</h2>
                    <p className="text-sm text-gray-400">
                      {model.provider}
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-blue-300">
                  {model.category}
                </span>

                <p className="my-5 min-h-12 text-sm leading-6 text-gray-400">
                  {model.description}
                </p>

                <div className="border-t border-white/10 pt-4">
                  <p className="text-xs text-gray-500">
                    PRICE PER 1 MILLION TOKENS
                  </p>

                  <div className="mt-3 flex justify-between text-sm">
                    <span className="text-gray-400">Input</span>
                    <span>${model.inputPrice}</span>
                  </div>

                  <div className="mt-2 flex justify-between text-sm">
                    <span className="text-gray-400">Output</span>
                    <span>${model.outputPrice}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {filteredModels.length === 0 && (
          <div className="rounded-xl border border-white/10 bg-[#111827] p-10 text-center text-gray-400">
            No models found. Try another search.
          </div>
        )}

        {/* Cost estimate */}
        <div className="mt-10 flex flex-col justify-between gap-6 rounded-2xl border border-blue-500/30 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 p-6 md:flex-row md:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-blue-400">
              <Zap size={18} />
              Estimated Monthly Cost
            </div>

            <p className="text-3xl font-bold">
              ${estimatedCost.toFixed(2)}
              <span className="ml-2 text-sm font-normal text-gray-400">
                / month
              </span>
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Based on 10,000 requests, 1,000 input tokens and
              500 output tokens per request.
            </p>
          </div>

          <button
            type="button"
            onClick={handleContinue}
            disabled={!selected}
            className="flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Continue
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </main>
  );
}
