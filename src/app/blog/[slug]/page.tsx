import Link from "next/link";
import { notFound } from "next/navigation";
import { StarField } from "@/components";

// Blog post content
const posts: Record<string, { title: string; date: string; content: React.ReactNode }> = {
  "introducing-supernal-agent-tools": {
    title: "Introducing @supernal/agent-tools",
    date: "2026-02-05",
    content: <AgentToolsPost />,
  },
};

function AgentToolsPost() {
  return (
    <article className="prose prose-invert prose-lg max-w-none">
      <p className="text-xl text-gray-300 leading-relaxed mb-8">
        When AI agents need to work together, they need a way to talk to each other.
        Not just pass data — actually communicate. Today we&apos;re releasing{" "}
        <a
          href="https://www.npmjs.com/package/@supernal/agent-tools"
          target="_blank"
          rel="noopener noreferrer"
          className="text-celestial-glow hover:text-white transition-colors"
        >
          @supernal/agent-tools
        </a>
        , an open-source toolkit for multi-agent coordination.
      </p>

      <h2 className="text-2xl font-light text-white mt-12 mb-4 border-b border-celestial-accent/30 pb-2">
        The Problem
      </h2>
      <p className="text-gray-300 leading-relaxed mb-4">
        AI agents are getting more capable, but most still operate in isolation. When you
        need multiple agents to collaborate — say, one researching while another writes,
        or a lead agent delegating to specialists — you hit a coordination wall.
      </p>
      <p className="text-gray-300 leading-relaxed mb-4">
        How does Agent A tell Agent B it&apos;s blocked? How does Agent B know when Agent A
        finished its task? How do you prevent 10 agents from all grabbing the same work?
      </p>
      <p className="text-gray-300 leading-relaxed mb-8">
        These aren&apos;t hypothetical problems. They&apos;re what we hit building our own
        multi-agent systems. So we built the tools we needed.
      </p>

      <h2 className="text-2xl font-light text-white mt-12 mb-4 border-b border-celestial-accent/30 pb-2">
        What&apos;s in the Box
      </h2>

      <h3 className="text-xl font-medium text-celestial-glow mt-8 mb-3">
        agent-msg: Structured Agent Messaging
      </h3>
      <p className="text-gray-300 leading-relaxed mb-4">
        A messaging system designed for agents. Not a chat API — a durable message store
        with semantics that matter for coordination:
      </p>
      <ul className="list-disc pl-6 text-gray-300 space-y-2 mb-6">
        <li>
          <strong className="text-white">Message types:</strong> completion, blocker,
          question, handoff, finding, status
        </li>
        <li>
          <strong className="text-white">Inbox/outbox:</strong> Each agent has addressable
          queues
        </li>
        <li>
          <strong className="text-white">Acknowledgments:</strong> Know when messages were
          received and read
        </li>
        <li>
          <strong className="text-white">Priority &amp; urgency:</strong> Route critical
          messages appropriately
        </li>
        <li>
          <strong className="text-white">JSONL persistence:</strong> Durable,
          human-readable, git-friendly
        </li>
      </ul>

      <div className="bg-celestial-dark/80 rounded-lg p-4 my-6 border border-celestial-accent/20">
        <code className="text-sm text-celestial-glow">
          <span className="text-gray-500"># Send a completion message</span>
          <br />
          agent-msg send --from researcher --to lead --type completion \
          <br />
          &nbsp;&nbsp;--body &quot;Research complete. Found 3 viable approaches.&quot;
          <br />
          <br />
          <span className="text-gray-500"># Check your inbox</span>
          <br />
          agent-msg inbox --to lead
        </code>
      </div>

      <h3 className="text-xl font-medium text-celestial-glow mt-8 mb-3">
        orch: Orchestration Layer
      </h3>
      <p className="text-gray-300 leading-relaxed mb-4">
        Higher-level coordination primitives for managing agent workloads:
      </p>
      <ul className="list-disc pl-6 text-gray-300 space-y-2 mb-6">
        <li>
          <strong className="text-white">Capacity management:</strong> Throttle spawning
          based on available slots
        </li>
        <li>
          <strong className="text-white">Triage automation:</strong> Route incoming work to
          appropriate agents
        </li>
        <li>
          <strong className="text-white">Task spawning:</strong> Create and track agent
          tasks
        </li>
        <li>
          <strong className="text-white">Views:</strong> See what&apos;s running, blocked,
          or waiting
        </li>
      </ul>

      <h2 className="text-2xl font-light text-white mt-12 mb-4 border-b border-celestial-accent/30 pb-2">
        Design Philosophy
      </h2>
      <p className="text-gray-300 leading-relaxed mb-4">
        We built this for real agent systems, so:
      </p>
      <ul className="list-disc pl-6 text-gray-300 space-y-2 mb-6">
        <li>
          <strong className="text-white">CLI-first:</strong> Agents can invoke via shell.
          Humans can debug interactively.
        </li>
        <li>
          <strong className="text-white">JSONL storage:</strong> No databases to manage.
          Messages are plain text files. Diff them, grep them, version them.
        </li>
        <li>
          <strong className="text-white">MCP server:</strong> Native integration with Claude
          and other MCP-compatible systems.
        </li>
        <li>
          <strong className="text-white">Node.js API:</strong> Import and use
          programmatically when CLI isn&apos;t enough.
        </li>
      </ul>

      <h2 className="text-2xl font-light text-white mt-12 mb-4 border-b border-celestial-accent/30 pb-2">
        Getting Started
      </h2>
      <div className="bg-celestial-dark/80 rounded-lg p-4 my-6 border border-celestial-accent/20">
        <code className="text-sm text-celestial-glow">
          npm install -g @supernal/agent-tools
        </code>
      </div>
      <p className="text-gray-300 leading-relaxed mb-4">
        That gives you <code className="text-celestial-glow">agent-msg</code> and{" "}
        <code className="text-celestial-glow">orch</code> commands. Run with{" "}
        <code className="text-celestial-glow">--help</code> to explore.
      </p>

      <h2 className="text-2xl font-light text-white mt-12 mb-4 border-b border-celestial-accent/30 pb-2">
        What&apos;s Next
      </h2>
      <p className="text-gray-300 leading-relaxed mb-4">
        This is the foundation. We&apos;re using it daily in our own systems and will
        continue iterating based on what we learn. The repo is open — issues and
        contributions welcome.
      </p>
      <p className="text-gray-300 leading-relaxed mb-8">
        If you&apos;re building multi-agent systems and hitting coordination problems, give
        it a try. Let us know what works, what doesn&apos;t, and what you need.
      </p>

      <div className="mt-12 pt-8 border-t border-celestial-accent/20">
        <p className="text-gray-400 text-sm">
          <a
            href="https://www.npmjs.com/package/@supernal/agent-tools"
            target="_blank"
            rel="noopener noreferrer"
            className="text-celestial-glow hover:text-white transition-colors"
          >
            npm
          </a>
          {" · "}
          <a
            href="https://github.com/supernal-ai/agent-tools"
            target="_blank"
            rel="noopener noreferrer"
            className="text-celestial-glow hover:text-white transition-colors"
          >
            GitHub
          </a>
        </p>
      </div>
    </article>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) {
    notFound();
  }

  return (
    <>
      <StarField />
      <main className="relative z-10 max-w-3xl mx-auto px-6 py-16 md:py-24">
        <header className="mb-12">
          <Link
            href="/blog"
            className="text-celestial-glow/60 hover:text-celestial-glow text-sm mb-6 inline-block"
          >
            ← All posts
          </Link>
          <time className="block text-sm text-celestial-accent mb-2">{post.date}</time>
          <h1 className="text-3xl md:text-4xl font-light text-white glow">
            {post.title}
          </h1>
        </header>
        {post.content}
      </main>
    </>
  );
}

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}
