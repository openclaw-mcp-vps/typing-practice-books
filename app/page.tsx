export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 flex flex-col gap-20">

      {/* Hero */}
      <section className="text-center flex flex-col gap-6">
        <div className="inline-block mx-auto bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff]">
          Public Domain Books · Real-Time Feedback · WPM Tracking
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
          Practice Typing with<br />
          <span className="text-[#58a6ff]">Classic Literature</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto">
          Improve your typing speed by retyping beloved public domain books.
          Get real-time accuracy feedback, track your WPM over time, and turn
          practice into a game you actually want to play.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Start Typing — $5/mo
          </a>
          <a
            href="#pricing"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors"
          >
            See Pricing
          </a>
        </div>
        <div className="flex justify-center gap-8 text-sm text-[#8b949e] pt-2">
          <span>📚 50+ Classic Books</span>
          <span>⚡ Real-Time WPM</span>
          <span>🏆 Progress Streaks</span>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="flex flex-col gap-8 items-center">
        <h2 className="text-2xl font-bold text-white">Simple Pricing</h2>
        <div className="w-full max-w-sm bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-[#58a6ff] font-medium uppercase tracking-wide">Pro Plan</span>
            <div className="flex items-end gap-1">
              <span className="text-4xl font-bold text-white">$5</span>
              <span className="text-[#8b949e] mb-1">/month</span>
            </div>
            <p className="text-[#8b949e] text-sm">Everything you need to become a faster typist.</p>
          </div>
          <ul className="flex flex-col gap-3 text-sm">
            {[
              "Access to 50+ public domain books",
              "Real-time WPM & accuracy feedback",
              "Daily progress tracking & streaks",
              "Historical WPM improvement charts",
              "Difficulty levels per passage",
              "Cancel anytime"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg text-center transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          {[
            {
              q: "Which books are available?",
              a: "We curate 50+ beloved public domain classics — from Jane Austen and Mark Twain to Sherlock Holmes and Moby Dick. New titles are added regularly."
            },
            {
              q: "How does WPM tracking work?",
              a: "As you type each passage, we measure your words per minute and accuracy in real time. Your scores are saved so you can see your improvement over days and weeks."
            },
            {
              q: "Can I cancel my subscription?",
              a: "Yes, cancel anytime from your account dashboard. You keep access until the end of your billing period with no questions asked."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 flex flex-col gap-2">
              <h3 className="font-semibold text-white">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} Typing Practice Books. All rights reserved.
      </footer>
    </main>
  );
}
