import Script from "next/script";

/**
 * Etiqueta de Google (gtag.js) para Google Ads: mide visitas y conversiones de los anuncios.
 * ID de la cuenta de Google Ads: AW-18544819280 (se puede cambiar con NEXT_PUBLIC_GOOGLE_ADS_ID).
 * Se carga en todas las páginas desde el layout, después de que la página es interactiva.
 */
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18544819280";

export function GoogleTag() {
  if (!GOOGLE_ADS_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} strategy="afterInteractive" />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');`}
      </Script>
    </>
  );
}
