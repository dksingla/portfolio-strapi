'use client';

import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import { ReactNode } from 'react';

interface GoogleCaptchaWrapperProps {
  children: ReactNode;
}

export function GoogleCaptchaWrapper({ children }: GoogleCaptchaWrapperProps) {
    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

    // If no site key, render children without reCAPTCHA
    if (!siteKey) {
        console.warn('reCAPTCHA site key is not configured. reCAPTCHA will be disabled.');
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