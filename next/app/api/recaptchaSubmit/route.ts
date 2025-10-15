import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const secretKey = process.env.RECAPTCHA_SECRET_KEY;
        
        if (!secretKey) {
            return NextResponse.json(
                { success: false, error: 'reCAPTCHA secret key not configured' },
                { status: 500 }
            );
        }

        const { token } = await request.json();

        if (!token) {
            return NextResponse.json(
                { success: false, error: 'reCAPTCHA token is required' },
                { status: 400 }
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
            return NextResponse.json({ 
                success: true, 
                score: verificationData.score 
            });
        } else {
            return NextResponse.json({ 
                success: false, 
                error: 'reCAPTCHA verification failed',
                score: verificationData.score || 0,
                errors: verificationData['error-codes'] || []
            }, { status: 400 });
        }

    } catch (error) {
        console.error('reCAPTCHA verification error:', error);
        return NextResponse.json(
            { success: false, error: 'Internal server error' },
            { status: 500 }
        );
    }
}