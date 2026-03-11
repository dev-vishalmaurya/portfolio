import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, subject, message } = body;

        if (!name || !email || !subject || !message) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // --- PRODUCTION READY INTEGRATION (Uncomment when you have a Resend API Key) ---
        /*
        const { Resend } = await import('resend');
        const resend = new Resend(process.env.RESEND_API_KEY);
        
        await resend.emails.send({
          from: 'Portfolio <onboarding@resend.dev>',
          to: ['vishalmaurya2865208@gmail.com'],
          subject: `[PORTFOLIO CONTACT] ${subject}`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
              <h2 style="color: #6d28d9;">New Message from ${name}</h2>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Subject:</strong> ${subject}</p>
              <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
              <p style="white-space: pre-wrap;">${message}</p>
            </div>
          `,
        });
        */

        // SIMULATION MODE
        console.log('--- CONTACT FORM SUBMISSION ---');
        console.log('To: vishalmaurya2865208@gmail.com');
        console.log('From:', name, `(${email})`);
        console.log('Subject:', subject);
        console.log('Message:', message);
        console.log('-------------------------------');

        // Artificial delay for premium feel
        await new Promise((resolve) => setTimeout(resolve, 1500));

        return NextResponse.json({
            success: true,
            message: 'Email sent successfully (Simulated)',
            timestamp: new Date().toISOString()
        }, { status: 200 });

    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json({
            error: 'Intenal Server Error',
            details: error instanceof Error ? error.message : 'Unknown'
        }, { status: 500 });
    }
}
