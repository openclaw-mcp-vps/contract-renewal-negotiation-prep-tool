export default function Home() {
  const faqs = [
    {
      q: 'What types of contracts can I analyze?',
      a: 'Any standard business contract — vendor agreements, SaaS subscriptions, leases, service contracts, and more. Upload a PDF or paste the text directly.'
    },
    {
      q: 'How does the AI generate negotiation points?',
      a: 'Our AI scans your contract for unfavorable clauses, compares terms against current market benchmarks, and surfaces specific leverage points you can use at the negotiation table.'
    },
    {
      q: 'Is my contract data kept private?',
      a: 'Yes. Documents are processed in isolated sessions and never stored or used for training. Your data stays yours.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          AI Contract Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Walk into every renewal<br />
          <span className="text-[#58a6ff]">negotiation prepared.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Upload your contract and get instant AI analysis — unfavorable clauses flagged, market benchmarks surfaced, and a ready-to-use negotiation playbook generated in seconds.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $15 / mo
        </a>
        <p className="mt-3 text-xs text-[#484f58]">No credit card required to explore. Cancel anytime.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '📄', title: 'Upload Any Contract', desc: 'PDF or plain text — vendor, SaaS, lease, service agreements.' },
            { icon: '🔍', title: 'AI Clause Analysis', desc: 'Risky terms, auto-renewal traps, and one-sided clauses highlighted instantly.' },
            { icon: '📊', title: 'Market Benchmarks', desc: 'See how your terms compare to industry standards and get leverage data.' }
          ].map(({ icon, title, desc }) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{icon}</div>
              <h3 className="font-semibold text-white mb-1">{title}</h3>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 text-left mb-8">
            {[
              'Unlimited contract uploads',
              'Full AI clause analysis',
              'Market benchmark reports',
              'Negotiation playbook export',
              'Email support'
            ].map(f => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} ContractRenew. All rights reserved.
      </footer>
    </main>
  )
}
