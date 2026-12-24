


"use client";

import { useState } from "react";
import Link from "next/link";
import { Zap, X, Mail, Lock, User } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  const openModal = () => {
    setActiveTab("login");
    setIsOpen(true);
  };

  // Signup
  async function handleSignup() {
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
        },
      });

      if (error) {
        alert(error.message);
        return;
      }

      alert("Account created successfully! Check your email if confirmation is enabled.");

      console.log(data);
      setIsOpen(false);
    } catch (error) {
      alert("Something went wrong during signup.");
    } finally {
      setLoading(false);
    }
  }

  // Login
  async function handleLogin() {
  setLoading(true);

  try {
    const { data, error } =
      await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

    if (error) {
      console.error("Login error:", error);
      alert(error.message);
      return;
    }

    console.log("Logged in user:", data.user);

    alert("Login successful!");

    setIsOpen(false);

  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  } finally {
    setLoading(false);
  }
}

  // Form submit
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (activeTab === "signup") {
      await handleSignup();
    } else {
      await handleLogin();
    }
  }

  return (
    <>
      <nav className="relative z-50 flex items-center justify-between px-6 md:px-16 py-5 bg-[#05070D] border-b border-gray-800">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-blue-600 p-2 rounded-lg group-hover:bg-blue-500 transition">
            <Zap size={22} className="text-white" />
          </div>

          <span className="text-2xl font-bold tracking-tight text-white">
            Token<span className="text-blue-500">Wise</span>
          </span>
        </Link>

        {/* Login Button */}
        <button
          onClick={openModal}
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition"
        >
          Login / Sign Up
          <User size={17} />
        </button>
      </nav>

      {/* Authentication Modal */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-[#0B1020] border border-gray-800 rounded-2xl p-7 shadow-2xl"
          >
            {/* Close */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute right-5 top-5 text-gray-400 hover:text-white"
            >
              <X size={22} />
            </button>

            {/* Heading */}
            <div className="text-center mb-7">
              <div className="inline-flex bg-blue-600/15 p-3 rounded-xl mb-4">
                <Zap size={28} className="text-blue-500" />
              </div>

              <h2 className="text-2xl font-bold text-white">
                Welcome to TokenWise
              </h2>

              <p className="text-gray-400 text-sm mt-2">
                Manage your AI token costs smarter.
              </p>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 bg-[#05070D] p-1 rounded-lg mb-6">
              {["login", "signup"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`py-2.5 rounded-md text-sm font-semibold transition ${
                    activeTab === tab
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {tab === "login" ? "Login" : "Sign Up"}
                </button>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              {activeTab === "signup" && (
                <div>
                  <label className="text-sm text-gray-300 mb-2 block">
                    Full Name
                  </label>

                  <div className="flex items-center gap-3 bg-[#05070D] border border-gray-700 rounded-lg px-3">
                    <User size={18} className="text-gray-500" />

                    <input
                      type="text"
                      placeholder="Enter your name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-transparent py-3 text-white outline-none text-sm"
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div>
                <label className="text-sm text-gray-300 mb-2 block">
                  Email Address
                </label>

                <div className="flex items-center gap-3 bg-[#05070D] border border-gray-700 rounded-lg px-3">
                  <Mail size={18} className="text-gray-500" />

                  <input
                    type="email"
                    placeholder="Enter your email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent py-3 text-white outline-none text-sm"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="text-sm text-gray-300 mb-2 block">
                  Password
                </label>

                <div className="flex items-center gap-3 bg-[#05070D] border border-gray-700 rounded-lg px-3">
                  <Lock size={18} className="text-gray-500" />

                  <input
                    type="password"
                    placeholder="Enter your password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent py-3 text-white outline-none text-sm"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition"
              >
                {loading
                  ? "Please wait..."
                  : activeTab === "login"
                  ? "Login to Account"
                  : "Create Account"}
              </button>
            </form>

            {/* Footer */}
            <p className="text-center text-gray-400 text-sm mt-6">
              {activeTab === "login"
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                onClick={() =>
                  setActiveTab(activeTab === "login" ? "signup" : "login")
                }
                className="text-blue-500 hover:text-blue-400 font-semibold ml-1"
              >
                {activeTab === "login" ? "Sign Up" : "Login"}
              </button>
            </p>
          </div>
        </div>
      )}
    </>
  );
}