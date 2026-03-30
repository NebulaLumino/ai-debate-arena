"use client";

import { useState } from "react";

export default function DebateArena() {
  const [proposition, setProposition] = useState("");
  const [style, setStyle] = useState("formal");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "output">("form");

  const handleGenerate = async () => {
    if (!proposition.trim()) return;
    setLoading(true);
    setOutput("");
    setActiveTab("output");

    const prompt = `You are an elite debate coach, logician, and argument architect. Generate a comprehensive debate preparation for the following proposition.

## PROPOSITION
${proposition}

## Debate Style
${style === "formal" ? "Oxford-style formal debate: rigorous, evidence-based, structured with clear rebuttals" : "Socratic inquiry: questioning both sides deeply, exploring foundations and assumptions"}

## Generate ALL of the following sections:

### PROPOSITION CLARIFICATION
[Precisely define the key terms in the proposition. What does each side mean? Where do definitions themselves become contested? This is crucial — precise framing determines the debate.]

### ARGUMENT MAP (Visual/Textual Structure)
[Create a comprehensive argument map showing:]
- Central thesis and sub-theses
- Supporting reasons with evidence types
- Counter-arguments and their rebuttals
- Logical flow between claims
Use ASCII/tree structure or clearly labeled sections to show the logical architecture.

### STRONGEST ARGUMENTS FOR (AFFIRMATIVE)
[Present 5-7 of the strongest arguments in favor of this proposition. For each:]
- **Claim** (clear statement)
- **Evidence/Examples** (specific, concrete)
- **Reasoning** (why this supports the proposition)
- **Strongest counter to this argument** (honest acknowledgment)

### STRONGEST ARGUMENTS AGAINST (NEGATIVE)
[Present 5-7 of the strongest arguments against this proposition. For each:]
- **Claim** (clear statement)
- **Evidence/Examples** (specific, concrete)
- **Reasoning** (why this undermines the proposition)
- **Strongest counter to this argument** (honest acknowledgment)

### COUNTERARGUMENTS & REBUTALS (Both Directions)
[Affirmative Rebuttals: The 3 hardest hitting negative arguments and how to destroy them]
[Negative Rebuttals: The 3 hardest hitting affirmative arguments and how to destroy them]

### KEY EVIDENCE & EXAMPLES TO HAVE READY
[5-7 specific facts, studies, historical examples, or data points that would strengthen either side. Note which side they favor.]

### LOGICAL FALLACIES TO WATCH FOR
[3-5 fallacies that are most likely to appear in this debate topic — what to watch out for and how to call them]

### THE DECISIVE QUESTION
[One question that, regardless of how it's answered, reveals which side has the stronger case. A question that cuts to the heart of the matter.]

### CLOSING STRATEGIES
[For both sides: effective closing argument strategies that tie together the strongest threads]

Use markdown. Be rigorous and fair — acknowledge genuine strength on both sides.`;
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      setOutput(data.result || "No response generated.");
    } catch { setOutput("Error connecting to generation service."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-lime-500/20 border border-lime-500/40 flex items-center justify-center text-2xl">⚔️</div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-lime-600">
              Debate Arena
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Enter any proposition and receive a complete argument map, pros, cons, rebuttals, and evidence framework for both sides.
          </p>
        </div>

        <div className="flex gap-1 bg-gray-800/50 rounded-xl p-1 mb-6 max-w-md mx-auto border border-gray-700">
          {(["form", "output"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? "bg-lime-500/20 text-lime-400 border border-lime-500/40" : "text-gray-400 hover:text-gray-200"}`}>
              {tab === "form" ? "📝 Input" : "📖 Output"}
            </button>
          ))}
        </div>

        {activeTab === "form" && (
          <div className="space-y-5 max-w-2xl mx-auto">
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-2">Proposition to Debate</label>
              <textarea value={proposition} onChange={(e) => setProposition(e.target.value)} placeholder="e.g. AI should have legal personhood. Universal basic income should be implemented. Social media companies should be held responsible for content..." rows={3} className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-lime-500/60 focus:ring-1 focus:ring-lime-500/30 transition-all resize-none" />
            </div>

            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-3">Debate Style</label>
              <div className="flex gap-3">
                {[{ value: "formal", label: "🏛️ Oxford Formal", desc: "Evidence-based structured debate" }, { value: "socratic", label: "❓ Socratic Inquiry", desc: "Deep questioning on both sides" }].map((opt) => (
                  <button key={opt.value} onClick={() => setStyle(opt.value)} className={`flex-1 py-3 px-4 rounded-xl border text-sm transition-all ${style === opt.value ? "border-lime-500/60 bg-lime-500/10 text-lime-400" : "border-gray-600 bg-gray-900/60 text-gray-400 hover:border-gray-500"}`}>
                    <div className="font-medium">{opt.label}</div>
                    <div className="text-xs mt-1 opacity-70">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleGenerate} disabled={!proposition.trim() || loading} className="w-full py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-lime-500/20 to-lime-600/20 border border-lime-500/50 text-lime-400 hover:from-lime-500/30 hover:to-lime-600/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              {loading ? "⟳ Building argument map..." : "⚔️ Generate Debate Preparation"}
            </button>
          </div>
        )}

        {activeTab === "output" && (
          <div className="max-w-3xl mx-auto">
            {loading ? (
              <div className="bg-gray-800/50 rounded-2xl p-12 border border-gray-700 text-center">
                <div className="text-4xl mb-4 animate-pulse">⚔️</div>
                <p className="text-gray-400 text-sm">Building argument architectures...</p>
              </div>
            ) : output ? (
              <div className="bg-gray-800/50 rounded-2xl border border-gray-700">
                <div className="p-6"><div className="text-gray-100 leading-relaxed whitespace-pre-wrap font-mono text-xs" style={{ fontFamily: "monospace" }}>{output}</div></div>
                <div className="px-6 pb-4"><button onClick={() => setActiveTab("form")} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">← New debate</button></div>
              </div>
            ) : (
              <div className="text-center text-gray-600 py-16 text-sm">Your debate preparation will appear here...</div>
            )}
          </div>
        )}
        <p className="text-center text-gray-600 text-xs mt-8">Powered by DeepSeek · Cycle 49 · Philosophy</p>
      </div>
    </div>
  );
}
