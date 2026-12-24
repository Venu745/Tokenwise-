
import {
  Brain,
  Zap,
  DollarSign,
  Route,
  ArrowRight,
  ShieldCheck,
  Cpu,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Smart Model Selection",
    desc: "Choose an appropriate AI model based on the complexity of each request.",
  },
  {
    icon: Zap,
    title: "Faster Responses",
    desc: "Route suitable tasks to models that can handle them efficiently.",
  },
  {
    icon: DollarSign,
    title: "Cost Optimization",
    desc: "Balance model capabilities and API costs according to your requirements.",
  },
];

const models = [
  { name: "Simple Model", type: "Basic Tasks", color: "border-cyan-500/30" },
  { name: "Advanced Model", type: "Complex Tasks", color: "border-blue-500/50" },
  { name: "Fast Model", type: "Quick Responses", color: "border-indigo-500/40" },
];

export default function IntelligentRouting() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <section className="relative overflow-hidden px-6 py-28 text-center">
        <div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[130px]" />

        <div className="relative mx-auto max-w-4xl">
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            INTELLIGENT AI INFRASTRUCTURE
          </span>

          <h1 className="mt-8 text-5xl font-bold md:text-7xl">
            The Right Model.
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Every Request.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            Intelligent Routing automatically selects suitable AI models
            based on complexity, performance, and cost requirements.
          </p>

          <button className="mt-9 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold hover:bg-blue-500">
            Explore Routing <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3">
        {features.map((item) => (
          <div key={item.title} className="rounded-2xl border border-white/10 bg-[#0B1220] p-8 transition hover:-translate-y-2 hover:border-blue-500/50">
            <item.icon size={35} className="mb-6 text-blue-400" />
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="mt-3 leading-7 text-gray-400">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-center text-3xl font-bold">
          How Intelligent Routing Works
        </h2>

        <div className="mt-12 rounded-3xl border border-blue-500/20 bg-[#0A1020] p-8 md:p-12">
          <div className="mx-auto max-w-sm rounded-2xl border border-blue-500/40 bg-blue-500/10 p-6 text-center">
            <Brain className="mx-auto mb-3 text-cyan-400" size={35} />
            <h3 className="text-xl font-bold">Incoming AI Request</h3>
            <p className="mt-2 text-sm text-gray-400">Analyze task requirements</p>
          </div>

          <div className="flex justify-center py-6">
            <div className="h-12 w-px bg-gradient-to-b from-blue-500 to-cyan-400" />
          </div>

          <div className="mx-auto max-w-sm rounded-2xl border border-cyan-500/40 bg-cyan-500/10 p-6 text-center">
            <Route className="mx-auto mb-3 text-cyan-400" size={35} />
            <h3 className="text-xl font-bold">Routing Engine</h3>
            <p className="mt-2 text-sm text-gray-400">Evaluate complexity, speed, and cost</p>
          </div>

          <div className="flex justify-center py-6">
            <div className="h-12 w-px bg-gradient-to-b from-cyan-400 to-blue-500" />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {models.map((model) => (
              <div key={model.name} className={`rounded-2xl border ${model.color} bg-[#050B16] p-6 text-center`}>
                <Cpu className="mx-auto mb-4 text-blue-400" size={30} />
                <h3 className="font-semibold">{model.name}</h3>
                <p className="mt-2 text-sm text-gray-400">{model.type}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-950/60 to-[#080B12] p-10 md:p-14">
          <ShieldCheck size={40} className="text-cyan-400" />
          <h2 className="mt-6 text-3xl font-bold">Built for Smarter AI Applications</h2>
          <p className="mt-5 max-w-3xl leading-8 text-gray-400">
            Intelligent routing helps businesses use their AI infrastructure
            more effectively. Instead of sending every request to the same
            model, applications can select the most suitable model for each task.
          </p>
        </div>
      </section>
    </main>
  );
}
