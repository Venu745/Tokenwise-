
import {
  Layers,
  Clock,
  CheckCircle2,
  Zap,
  ArrowRight,
  Server,
  Activity,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Submit Requests",
    desc: "Collect multiple AI requests into a single batch.",
  },
  {
    number: "02",
    title: "Queue Processing",
    desc: "Organize requests and prepare them for background execution.",
  },
  {
    number: "03",
    title: "Process in Bulk",
    desc: "Process requests asynchronously through the AI service.",
  },
  {
    number: "04",
    title: "Receive Results",
    desc: "Retrieve completed outputs when processing finishes.",
  },
];

export default function BatchProcessing() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <section className="relative overflow-hidden px-6 py-28 text-center">
        <div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[130px]" />

        <div className="relative mx-auto max-w-4xl">
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            HIGH-SCALE AI WORKFLOWS
          </span>

          <h1 className="mt-8 text-5xl font-bold md:text-7xl">
            Scale Faster with{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Batch Processing
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            Process large volumes of AI requests asynchronously.
            Simplify workflows and handle tasks efficiently at scale.
          </p>

          <button className="mt-9 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold hover:bg-blue-500">
            Discover Batch Processing <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3">
        {[
          { icon: Layers, title: "Bulk Requests", desc: "Submit multiple requests together instead of handling each individually." },
          { icon: Clock, title: "Async Execution", desc: "Run large workloads in the background without waiting for each result." },
          { icon: Zap, title: "Cost Efficiency", desc: "Use supported batch APIs to access potentially lower processing costs." },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-white/10 bg-[#0B1220] p-8 transition hover:-translate-y-2 hover:border-blue-500/50">
            <item.icon size={35} className="mb-6 text-blue-400" />
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="mt-3 leading-7 text-gray-400">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-center text-3xl font-bold">
          How Batch Processing Works
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number} className="rounded-2xl border border-blue-500/20 bg-[#0A1020] p-6">
              <span className="text-3xl font-bold text-blue-500">{step.number}</span>
              <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-8 md:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Processing Overview</h2>
              <p className="mt-2 text-gray-400">Example batch workflow</p>
            </div>
            <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
              <Activity className="mr-2 inline" size={16} />
              Workflow Demo
            </span>
          </div>

          <div className="mt-9 space-y-5">
            {[
              ["Request Queue", "120 requests", "100%"],
              ["Processing", "75 requests", "62%"],
              ["Completed", "45 requests", "38%"],
            ].map(([title, count, width]) => (
              <div key={title}>
                <div className="mb-2 flex justify-between text-sm">
                  <span>{title}</span>
                  <span className="text-gray-400">{count}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" style={{ width }} />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-gray-500">
            Illustrative dashboard data, not live processing metrics.
          </p>
        </div>
      </section>
    </main>
  );
}
