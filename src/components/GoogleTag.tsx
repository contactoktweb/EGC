/**
 * Etiqueta de Google (contenedor GTM-TF47PN33, "All tags"): incluye Google Ads y las demás
 * etiquetas que se configuren en Google. Google pide una sola etiqueta por página, pegada
 * justo después de <head>: por eso va como <script> normal en el <head> del layout (sale en el
 * HTML inicial y el verificador de Google la detecta). Se puede cambiar con NEXT_PUBLIC_GOOGLE_TAG_ID.
 */
export const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID || "GTM-TF47PN33";

export function GoogleTag() {
  if (!GOOGLE_TAG_ID) return null;
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
        }}
      />
    </>
  );
}
