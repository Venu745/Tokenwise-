import Link from "next/link";

import {
  BrainCircuit,
  Database,
  Layers,
  Route,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "Smart Model Selection",
    description:
      "Discover cheaper AI models that can handle your workload without sacrificing required quality.",
    link: "/model-selection",
  },
  {
    icon: Database,
    title: "Prompt Caching",
    description:
      "Identify repeated prompt tokens and estimate potential savings through provider caching.",
    link: "/prompt-caching",
  },
  {
    icon: Layers,
    title: "Batch Processing",
    description:
      "Find requests that can wait and benefit from discounted batch processing.",
    link: "/batch-processing",
  },
  {
    icon: Route,
    title: "Intelligent Routing",
    description:
      "Route simple requests to smaller models while keeping complex requests on capable models.",
    link: "/intelligent-routing",
  },
];

export default function Features() {
  return (
    <section id="features" className="px-6 md:px-16 py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-indigo-400 font-semibold mb-3">FEATURES</p>
        <h2 className="text-3xl md:text-5xl font-bold">
          Optimize every part of your AI spending
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <Link
               key={feature.title}
                href={feature.link}
                className="block border border-white/10 bg-white/[0.03] rounded-2xl p-6 hover:border-indigo-500/50 hover:bg-white/[0.06] transition cursor-pointer"
                 >
              <div className="bg-indigo-500/15 text-indigo-400 w-12 h-12 rounded-xl flex items-center justify-center mb-5">
                <Icon size={24} />
              </div>

              <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}