import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

interface InquiryPayload {
  name?: unknown;
  organization?: unknown;
  email?: unknown;
  phone?: unknown;
  division?: unknown;
  focus?: unknown;
  message?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d\s()-]{7,20}$/;

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function cleanSecret(value: string | undefined): string {
  if (!value) return '';
  return value.trim().replace(/^['"]+|['"]+$/g, '').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as InquiryPayload;

    const name = typeof body.name === 'string' ? sanitizeHeaderValue(body.name) : '';
    const organization =
      typeof body.organization === 'string'
        ? sanitizeHeaderValue(body.organization)
        : '';
    const email = typeof body.email === 'string' ? sanitizeHeaderValue(body.email) : '';
    const phone = typeof body.phone === 'string' ? sanitizeHeaderValue(body.phone) : '';
    const division =
      typeof body.division === 'string' ? sanitizeHeaderValue(body.division) : '';
    const focus =
      typeof body.focus === 'string'
        ? sanitizeHeaderValue(body.focus)
        : 'General Consultation';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: 'Please enter your full name (2 to 100 characters).' },
        { status: 400 }
      );
    }

    if (organization.length < 2 || organization.length > 140) {
      return NextResponse.json(
        { error: 'Please enter your business or school name.' },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!PHONE_RE.test(phone)) {
      return NextResponse.json(
        { error: 'Please enter a valid phone or WhatsApp number.' },
        { status: 400 }
      );
    }

    if (
      division !== 'Business Software & AI' &&
      division !== 'School AI & Robotics Lab'
    ) {
      return NextResponse.json(
        { error: 'Please select a service division.' },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 2000) {
      return NextResponse.json(
        {
          error:
            'Please include a brief description of your requirements (at least 10 characters).',
        },
        { status: 400 }
      );
    }

    const smtpUser = cleanSecret(process.env.SMTP_USER);
    const smtpPass = cleanSecret(process.env.SMTP_PASS).replace(/\s+/g, '');
    const toEmail =
      cleanSecret(process.env.INQUIRY_TO_EMAIL) ||
      'info.tejasforttech@gmail.com';

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          error:
            'Missing SMTP_USER or SMTP_PASS in server Secrets. Please check both Secrets are saved and restart the server.',
        },
        { status: 503 }
      );
    }

    if (!EMAIL_RE.test(smtpUser)) {
      return NextResponse.json(
        {
          error:
            'SMTP_USER must be your full Gmail address (for example, info.tejasforttech@gmail.com). Please update SMTP_USER in Secrets.',
        },
        { status: 500 }
      );
    }

    if (!EMAIL_RE.test(toEmail)) {
      return NextResponse.json(
        {
          error:
            'INQUIRY_TO_EMAIL must be a valid email address (for example, info.tejasforttech@gmail.com).',
        },
        { status: 500 }
      );
    }

    const referenceId = `TFT-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const textBody = [
      `New Inquiry Received (${referenceId})`,
      `Division: ${division}`,
      `Program / Industry: ${focus}`,
      `Name: ${name}`,
      `Business / School: ${organization}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone}`,
      '',
      'Message:',
      message,
    ].join('\n');

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #111111; max-width: 620px; line-height: 1.6;">
        <h2 style="margin-bottom: 4px; color: #111111;">New Inquiry | Tejas Fort Tech</h2>
        <p style="margin-top: 0; color: #c6410e; font-weight: 600;">Reference: ${escapeHtml(referenceId)}</p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px;">
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e5e7; color: #52525b;"><strong>Division</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e5e7;">${escapeHtml(division)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e5e7; color: #52525b;"><strong>Focus</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e5e7;">${escapeHtml(focus)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e5e7; color: #52525b;"><strong>Name</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e5e7;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e5e7; color: #52525b;"><strong>Organization</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e5e7;">${escapeHtml(organization)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e5e7; color: #52525b;"><strong>Email</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e5e7;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e5e5e7; color: #52525b;"><strong>Phone / WhatsApp</strong></td><td style="padding: 8px; border-bottom: 1px solid #e5e5e7;">${escapeHtml(phone)}</td></tr>
        </table>
        <div style="background: #f5f5f6; padding: 14px 16px; border-radius: 10px; font-size: 14px; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `;

    const mailOptions = {
      from: `"Tejas Fort Tech Website" <${smtpUser}>`,
      to: toEmail,
      replyTo: email,
      subject: `[Tejas Fort Tech] ${division}: ${organization} (${referenceId})`,
      text: textBody,
      html: htmlBody,
    };

    try {
      const transporter465 = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: { user: smtpUser, pass: smtpPass },
        connectionTimeout: 8000,
      });
      await transporter465.sendMail(mailOptions);
    } catch (primaryErr) {
      const errObj = primaryErr as { code?: string; responseCode?: number };
      if (
        errObj?.code === 'EAUTH' ||
        errObj?.code === 'EENVELOPE' ||
        errObj?.responseCode === 535
      ) {
        throw primaryErr;
      }
      const transporter587 = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: { user: smtpUser, pass: smtpPass },
        connectionTimeout: 8000,
      });
      await transporter587.sendMail(mailOptions);
    }

    return NextResponse.json({
      success: true,
      referenceId,
      receivedAt: new Date().toISOString(),
      summary: {
        name,
        organization,
        division,
        focus,
      },
    });
  } catch (err) {
    const smtpErr = err as {
      code?: string;
      command?: string;
      response?: string;
      responseCode?: number;
      message?: string;
    };
    console.error(
      'Inquiry email send failed:',
      smtpErr?.code,
      smtpErr?.command,
      smtpErr?.responseCode,
      smtpErr?.message
    );

    if (smtpErr?.code === 'EAUTH' || smtpErr?.responseCode === 535) {
      return NextResponse.json(
        {
          error:
            'Gmail rejected the App Password (535). Please verify SMTP_USER is the exact Gmail address where the 16-character App Password was generated, and re-check SMTP_PASS.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        error: `Email delivery failed (${smtpErr?.code || 'SMTP_ERROR'}${
          smtpErr?.command ? ` at ${smtpErr.command}` : ''
        }: ${smtpErr?.message || 'check SMTP configuration'}).`,
      },
      { status: 500 }
    );
  }
}
