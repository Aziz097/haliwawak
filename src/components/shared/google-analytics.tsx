import { Suspense } from 'react';
import Script from 'next/script';
import GaSpaTracker from '@/components/shared/ga-spa-tracker';

export default function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  // Render GTM if provided
  const renderGtm = gtmId && gtmId !== 'GTM-XXXXXXX';
  // Render GA4 direct if provided
  const renderGa = gaId && gaId !== 'G-XXXXXXXXXX';

  if (!renderGtm && !renderGa) {
    return null;
  }

  return (
    <>
      {/* Google Tag Manager (GTM) Container */}
      {renderGtm && (
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `,
          }}
        />
      )}

      {/* Google Analytics 4 (gtag.js) Direct */}
      {renderGa && (
        <>
          <Script
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          />
          <Script
            id="google-analytics-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `,
            }}
          />
        </>
      )}

      <Suspense fallback={null}>
        <GaSpaTracker gaId={renderGa ? gaId : undefined} hasGtm={Boolean(renderGtm)} />
      </Suspense>
    </>
  );
}
