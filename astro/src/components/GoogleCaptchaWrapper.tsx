import type { ReactNode } from 'react';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';

interface GoogleCaptchaWrapperProps {
  children: ReactNode;
  siteKey: string;
}

export function GoogleCaptchaWrapper({
  children,
  siteKey,
}: GoogleCaptchaWrapperProps) {
  if (!siteKey) {
    console.warn('reCAPTCHA site key is not configured.');
    return <>{children}</>;
  }

  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={siteKey}
      scriptProps={{
        async: true,
        defer: true,
        appendTo: 'head',
      }}
    >
      {children}
    </GoogleReCaptchaProvider>
  );
}
