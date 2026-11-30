// サーバーコンポーネントとして SSG のビルド時に描画し、測定IDを静的HTMLへ埋め込む
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function GA4() {
  if (!GA_MEASUREMENT_ID) return null;
  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      ></script>
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: ビルド時の環境変数のみを埋め込む固定のGAスニペット
        dangerouslySetInnerHTML={{
          __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${GA_MEASUREMENT_ID}');
`,
        }}
      ></script>
    </>
  );
}
