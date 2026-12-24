export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050816] px-6 py-12 md:px-16">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">

        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white">
            Token<span className="text-blue-500">Wise</span>
          </h3>

          <p className="mt-4 max-w-xs text-sm leading-6 text-gray-400">
            Track AI usage, control API costs, and make smarter decisions
            with powerful tools built for developers.
          </p>
        </div>

        {/* Platform */}
        <div>
          <h4 className="mb-4 font-semibold text-white">Platform</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><a href="/dashboard" className="hover:text-blue-400">Dashboard</a></li>
            <li><a href="/model-selection" className="hover:text-blue-400">AI Models</a></li>
            <li><a href="/connect" className="hover:text-blue-400">Connect API</a></li>
            <li><a href="/dashboard" className="hover:text-blue-400">Usage Analytics</a></li>
          </ul>
        </div>

        {/* Advanced Tools */}
        <div>
          <h4 className="mb-4 font-semibold text-white">Advanced Tools</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>Token & Cost Calculator</li>
            <li>Model Comparison</li>
            <li>API Usage Monitoring</li>
            <li>AI Performance Insights</li>
            <li>Smart Cost Optimization</li>
          </ul>
        </div>

        {/* Features */}
        <div>
          <h4 className="mb-4 font-semibold text-white">Why TokenWise?</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>Real-time Usage Tracking</li>
            <li>Secure API Key Management</li>
            <li>Detailed Cost Reports</li>
            <li>Multi-model Support</li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center md:flex-row md:text-left">
        <p className="text-sm text-gray-500">
          © 2026 TokenWise. All rights reserved.
        </p>

        <p className="text-sm text-gray-500">
          Built for developers. Designed for smarter AI usage.
        </p>
      </div>
    </footer>
  );
}