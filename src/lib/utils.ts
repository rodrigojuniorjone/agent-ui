import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const truncateText = (text: string, limit: number) => {
  if (text) {
    return text.length > limit ? `${text.slice(0, limit)}..` : text
  }
  return ''
}

export const isValidUrl = (url: string): boolean => {
  try {
    const trimmed = url.trim()
    if (!trimmed) return false
    const parsed = new URL(
      trimmed.startsWith('http') ? trimmed : `https://${trimmed}`
    )
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

/** Normalizes endpoint to origin only (e.g. https://mvp-agno.onrender.com). Fixes doubled URLs. */
export const normalizeEndpointUrl = (url: string): string => {
  try {
    const trimmed = url.trim()
    if (!trimmed) return ''
    const withScheme =
      trimmed.startsWith('http://') || trimmed.startsWith('https://')
        ? trimmed
        : `https://${trimmed}`
    const parsed = new URL(withScheme)
    return parsed.origin
  } catch {
    return url.replace(/\/$/, '').trim()
  }
}

export const getJsonMarkdown = (content: object = {}) => {
  let jsonBlock = ''
  try {
    jsonBlock = `\`\`\`json\n${JSON.stringify(content, null, 2)}\n\`\`\``
  } catch {
    jsonBlock = `\`\`\`\n${String(content)}\n\`\`\``
  }

  return jsonBlock
}
