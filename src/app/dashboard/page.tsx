
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  KeyRound,
  Activity,
  Settings,
  Plus,
  Search,
  Bell,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  DollarSign,
  Cpu,
  Coins,
  ChevronDown,
  Menu,
  X,
  CircleCheck,
  Clock,
  Command,
  Bot,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const usageData = [
  { day: "Mon", tokens: 12000 },
  { day: "Tue", tokens: 18000 },
  { day: "Wed", tokens: 14500 },
  { day: "Thu", tokens: 26000 },
  { day: "Fri", tokens: 21000 },
  { day: "Sat", tokens: 32000 },
  { day: "Sun", tokens: 28000 },
];

const activities = [
  {
    model: "GPT-4.1",
    type: "Chat Completion",
    tokens: "2,450",
    cost: "$0.012",
    status: "Success",
    time: "2 min ago",
  },
  {
    model: "GPT-4.1 mini",
    type: "Text Generation",
    tokens: "1,820",
    cost: "$0.003",
    status: "Success",
    time: "12 min ago",
  },
  {
    model: "GPT-4o",
    type: "Chat Completion",
    tokens: "4,120",
    cost: "$0.018",
    status: "Success",
    time: "25 min ago",
  },
];

const models = [
  { name: "GPT-5.2", provider: "OpenAI", category: "Latest flagship" },
  { name: "GPT-4.1", provider: "OpenAI", category: "General purpose" },
  { name: "GPT-4.1 mini", provider: "OpenAI", category: "Fast & efficient" },
  { name: "GPT-4o", provider: "OpenAI", category: "Multimodal" },
  { name: "o3", provider: "OpenAI", category: "Reasoning" },
];

