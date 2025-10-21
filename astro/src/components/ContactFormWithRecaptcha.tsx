import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';

import { ContactFormClient } from './ContactFormClient';

interface ContactFormWithRecaptchaProps {
  siteKey: string;
  apiUrl: string;
}

export function ContactFormWithRecaptcha({
  siteKey,
  apiUrl,
}: ContactFormWithRecaptchaProps) {
  if (!siteKey) {
    console.warn('reCAPTCHA site key is not configured.');
    return <ContactFormClient apiUrl={apiUrl} />;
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
      <ContactFormClient apiUrl={apiUrl} />
    </GoogleReCaptchaProvider>
  );
}
