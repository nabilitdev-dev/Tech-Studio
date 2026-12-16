import nodemailer from 'nodemailer';
import { getSecret } from 'astro:env/server';
import { isPackage, packages } from './packages';

export interface InquiryValues { name: string; email: string; idea: string; paket: string }
export function readInquiry(data: FormData): InquiryValues {
  function field(key: string) {
    const value = data.get(key);
    return typeof value === 'string' ? value.trim() : '';
  }
  return { name: field('name'), email: field('email'), idea: field('idee'), paket: field('paket') };
}

export function validInquiry({ name, email, idea, paket }: InquiryValues) {
  return name.length > 0 && name.length <= 100 && !/[\r\n]/.test(name)
    && email.length <= 254 && /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/.test(email)
    && idea.length > 0 && idea.length <= 5000 && (!paket || isPackage(paket));
}

export async function sendInquiry(values: InquiryValues) {
  const host = getSecret('SMTP_HOST');
  const from = getSecret('CONTACT_FROM');
  const to = getSecret('CONTACT_TO');
  if (!host || !from || !to) throw new Error('Mail service is unconfigured');
  const user = getSecret('SMTP_USER');
  const secure = getSecret('SMTP_SECURE') === 'true';
  const client = nodemailer.createTransport({
    host, port: Number(getSecret('SMTP_PORT') || (secure ? 465 : 587)),
    secure, requireTLS: !!user && !secure,
    auth: user ? { user, pass: getSecret('SMTP_PASS') } : undefined,
    connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000
  });
  const selected = packages.find(p => p.id === values.paket)?.name ?? 'Noch offen';
  const result = await client.sendMail({
    from, to, replyTo: {name: values.name, address: values.email},
    subject: 'Projektanfrage · ' + selected,
    text: ['Name: ' + values.name, 'E-Mail: ' + values.email, 'Paket: ' + selected, '', values.idea].join('\n')
  });
  if (!result.accepted.length) throw new Error('Mail was not accepted');
}

