// This is a Next.js API route — runs on SERVER

import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  const { name, email, message } = await request.json();

  // Validation
  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "All fields are required" },
      { status: 400 }
    );
  }

  try {
    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "alishabanka@gmail.com",        // ← you receive here
      replyTo: email,                      // ← reply goes to sender
      subject: `New Portfolio Message from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          
          <div style="background: #2563eb; padding: 24px; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 20px;">
              📬 New Message from Your Portfolio
            </h1>
          </div>

          <div style="background: #f9fafb; padding: 24px; border: 1px solid #e5e7eb; border-radius: 0 0 8px 8px;">
            
            <div style="margin-bottom: 16px;">
              <p style="color: #6b7280; font-size: 12px; margin: 0 0 4px 0; text-transform: uppercase;">Name</p>
              <p style="color: #111827; font-size: 16px; font-weight: 600; margin: 0;">${name}</p>
            </div>

            <div style="margin-bottom: 16px;">
              <p style="color: #6b7280; font-size: 12px; margin: 0 0 4px 0; text-transform: uppercase;">Email</p>
              <p style="color: #2563eb; font-size: 16px; margin: 0;">${email}</p>
            </div>

            <div style="margin-bottom: 24px;">
              <p style="color: #6b7280; font-size: 12px; margin: 0 0 4px 0; text-transform: uppercase;">Message</p>
              <p style="color: #374151; font-size: 15px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
            </div>

            <a href="mailto:${email}"
              style="background: #2563eb; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600; display: inline-block;">
              Reply to ${name}
            </a>

          </div>

          <p style="color: #9ca3af; font-size: 12px; text-align: center; margin-top: 16px;">
            Sent from your portfolio contact form
          </p>

        </div>
      `,
    });

    return NextResponse.json(
      { success: true, message: "Email sent!" },
      { status: 200 }
    );

  } catch (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}