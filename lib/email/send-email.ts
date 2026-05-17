
import { createResendClient } from '@/lib/email/resend'

export async function sendEmail(to: string, subject: string, html: string) {
  const resend = await createResendClient()
  return resend.emails.send({
    from: process.env.EMAIL_FROM || 'LUNA <noreply@luna.com>',
    to,
    subject,
    html
  })
}
