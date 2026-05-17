
export async function createResendClient() {
  const { Resend } = await import('resend')
  return new Resend(process.env.RESEND_API_KEY || '')
}
