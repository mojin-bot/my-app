// app/page.tsx
export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <h1 style={{ margin: 0 }}>Total Sunglass — Dev Start 🎉</h1>
      <p style={{ marginTop: 12 }}>
        Next.js 개발 환경이 정상 작동합니다. 이 문구가 보이면 성공!
      </p>
      <a
        href="/about"
        style={{
          display: 'inline-block',
          marginTop: 16,
          padding: '10px 14px',
          border: '1px solid #ddd',
          borderRadius: 8,
          textDecoration: 'none'
        }}
      >
        About 페이지로 이동
      </a>
    </main>
  );
}
