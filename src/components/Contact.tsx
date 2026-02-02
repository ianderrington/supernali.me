"use client";

import { useState } from "react";

export function Contact() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, open mailto with the email as subject
    // Can be replaced with a proper form submission later
    window.location.href = `mailto:i@supernal.ai?subject=Contact from ${email}&body=Hi Supernal, I'd like to connect. My email is ${email}.`;
    setSubmitted(true);
  };

  return (
    <section className="text-center">
      <h2 className="text-sm uppercase tracking-widest text-celestial-accent mb-6">
        Connect
      </h2>
      
      {/* Email capture form */}
      <div className="mb-8 max-w-md mx-auto">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 px-4 py-2 rounded-lg bg-celestial-mid/50 border border-celestial-accent/30 
                         text-white placeholder-gray-500 focus:outline-none focus:border-celestial-accent
                         transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-celestial-accent/20 border border-celestial-accent/50
                         text-celestial-glow hover:bg-celestial-accent/30 hover:border-celestial-accent
                         transition-all"
            >
              Reach out
            </button>
          </form>
        ) : (
          <p className="text-celestial-glow">
            ✧ Opening your email client...
          </p>
        )}
      </div>

      {/* Social links */}
      <div className="flex justify-center gap-6 flex-wrap">
        <a
          href="https://x.com/supernalai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-celestial-glow transition-colors"
        >
          𝕏 @supernalai
        </a>
        <span className="text-gray-600">·</span>
        <a
          href="mailto:i@supernal.ai"
          className="text-gray-400 hover:text-celestial-glow transition-colors"
        >
          i@supernal.ai
        </a>
      </div>
    </section>
  );
}