export default function DashboardPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [active, setActive] = useState("Overview");

  const navigation = [
  { name: "Overview", icon: LayoutDashboard, id: "overview" },
  { name: "API Keys", icon: KeyRound, id: "api-keys" },
  { name: "Usage Analytics", icon: Activity, id: "analytics" },
  { name: "Models", icon: Bot, id: "models" },
  { name: "Settings", icon: Settings, id: "settings" },
];

  return (
    <main className="min-h-screen bg-[#050816] text-white">

      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute top-1/2 -right-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="relative flex min-h-screen">

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/70 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-white/10 bg-[#080D1C]/95 backdrop-blur-2xl transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}>

          <div className="flex h-full flex-col p-5">

            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/30">
                  <Command size={22} />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-wide">NEXORA</h1>
                  <p className="text-[10px] tracking-[3px] text-blue-400">
                    AI INTELLIGENCE
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-slate-400"
              >
                <X />
              </button>
            </div>

            <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
              Workspace
            </p>

            <nav className="space-y-2">
  {navigation.map((item) => {
    const Icon = item.icon;

    return (
      <button
        key={item.name}
       onClick={() => {
  setActive(item.name);
  setSidebarOpen(false);

  if (item.name === "API Keys") {
    router.push("/connect");
    return;
  }

  if (item.name === "Models") {
    router.push("/model-selection");
    return;
  }

  document.getElementById(item.id)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}}
        className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
          active === item.name
            ? "border border-blue-500/20 bg-blue-600/15 text-blue-400"
            : "text-slate-400 hover:bg-white/5 hover:text-white"
        }`}
      >
        <Icon size={18} />
        {item.name}

        {item.name === "Overview" && (
          <span className="ml-auto h-2 w-2 rounded-full bg-blue-500" />
        )}
      </button>
    );
  })}
</nav>

            <div className="mt-auto rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-600/15 to-cyan-500/5 p-4">
              <Zap className="mb-3 text-blue-400" size={22} />
              <h3 className="font-semibold">Upgrade Workspace</h3>
              <p className="mt-2 text-xs leading-5 text-slate-400">
                Get advanced analytics and unlimited tracking.
              </p>
              <button className="mt-4 w-full rounded-lg bg-blue-600 py-2 text-xs font-semibold hover:bg-blue-500">
                Explore Plans
              </button>
            </div>

            <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 font-bold">
                U
              </div>
              <div>
                <p className="text-sm font-semibold">My Workspace</p>
                <p className="text-xs text-slate-500">Free Plan</p>
              </div>
              <Settings className="ml-auto text-slate-500" size={17} />
            </div>

          </div>
        </aside>

        {/* Main content */}
        <section className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">

          {/* Header */}
          <header className="mb-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg border border-white/10 p-2 lg:hidden"
              >
                <Menu size={20} />
              </button>

              <div>
                <p className="text-xs text-slate-500">
                  Workspace / Overview
                </p>
                <h2 className="mt-1 text-2xl font-bold md:text-3xl">
                  Dashboard
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Monitor your AI ecosystem in real time.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="hidden rounded-xl border border-white/10 bg-white/[0.03] p-3 text-slate-400 hover:text-white sm:block">
                <Search size={18} />
              </button>
              <button className="relative rounded-xl border border-white/10 bg-white/[0.03] p-3 text-slate-400 hover:text-white">
                <Bell size={18} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-500" />
              </button>
              <button
                onClick={() => router.push("/connect")}
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold shadow-lg shadow-blue-600/20 hover:bg-blue-500"
              >
                <Plus size={17} />
                <span className="hidden sm:block">Connect API</span>
              </button>
            </div>
          </header>

          {/* Connection banner */}
          <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-600/15 via-blue-500/5 to-transparent p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                <Cpu size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Connect your AI ecosystem</h3>
                <p className="mt-1 text-xs text-slate-400">
                  Connect OpenAI to begin monitoring your API usage.
                </p>
              </div>
            </div>

            <button
              onClick={() => router.push("/connect")}
              className="rounded-lg border border-blue-500/40 px-5 py-2.5 text-sm font-medium text-blue-400 hover:bg-blue-500/10"
            >
              Connect OpenAI <ArrowUpRight size={15} className="ml-1 inline" />
            </button>
          </div>

          {/* Statistics */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            {[
              {
                title: "Total API Cost",
                value: "$0.00",
                change: "Awaiting connection",
                icon: DollarSign,
              },
              {
                title: "Total Tokens",
                value: "0",
                change: "Awaiting connection",
                icon: Coins,
              },
              {
                title: "API Requests",
                value: "0",
                change: "Awaiting connection",
                icon: Activity,
              },
              {
                title: "Connected Models",
                value: "0",
                change: "No provider connected",
                icon: Bot,
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.title}
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5 backdrop-blur-xl transition hover:border-blue-500/30 hover:bg-blue-500/[0.04]"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-400">{stat.title}</p>
                    <div className="rounded-xl bg-blue-500/10 p-2.5 text-blue-400">
                      <Icon size={19} />
                    </div>
                  </div>

                  <h3 className="mt-5 text-3xl font-bold tracking-tight">
                    {stat.value}
                  </h3>

                  <p className="mt-3 text-xs text-slate-500">
                    {stat.change}
                  </p>
                </div>
              );
            })}

          </div>

          {/* Analytics */}
          <div className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-3">

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5 backdrop-blur-xl xl:col-span-2 md:p-7">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold">Token Consumption</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Weekly API token analytics
                  </p>
                </div>

                <button className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400">
                  Last 7 days <ChevronDown size={14} />
                </button>
              </div>

              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={usageData}>
                    <defs>
                      <linearGradient id="tokenGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                      </linearGradient>
                    </defs>

                    <CartesianGrid stroke="#ffffff10" vertical={false} />

                    <XAxis
                      dataKey="day"
                      stroke="#64748b"
                      tickLine={false}
                      axisLine={false}
                    />

                    <YAxis
                      stroke="#64748b"
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `${value / 1000}k`}
                    />

                    <Tooltip
                      contentStyle={{
                        background: "#0B1225",
                        border: "1px solid #1e40af",
                        borderRadius: "12px",
                        color: "#fff",
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="tokens"
                      stroke="#3B82F6"
                      strokeWidth={3}
                      fill="url(#tokenGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Provider status */}
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-6 backdrop-blur-xl">
              <h3 className="font-semibold">Provider Status</h3>
              <p className="mt-1 text-xs text-slate-500">
                Your connected AI services
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 font-bold">
                      AI
                    </div>
                    <div>
                      <p className="text-sm font-semibold">OpenAI</p>
                      <p className="text-xs text-slate-500">API Provider</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-500/10 px-2.5 py-1 text-[10px] text-slate-400">
                    Not Connected
                  </span>
                </div>
              </div>

              <button
                onClick={() => router.push("/connect")}
                className="mt-5 w-full rounded-xl border border-dashed border-blue-500/30 py-3 text-sm text-blue-400 hover:bg-blue-500/10"
              >
                + Add Provider
              </button>

              <div className="mt-8 rounded-xl bg-blue-500/5 p-4">
                <div className="flex items-center gap-2 text-blue-400">
                  <Zap size={16} />
                  <span className="text-xs font-semibold">Quick Insight</span>
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-400">
                  Connect your API to unlock detailed token and cost analytics.
                </p>
              </div>
            </div>

          </div>

          {/* Models */}
          <div className="mb-8 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-6 backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">AI Model Explorer</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Available OpenAI model examples
                </p>
              </div>
              <Bot className="text-blue-400" />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
              {models.map((model) => (
                <div
                  key={model.name}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 transition hover:border-blue-500/40"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <Cpu size={18} className="text-blue-400" />
                    <span className="text-[10px] text-slate-500">
                      {model.provider}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold">{model.name}</h4>
                  <p className="mt-1 text-xs text-slate-500">{model.category}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent activity */}
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-6 backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Recent API Activity</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Latest API request records
                </p>
              </div>
              <Activity className="text-blue-400" size={20} />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs text-slate-500">
                    <th className="pb-4 font-medium">MODEL</th>
                    <th className="pb-4 font-medium">REQUEST TYPE</th>
                    <th className="pb-4 font-medium">TOKENS</th>
                    <th className="pb-4 font-medium">COST</th>
                    <th className="pb-4 font-medium">STATUS</th>
                    <th className="pb-4 font-medium">TIME</th>
                  </tr>
                </thead>

                <tbody>
                  {activities.map((item, index) => (
                    <tr key={index} className="border-b border-white/[0.05]">
                      <td className="py-5 font-medium">{item.model}</td>
                      <td className="py-5 text-slate-400">{item.type}</td>
                      <td className="py-5">{item.tokens}</td>
                      <td className="py-5">{item.cost}</td>
                      <td className="py-5">
                        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                          {item.status}
                        </span>
                      </td>
                      <td className="py-5 text-slate-500">{item.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 rounded-xl border border-dashed border-white/10 py-4 text-center text-xs text-slate-500">
              Demo activity only — actual API records will appear after backend integration.
            </div>
          </div>

          <footer className="mt-8 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-600 sm:flex-row">
            <p>© 2026 NEXORA AI. All rights reserved.</p>
            <p>Built for AI developers.</p>
          </footer>

        </section>
      </div>
    </main>
  );
}
