"use server";

import { headers } from "next/headers";
import { resend } from "@/lib/resend";
import { contactSchema, ContactInput } from "@/lib/validation/contact";

export interface ContactResponse {
  success: boolean;
  message: string;
}

// Memory cache for basic rate limiting: IP -> Array of timestamps
const rateLimitMap = new Map<string, number[]>();

export async function submitContactForm(data: ContactInput): Promise<ContactResponse> {
  try {
    // 1. Honeypot check for spambots
    if (data.honeypot) {
      // Return a fake success response to trick the bot without executing mail sends
      console.warn("Honeypot triggered, silent success resolved.");
      return {
        success: true,
        message: "Message transmitted successfully!",
      };
    }

    // 2. Validate input fields using Zod
    const validationResult = contactSchema.safeParse(data);
    if (!validationResult.success) {
      return {
        success: false,
        message: validationResult.error.issues[0]?.message || "Invalid input fields.",
      };
    }

    const { name, email, subject, message } = validationResult.data;

    // 3. Basic IP rate limiting using Next.js 15 async headers
    const headerList = await headers();
    const ip = headerList.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
    
    const now = Date.now();
    const WINDOW_MS = 5 * 60 * 1000; // 5 minutes sliding window
    const MAX_SUBMISSIONS = 3; // Maximum of 3 submissions per IP in 5 minutes

    const clientSubmissions = rateLimitMap.get(ip) || [];
    const activeSubmissions = clientSubmissions.filter((t) => now - t < WINDOW_MS);

    if (activeSubmissions.length >= MAX_SUBMISSIONS) {
      return {
        success: false,
        message: "Too many contact submissions from your IP. Please try again in a few minutes.",
      };
    }

    // Record submission timestamp
    activeSubmissions.push(now);
    rateLimitMap.set(ip, activeSubmissions);

    // 4. Trigger Resend Email Delivery
    const timestamp = new Date().toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
      hour12: true,
    });

    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>New Portfolio Message</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background-color: #000; color: #f4f4f5; margin: 0; padding: 20px; }
          .card { max-width: 600px; margin: 0 auto; background-color: #09090b; border: 1px solid #27272a; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5); }
          .header { background: linear-gradient(135deg, #8b5cf6, #6366f1); padding: 24px; text-align: center; }
          .header h2 { color: #ffffff; margin: 0; font-size: 20px; letter-spacing: -0.025em; }
          .body { padding: 24px; }
          .field { margin-bottom: 20px; }
          .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; font-family: monospace; color: #71717a; margin-bottom: 6px; }
          .value { font-size: 14px; color: #fafafa; word-break: break-word; }
          .value-message { font-size: 14px; color: #e4e4e7; background-color: #18181b; padding: 16px; border-radius: 8px; border: 1px solid #27272a; white-space: pre-wrap; font-family: inherit; margin-top: 6px; }
          .footer { padding: 16px; text-align: center; font-size: 11px; color: #52525b; border-top: 1px solid #18181b; background-color: #040405; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <h2>New Message from Portfolio</h2>
          </div>
          <div class="body">
            <div class="field">
              <div class="label">Sender Name</div>
              <div class="value"><strong>${name}</strong></div>
            </div>
            <div class="field">
              <div class="label">Sender Email</div>
              <div class="value">${email}</div>
            </div>
            <div class="field">
              <div class="label">Subject</div>
              <div class="value">${subject}</div>
            </div>
            <div class="field">
              <div class="label">Received At</div>
              <div class="value">${timestamp}</div>
            </div>
            <div class="field">
              <div class="label">Message Content</div>
              <div class="value-message">${message}</div>
            </div>
          </div>
          <div class="footer">
            Automated transmission from Preet Sagar's Personal Portfolio.
          </div>
        </div>
      </body>
      </html>
    `;

    // Note: onboarding@resend.dev is the default sandbox sender for Resend
    const response = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "preetsagar1002@gmail.com",
      replyTo: email,
      subject: `[Portfolio Contact] ${subject}`,
      html: emailHtml,
    });

    if (response.error) {
      console.error("Resend delivery failed:", response.error);
      return {
        success: false,
        message: `Failed to deliver email: ${response.error.message}`,
      };
    }

    return {
      success: true,
      message: "Your message has been delivered successfully! Confetti is firing...",
    };
  } catch (error) {
    const err = error as Error;
    console.error("Server action submission error:", err);
    return {
      success: false,
      message: err.message || "An unexpected error occurred. Please try again.",
    };
  }
}
