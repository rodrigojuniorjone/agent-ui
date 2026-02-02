import { normalizeEndpointUrl } from './utils'

export const constructEndpointUrl = (
  value: string | null | undefined
): string => {
  if (!value) return ''

  const decoded = decodeURIComponent(value)

  if (decoded.startsWith('http://') || decoded.startsWith('https://')) {
    return normalizeEndpointUrl(decoded)
  }

  // Check if the endpoint is localhost or an IP address
  if (
    decoded.startsWith('localhost') ||
    /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(decoded)
  ) {
    return normalizeEndpointUrl(`http://${decoded}`)
  }

  return normalizeEndpointUrl(`https://${decoded}`)
}
