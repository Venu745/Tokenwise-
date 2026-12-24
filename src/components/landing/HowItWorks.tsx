const steps = [
  {
    number: "01",
    title: "Describe your workload",
    description:
      "Enter your AI provider, model, token usage, requests, and task requirements.",
  },
  {
    number: "02",
    title: "Analyze your expenses",
    description:
      "Our optimization engine evaluates your workload and identifies cost-saving opportunities.",
  },
  {
    number: "03",
    title: "Discover your savings",
    description:
      "Compare model options and understand how much you could save every month.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="px-6 md:px-16 py-20">
      <div className="text-center mb-14">
        <p className="text-indigo-400 font-semibold mb-3">HOW IT WORKS</p>
        <h2 className="text-3xl md:text-5xl font-bold">
          Three simple steps
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {steps.map((step) => (
          <div
            key={step.number}
            className="border border-white/10 bg-white/[0.03] p-8 rounded-2xl"
          >
            <span className="text-4xl font-bold text-indigo-400">
              {step.number}
            </span>

            <h3 className="text-xl font-semibold mt-6 mb-3">
              {step.title}
            </h3>

            <p className="text-gray-400 leading-relaxed text-sm">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}