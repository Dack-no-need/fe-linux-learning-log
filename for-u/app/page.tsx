export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7efdf] flex items-center justify-center px-4">

      <div className="w-full max-w-sm rounded-3xl bg-[#fffaf0] p-6 shadow">

        <h1 className="text-4xl font-bold text-[#3b2f2a]">
          For U
        </h1>

        <p className="text-sm text-[#8a7668]">
          AI語学友達アプリ
        </p>

        <div className="mt-6 rounded-2xl bg-[#f3e6d3] p-4">

          <p className="font-bold">
            🥹 小悠
          </p>

          <p className="mt-2">
            おっ、やっほ〜👀
            <br />
            今日はどうだった？
          </p>

        </div>
        <a
  href="/chat"
  className="mt-6 block w-full rounded-2xl bg-[#8b5e3c] p-4 text-center text-white"
>
  雑談する
</a>
        <div className="mt-6 rounded-2xl bg-[#faf3e8] p-4">

          <p className="font-bold">
            For Uが覚えてること
          </p>

          <ul className="mt-2 text-sm">
            <li>🌱 HSK5を目指してる</li>
            <li>🌱 量詞が少し苦手</li>
          </ul>

        </div>

      </div>

    </main>
  );
}