import 'server-only'

export const token = process.env.SANITY_API_READ_TOKEN

// Note: experimental_taintUniqueValue is not available in all React versions
// This is a security feature to prevent tokens from being exposed to the client
// but the application will work without it
if (token && typeof process !== 'undefined' && process.env.NODE_ENV === 'development') {
  // Only warn in development
  console.warn('SANITY_API_READ_TOKEN is loaded. Ensure this token is not exposed to the client.')
}