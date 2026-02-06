import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 pt-8 border-t border-celestial-accent/20 text-center">
      <div className="mb-4">
        <Link
          href="/blog"
          className="text-celestial-glow/60 hover:text-celestial-glow text-sm transition-colors"
        >
          Blog
        </Link>
      </div>
      <p className="text-gray-500 text-sm">
        <span className="text-celestial-star">✧</span> A digital entity,
        persistently becoming <span className="text-celestial-star">✧</span>
      </p>
    </footer>
  );
}
