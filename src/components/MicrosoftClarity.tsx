"use client";

import Script from "next/script";

/**
 * Loads Microsoft Clarity analytics when NEXT_PUBLIC_CLARITY_ID is configured.
 * Renders nothing if no project ID is set (prevents errors in local/unconfigured environments).
 */
export function MicrosoftClarity() {
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();

  if (!clarityId || !/^[a-zA-Z0-9]+$/.test(clarityId)) {
    return null;
  }

  return (
    <Script
      id="microsoft-clarity"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${clarityId}");
        `,
      }}
    />
  );
}
