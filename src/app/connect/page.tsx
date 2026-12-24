
// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function ConnectPage() {
//   const router = useRouter();
//   const [apiKey, setApiKey] = useState("");
//   const [loading, setLoading] = useState(false);

 
//   const handleConnect = async () => {
//   if (!apiKey.trim()) {
//     alert("Please enter your API key.");
//     return;
//   }

//   try {
//     setLoading(true);

//     const response = await fetch("/api/openai/connect", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ apiKey }),
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.error || "Connection failed");
//     }

//     alert("OpenAI connected successfully!");

//     setApiKey("");
//     router.push("/dashboard");

//   } catch (error) {
//     alert(error.message);
//   } finally {
//     setLoading(false);
//   }
// };
//     setLoading(true);

//     // API key validation and secure backend storage
//     // will be implemented in the next step.

//     setLoading(false);
//     alert("Connection backend is not implemented yet.");
//   };

//   return (
//     <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
//       <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-8">
//         <h1 className="text-3xl font-bold mb-3">
//           Connect AI Provider
//         </h1>

//         <p className="text-slate-400 mb-6">
//           Connect your provider API to start tracking actual AI usage.
//         </p>

//         <label className="block mb-2 text-sm">
//           Provider
//         </label>

//         <select className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 mb-5">
//           <option>OpenAI</option>
//           <option>Anthropic</option>
//           <option>Google Gemini</option>
//         </select>

//         <label className="block mb-2 text-sm">
//           API Key
//         </label>

//         <input
//           type="password"
//           value={apiKey}
//           onChange={(e) => setApiKey(e.target.value)}
//           placeholder="Enter your API key"
//           className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 mb-6"
//         />

//         <button
//           onClick={handleConnect}
//           disabled={loading}
//           className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 p-3 font-semibold disabled:opacity-50"
//         >
//           {loading ? "Connecting..." : "Connect Provider"}
//         </button>

//         <button
//           onClick={() => router.push("/dashboard")}
//           className="w-full mt-4 text-slate-400 hover:text-white"
//         >
//           Back to Dashboard
//         </button>
//       </div>
//     </main>
//   );
// }



"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ConnectPage() {
  const router = useRouter();

  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);

  const handleConnect = async () => {
    if (!apiKey.trim()) {
      alert("Please enter your API key.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/openai/connect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ apiKey }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Connection failed");
      }

      alert("OpenAI connected successfully!");

      setApiKey("");
      router.push("/dashboard");

    } catch (error) {
      alert(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-8">

        <h1 className="text-3xl font-bold mb-3">
          Connect AI Provider
        </h1>

        <p className="text-slate-400 mb-6">
          Connect your provider API to start tracking actual AI usage.
        </p>

        <label className="block mb-2 text-sm">
          Provider
        </label>

        <select
          className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 mb-5"
          defaultValue="OpenAI"
          disabled
        >
          <option value="OpenAI">OpenAI</option>
        </select>

        <label className="block mb-2 text-sm">
          API Key
        </label>

        <input
          type="password"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="Enter your OpenAI API key"
          className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 mb-6"
        />

        <button
          onClick={handleConnect}
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 p-3 font-semibold disabled:opacity-50"
        >
          {loading ? "Connecting..." : "Connect OpenAI"}
        </button>

        <button
          onClick={() => router.push("/dashboard")}
          className="w-full mt-4 text-slate-400 hover:text-white"
        >
          Back to Dashboard
        </button>

      </div>
    </main>
  );
}
