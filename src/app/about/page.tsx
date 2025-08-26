import Link from "next/link";

export default function Home() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-extrabold tracking-tight">Hello Next.js + Tailwind 🎯</h1>
      <p className="text-sm opacity-80">App Router · TypeScript · Tailwind 기본 세팅</p>
      <Link href="/about" className="inline-block rounded-md px-4 py-2 border">
        About 보러가기
      </Link>
    </section>
  );
}
