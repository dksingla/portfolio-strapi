import type { APIRoute } from 'astro';

export const prerender = false; // Make this route dynamic

export const POST: APIRoute = async ({ request }) => {
  try {
    const secretKey = import.meta.env.RECAPTCHA_SECRET_KEY;

    if (!secretKey) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'reCAPTCHA secret key not configured',
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { token } = await request.json();

    if (!token) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'reCAPTCHA token is required',
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Verify reCAPTCHA token
    const verificationResponse = await fetch(
      'https://www.google.com/recaptcha/api/siteverify',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `secret=${secretKey}&response=${token}`,
      }
    );

    const verificationData = await verificationResponse.json();

    // Check if verification was successful and score is acceptable
    if (verificationData.success && verificationData.score >= 0.5) {
      return new Response(
        JSON.stringify({ success: true, score: verificationData.score }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    } else {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'reCAPTCHA verification failed',
          score: verificationData.score || 0,
          errors: verificationData['error-codes'] || [],
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }
  } catch (error) {
    console.error('reCAPTCHA verification error:', error);
    return new Response(
      JSON.stringify({ success: false, error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
