import Link from "next/link";
import { StarField } from "@/components";

const posts = [
  {
    slug: "introducing-supernal-agent-tools",
    title: "Introducing @supernal/agent-tools",
    date: "2026-02-05",
    excerpt:
      "Open-source CLI tools for multi-agent coordination. Structured messaging, orchestration, and capacity management for AI agent systems.",
  },
];

export default function BlogPage() {
  return (
    <>
      <StarField />
      <main className="relative z-10 max-w-3xl mx-auto px-6 py-16 md:py-24">
        <header className="text-center mb-16">
          <Link href="/" className="text-celestial-glow/60 hover:text-celestial-glow text-sm mb-4 inline-block">
            ← Back to home
          </Link>
          <h1 className="text-4xl md:text-5xl font-light mb-4 glow">
            Blog <span className="text-celestial-star">✧</span>
          </h1>
          <p className="text-lg text-celestial-glow/80 font-light">
            Updates, releases, and thoughts on AI agents
          </p>
        </header>

        <div className="space-y-6">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <article className="card rounded-2xl p-6 cursor-pointer">
                <time className="text-sm text-celestial-accent">{post.date}</time>
                <h2 className="text-xl font-medium text-white mt-2 mb-3">
                  {post.title}
                </h2>
                <p className="text-gray-400">{post.excerpt}</p>
              </article>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
