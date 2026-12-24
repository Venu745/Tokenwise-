
import {
  Zap,
  Database,
  Clock,
  DollarSign,
  ArrowRight,
  CheckCircle2,
  Layers,
  Brain,
} from "lucide-react";

const benefits = [
  {
    icon: DollarSign,
    title: "Lower API Costs",
    desc: "Reuse previously processed prompt content and reduce repeated token expenses.",
  },
  {
    icon: Clock,
    title: "Faster Responses",
    desc: "Reduce processing time by retrieving cached prompt information.",
  },
  {
    icon: Database,
    title: "Smart Storage",
    desc: "Keep frequently used context ready for future AI requests.",
  },
];

export default function PromptCaching() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <section className="relative overflow-hidden px-6 py-28 text-center">
        <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl">
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            AI PERFORMANCE OPTIMIZATION
          </span>

          <h1 className="mt-8 text-5xl font-bold tracking-tight md:text-7xl">
            Smarter AI with{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Prompt Caching
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            Reduce repeated processing, lower AI API costs, and deliver
            faster responses with intelligent prompt caching.
          </p>

          <button className="mt-9 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500">
            Explore Features <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3">
        {benefits.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 bg-[#0B1220] p-8 transition hover:-translate-y-2 hover:border-blue-500/50"
          >
            <item.icon className="mb-6 text-blue-400" size={35} />
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="mt-3 leading-7 text-gray-400">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-center text-3xl font-bold">
          How Prompt Caching Works
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            ["01", "Receive Prompt", "AI receives your incoming request."],
            ["02", "Check Cache", "System checks for reusable cached content."],
            ["03", "Return Result", "Reuse eligible cached context or process new content."],
          ].map(([number, title, desc]) => (
            <div key={number} className="rounded-2xl border border-blue-500/20 bg-[#0A1020] p-7">
              <span className="text-4xl font-bold text-blue-500">{number}</span>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-950/60 to-[#080B12] p-10 md:p-14">
          <div className="flex items-center gap-3">
            <Brain className="text-cyan-400" size={32} />
            <h2 className="text-2xl font-bold">Why It Matters</h2>
          </div>
          <p className="mt-5 max-w-3xl leading-8 text-gray-400">
            Applications that repeatedly send large system instructions,
            documents, or shared context can benefit from prompt caching.
            Eligible cached tokens can reduce input costs and processing
            latency depending on the AI provider.
          </p>
        </div>
      </section>
    </main>
  );
}
