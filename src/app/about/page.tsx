// app/about/page.tsx

import Link from "next/link";

export default function About() {
  return (
    <main style={{ padding: 24 }}>
      <h1>About</h1>
      <p style={{ marginTop: 12 }}>
        이 프로젝트는 Next.js + TypeScript로 구성되었습니다. 이후 Git으로 버전 관리합니다.
      </p>
     <Link href="/">홈으로</Link>
    </main>
  );
}
