
export function sanitizeChatMessage(message: string) {
  return message.replace(/https?:\/\/[\S]+/gi, '').replace(/\+?\d{7,}/g, '')
}
