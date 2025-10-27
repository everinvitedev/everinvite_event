import Head from "next/head";

type TPageSeoHandlerProps = {
  seoData: any;
};

const PageSeoHandler: React.FC<TPageSeoHandlerProps> = ({ seoData }) => {
  console.log("SEO=====================>", seoData);
  const {
    seo_canonical_url,
    seo_meta_description,
    seo_meta_keyword,
    seo_meta_title,
    seo_og_description,
    seo_og_graph_image,
    seo_og_title,
    seo_page_name,
    seo_page_url,
    seo_robots_meta_tag
  } = seoData || {};

  return (
    <Head>
      {/* Primary Meta Tags */}
      {seo_page_name && <title>{seo_page_name}</title>}
      {seo_meta_title && <meta name="title" content={seo_meta_title} />}
      {seo_meta_description && (
        <meta name="description" content={seo_meta_description} />
      )}
      {seo_meta_keyword && <meta name="keywords" content={seo_meta_keyword} />}
      {/* <meta name="author" content="Your Name or Company" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" /> */}

      {/* Canonical */}
      {seo_canonical_url && <link rel="canonical" href={seo_canonical_url} />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      {seo_page_url && <meta property="og:url" content={seo_page_url} />}
      {seo_og_title && <meta property="og:title" content={seo_og_title} />}
      {seo_og_description && (
        <meta property="og:description" content={seo_og_description} />
      )}
      {seo_og_graph_image && <meta property="og:image" content={seo_og_graph_image} />}
      {/* <meta property="og:site_name" content="Site Name" />
      <meta property="og:locale" content="en_US" /> */}

      {/* Twitter */}
      {/* <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:url"
        content="https://www.yourdomain.com/current-page"
      />
      <meta name="twitter:title" content="Page Title | Site Name" />
      <meta
        name="twitter:description"
        content="Your page description goes here."
      />
      <meta
        name="twitter:image"
        content="https://www.yourdomain.com/images/og-image.jpg"
      />
      <meta name="twitter:creator" content="@YourTwitterHandle" /> */}

      {/* Favicon */}
      {/* <link rel="icon" href="/favicon.ico" />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/apple-touch-icon.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/favicon-32x32.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/favicon-16x16.png"
      /> */}

      {/* Robots */}
      {seo_robots_meta_tag && <meta name="robots" content={seo_robots_meta_tag} />}
      {/* <meta name="googlebot" content="index, follow" /> */}
    </Head>
  );
};

export default PageSeoHandler;
