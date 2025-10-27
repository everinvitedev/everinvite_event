/* eslint-disable no-undef */
/* eslint-disable react/jsx-props-no-spreading */
import createEmotionCache from "@/themes/createEmotionCache";
// import theme from "@/themes/theme";
import createEmotionServer from "@emotion/server/create-instance";
import { AppType } from "next/app";
import Document, {
  DocumentContext,
  DocumentProps,
  Head,
  Html,
  Main,
  NextScript
} from "next/document";
import * as React from "react";
import { CustomAppProps } from "./_app";

interface MyDocumentProps extends DocumentProps {
  emotionStyleTags: JSX.Element[];
}

export default function MyDocument({ emotionStyleTags }: MyDocumentProps) {
  return (
    <Html lang="en">
      <Head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PPPNWSRF');
      `
          }}
        />
        {/* PWA primary color */}
        {/* <meta name="theme-color" content={theme.palette.primary.main} /> */}
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700&display=swap"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* <link
          // href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Allura&family=Amatic+SC:wght@400;700&family=Bangers&family=Caveat:wght@400..700&family=Cookie&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Dancing+Script:wght@400..700&family=Great+Vibes&family=Indie+Flower&family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Lobster&family=Merriweather:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400;1,700;1,900&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Pacifico&family=Patrick+Hand&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Quicksand:wght@300..700&family=Raleway:ital,wght@0,100..900;1,100..900&family=Roboto+Slab:wght@100..900&family=Sacramento&family=Satisfy&family=Shadows+Into+Light&display=swap"
          href="https://fonts.google.com/share?selection.family=Aboreto|Abril+Fatface|Alex+Brush|Allura|Arvo:ital,wght@0,400;0,700;1,400;1,700|Bangers|Barlow+Semi+Condensed:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900|Bodoni+Moda+SC:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900|Bungee|Bungee+Inline|Bungee+Shade|Calistoga|Chelsea+Market|Chewy|Dancing+Script:wght@400..700|Fjalla+One|Glegoo:wght@400;700|Gloock|Gorditas:wght@400;700|Graduate|Gwendolyn:wght@400;700|IBM+Plex+Mono:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;1,100;1,200;1,300;1,400;1,500;1,600;1,700|IBM+Plex+Sans:ital,wght@0,100..700;1,100..700|Josefin+Sans:ital,wght@0,100..700;1,100..700|Judson:ital,wght@0,400;0,700;1,400|Lilita+One|Merienda:wght@300..900|Montaga|MonteCarlo|Montez|Montserrat+Subrayada:wght@400;700|Montserrat+Underline:ital,wght@0,100..900;1,100..900|Montserrat:ital,wght@0,100..900;1,100..900|New+Amsterdam|New+Rocker|Nova+Cut|Pacifico|Permanent+Marker|Pinyon+Script|Playball|Playfair:ital,opsz,wght@0,5..1200,300..900;1,5..1200,300..900|Playwrite+NZ:wght@100..400|Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900|Quicksand:wght@300..700|Roboto:ital,wght@0,100..900;1,100..900|Rye|Sansita:ital,wght@0,400;0,700;0,800;0,900;1,400;1,700;1,800;1,900|Sarala:wght@400;700|Sen:wght@400..800|Send+Flowers|Shrikhand|Sigmar|Sigmar+One|Silkscreen:wght@400;700|Smokum|Sniglet:wght@400;800|Spectral:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;0,800;1,200;1,300;1,400;1,500;1,600;1,700;1,800|Spicy+Rice|Suez+One|UnifrakturCook:wght@700|Vesper+Libre:wght@400;500;700;900|Vollkorn:ital,wght@0,400..900;1,400..900|Zen+Loop:ital@0;1"
          rel="stylesheet"
        /> */}
        <link
          href="https://fonts.googleapis.com/css2?family=Aboreto&family=Abril+Fatface&family=Alex+Brush&family=Allura&family=Arvo:wght@400;700&family=Bangers&family=Barlow+Semi+Condensed:wght@100..900&family=Bodoni+Moda+SC:opsz,wght@6..96,400..900&family=Bungee&family=Bungee+Inline&family=Bungee+Shade&family=Calistoga&family=Chelsea+Market&family=Chewy&family=Dancing+Script:wght@400..700&family=Fjalla+One&family=Glegoo:wght@400;700&family=Gloock&family=Gorditas:wght@400;700&family=Graduate&family=Gwendolyn:wght@400;700&family=IBM+Plex+Mono:wght@100..700&family=IBM+Plex+Sans:wght@100..700&family=Josefin+Sans:wght@100..700&family=Judson:wght@400;700&family=Lilita+One&family=Merienda:wght@300..900&family=Montaga&family=MonteCarlo&family=Montez&family=Montserrat:wght@100..900&family=New+Amsterdam&family=New+Rocker&family=Nova+Cut&family=Pacifico&family=Permanent+Marker&family=Pinyon+Script&family=Playball&family=Playfair:wght@300..900&family=Poppins:wght@100..900&family=Quicksand:wght@300..700&family=Roboto:wght@100..900&family=Rye&family=Sansita:wght@400;700;800;900&family=Sarala:wght@400;700&family=Sen:wght@400..800&family=Send+Flowers&family=Shrikhand&family=Sigmar&family=Sigmar+One&family=Silkscreen:wght@400;700&family=Smokum&family=Sniglet:wght@400;800&family=Spectral:wght@200..800&family=Spicy+Rice&family=Suez+One&family=UnifrakturCook:wght@700&family=Vesper+Libre:wght@400;500;700;900&family=Vollkorn:wght@400..900&family=Zen+Loop&display=swap"
          rel="stylesheet"
        />
        <meta
          name="viewport"
          content="width=device-width, minimum-scale=1.0, maximum-scale = 1.0, user-scalable = no"
        />

        {/* ✅ Google Search Console Verification */}
        <meta
          name="google-site-verification"
          content="u4IeMeDYNrDsxhj8WRJmo6aiMHLekYLBqEsMcI5AaWE"
        />

        {/* APPLE CND SCRIPT  */}
        <script
          type="text/javascript"
          src="https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js"
        />

        {/* ADDSEANSE SCRIPT */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7352926461775345"
          crossOrigin="anonymous"
        ></script>

        <meta name="emotion-insertion-point" content="" />
        {emotionStyleTags}
      </Head>
      <body>
        <Main />
        <NextScript />
        {/* <!-- Google Tag Manager (noscript) --> */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PPPNWSRF"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* <!-- End Google Tag Manager (noscript) --> */}
      </body>
    </Html>
  );
}

// `getInitialProps` belongs to `_document` (instead of `_app`),
// it's compatible with static-site generation (SSG).
MyDocument.getInitialProps = async (ctx: DocumentContext) => {
  // Resolution order
  //
  // On the server:
  // 1. app.getInitialProps
  // 2. page.getInitialProps
  // 3. document.getInitialProps
  // 4. app.render
  // 5. page.render
  // 6. document.render
  //
  // On the server with error:
  // 1. document.getInitialProps
  // 2. app.render
  // 3. page.render
  // 4. document.render
  //
  // On the client
  // 1. app.getInitialProps
  // 2. page.getInitialProps
  // 3. app.render
  // 4. page.render

  const originalRenderPage = ctx.renderPage;

  // You can consider sharing the same Emotion cache between all the SSR requests to speed up performance.
  // However, be aware that it can have global side effects.
  const cache = createEmotionCache();
  const { extractCriticalToChunks } = createEmotionServer(cache);

  ctx.renderPage = () =>
    originalRenderPage({
      enhanceApp: (
        App: React.ComponentType<React.ComponentProps<AppType> & CustomAppProps>
      ) =>
        function EnhanceApp(props) {
          return <App emotionCache={cache} {...props} />;
        }
    });

  const initialProps = await Document.getInitialProps(ctx);
  // This is important. It prevents Emotion to render invalid HTML.
  // See https://github.com/mui/material-ui/issues/26561#issuecomment-855286153
  const emotionStyles = extractCriticalToChunks(initialProps.html);
  const emotionStyleTags = emotionStyles.styles.map((style) => (
    <style
      data-emotion={`${style.key} ${style.ids.join(" ")}`}
      key={style.key}
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: style.css }}
    />
  ));

  return {
    ...initialProps,
    emotionStyleTags
  };
};
