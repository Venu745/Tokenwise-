import Link from "next/link";
import { ArrowRight, Sparkles, TrendingDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="px-6 md:px-16 py-24 md:py-32 text-center">
      <div className="inline-flex items-center gap-2 border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 px-4 py-2 rounded-full text-sm mb-8">
        <Sparkles size={16} />
        Smart AI Cost Optimization
      </div>

      <h1 className="text-4xl md:text-7xl font-bold tracking-tight max-w-5xl mx-auto leading-tight">
        Stop Overpaying for{" "}
        <span className="text-indigo-400">AI APIs.</span>
      </h1>

      <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-7 leading-relaxed">
        Discover cheaper AI models, optimize your LLM workloads, and reduce
        your monthly API expenses with intelligent cost analysis.
      </p>

      <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
        <Link
  href="/calculator"
  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white hover:bg-blue-500"
>
  Calculate Your AI Cost
  <ArrowRight size={18} />
</Link>

        <a
          href="#how-it-works"
          className="border border-white/15 hover:bg-white/5 px-7 py-4 rounded-xl font-semibold transition"
        >
          See How It Works
        </a>
      </div>

      <div className="mt-20 max-w-4xl mx-auto border border-white/10 bg-white/[0.03] rounded-2xl p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="text-left">
            <p className="text-gray-400 text-sm">AI Cost Overview</p>
            <h3 className="text-2xl font-bold mt-1">Optimize your spending</h3>
          </div>
          <TrendingDown className="text-green-400" size={32} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-left">
          <div className="bg-white/5 p-5 rounded-xl">
            <p className="text-gray-400 text-sm">AI Providers</p>
            <h3 className="text-3xl font-bold mt-2">6+</h3>
          </div>

          <div className="bg-white/5 p-5 rounded-xl">
            <p className="text-gray-400 text-sm">Optimization Levers</p>
            <h3 className="text-3xl font-bold mt-2">4+</h3>
          </div>

          <div className="bg-white/5 p-5 rounded-xl">
            <p className="text-gray-400 text-sm">Cost Analysis</p>
            <h3 className="text-3xl font-bold mt-2">Instant</h3>
          </div>
        </div>
      </div>
    </section>
  );
}