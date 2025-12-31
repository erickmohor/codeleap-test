export const COOKIE_CONFIG = {
  USERNAME: 'codeLeap.username',
}

export const COOKIE_OPTIONS = {
  maxAge: 30 * 24 * 60 * 60, // 30 days in seconds
  path: '/',
  secure: process.env.NODE_ENV === 'production',
  httpOnly: false,
  sameSite: 'lax' as const,
}

export const COOKIE_EXPIRY = {
  USERNAME: 30 * 60 * 60 * 60, // 30 days in seconds
}
