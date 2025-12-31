import { setCookie } from 'nookies'

import {
  COOKIE_CONFIG,
  COOKIE_EXPIRY,
  COOKIE_OPTIONS,
} from '@/app/_config/cookies'

async function signIn({ username }: { username: string }) {
  return setCookie(null, COOKIE_CONFIG.USERNAME, username, {
    ...COOKIE_OPTIONS,
    maxAge: COOKIE_EXPIRY.USERNAME,
  })
}

export const userService = {
  signIn,
}
