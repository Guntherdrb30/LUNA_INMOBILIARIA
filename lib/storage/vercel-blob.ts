
export async function uploadToVercelBlob(file: Blob, fileName: string) {
  return { url: `https://blob.vercel-storage.com/${fileName}` }
}
