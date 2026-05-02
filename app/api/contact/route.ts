import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import InquiryNotification from '@/emails/InquiryNotification';
import AutoReply from '@/emails/AutoReply';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // 1. Notify yourself
    const notify = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: process.env.CONTACT_EMAIL!,
      replyTo: email,
      subject: `Portfolio inquiry from ${name}`,
      react: InquiryNotification({ name, email, message }),
    });

    if (notify.error) {
      console.error('Notify failed:', notify.error);
      return NextResponse.json(
        { error: notify.error.message },
        { status: 500 }
      );
    }

    // 2. Auto-reply to the sender
    const reply = await resend.emails.send({
      from: 'Chalindu Hiran <onboarding@resend.dev>',
      to: email,
      subject: 'Thanks for reaching out!',
      react: AutoReply({ name }),
    });

    if (reply.error) {
      console.error('Auto-reply failed:', reply.error);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
