
import React from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Zap,
  TrendingDown,
  ShieldCheck,
} from "lucide-react";

const Landingpage = () => {
  return (
    <div className="min-h-screen bg-[#05070D] text-white overflow-hidden">

      {/* Hero Section */}
      <main className="relative max-w-7xl mx-auto px-6 pt-24 pb-28">

        {/* Background Glow */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-blue-600/20 blur-[150px] rounded-full pointer-events-none" />

        <div className="relative grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-500/10 rounded-full px-4 py-2 text-blue-400 text-sm mb-8">
              <Zap size={15} />
              Smarter AI spending starts here
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">
              Stop Overpaying
              <br />
              for <span className="text-blue-500">AI APIs.</span>
            </h1>

            <p className="text-gray-400 text-lg leading-8 mt-7 max-w-xl">
              Analyse your LLM usage, discover cheaper models and reduce
              your monthly AI expenses. Make smarter decisions with every
              API call.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-9">
              <a
                href="/calculator"
                className="inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 px-7 py-4 rounded-xl font-semibold transition shadow-lg shadow-blue-600/20"
              >
                Calculate My AI Savings
                <ArrowRight size={19} />
              </a>

              <a
                href="#features"
                className="inline-flex items-center justify-center border border-gray-700 hover:border-blue-500 px-7 py-4 rounded-xl font-semibold text-gray-300 transition"
              >
                Explore Platform
              </a>
            </div>

            <div className="flex flex-wrap gap-6 mt-10 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-blue-500" />
                Easy to use
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-blue-500" />
                Cost optimization
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-blue-500" />
                Model comparison
              </span>
            </div>
          </div>

          {/* Right Analytics Preview */}
          <div className="relative">
            <div className="absolute inset-0 bg-blue-600/10 blur-3xl rounded-full" />

            <div className="relative bg-[#0C111D] border border-gray-800 rounded-2xl p-6 shadow-2xl">

              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-gray-400 text-sm">AI Spending Overview</p>
                  <h2 className="text-3xl font-bold mt-2">$1,240.80</h2>
                  <p className="text-gray-500 text-xs mt-1">
                    Monthly API expenses
                  </p>
                </div>
                <div className="bg-blue-500/10 p-3 rounded-xl">
                  <BarChart3 className="text-blue-400" size={25} />
                </div>
              </div>

              {/* Savings Card */}
              <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl p-5 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300 text-sm">
                    Potential Monthly Savings
                  </span>
                  <TrendingDown className="text-blue-400" size={20} />
                </div>
                <h3 className="text-4xl font-bold text-blue-400 mt-3">
                  $420.50
                </h3>
                <p className="text-gray-500 text-xs mt-2">
                  Illustrative savings estimate
                </p>
              </div>

              {/* Model Comparison */}
              <div>
                <h3 className="font-semibold mb-5">
                  Model Cost Comparison
                </h3>

                {[
                  { name: "GPT-4o", cost: "$580", width: "85%" },
                  { name: "Claude Sonnet", cost: "$420", width: "65%" },
                  { name: "Gemini Flash", cost: "$160", width: "28%" },
                ].map((model) => (
                  <div key={model.name} className="mb-5">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-300">{model.name}</span>
                      <span className="text-gray-400">{model.cost}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: model.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-800 pt-5 mt-6 flex items-center gap-3">
                <ShieldCheck className="text-blue-400" size={22} />
                <p className="text-xs text-gray-400">
                  Track usage. Compare models. Optimize costs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section
        id="features"
        className="border-t border-gray-800 bg-[#080B13] py-12 px-6"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-blue-400 text-xl font-bold">Analyze</h3>
            <p className="text-gray-500 text-sm mt-2">
              Understand your AI API spending.
            </p>
          </div>

          <div>
            <h3 className="text-blue-400 text-xl font-bold">Compare</h3>
            <p className="text-gray-500 text-sm mt-2">
              Find cost-effective AI models.
            </p>
          </div>

          <div>
            <h3 className="text-blue-400 text-xl font-bold">Optimize</h3>
            <p className="text-gray-500 text-sm mt-2">
              Reduce unnecessary API expenses.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Landingpage;
