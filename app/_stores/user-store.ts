import { create } from 'zustand'

import {
  COOKIE_CONFIG,
  COOKIE_EXPIRY,
  COOKIE_OPTIONS,
} from '../_config/cookies'
import { deleteCookie, getCookie, setCookie } from '../_lib/cookies'
import { userService } from '../_services/user/userService'

interface UserStoreProps {
  username: string | null
  setUsername: (username: string) => void
  loadFromCookies: () => void
  signIn: ({ username }: { username: string }) => Promise<void>
  signOut: () => void
}

const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.hostname.endsWith('.localhost'))

const COOKIE_DOMAIN = isLocalhost
  ? undefined
  : `.${process.env.NEXT_PUBLIC_API_DOMAIN}`

export const useUserStore = create<UserStoreProps>((set) => {
  return {
    username: null,
    setUsername: (username: string | null) => {
      setCookie(COOKIE_CONFIG.USERNAME, username || '', {
        maxAge: 30 * 24 * 60 * 60, // 30 days in seconds
        path: '/',
        domain: COOKIE_DOMAIN,
      })

      set({ username })
    },
    loadFromCookies: () => {
      const username = getCookie(COOKIE_CONFIG.USERNAME)

      if (username) {
        set({ username })
      }
    },
    signIn: async ({ username }: { username: string }) => {
      const { username: signedInUsername } = await userService.signIn({
        username: username.trim(),
      })

      setCookie(COOKIE_CONFIG.USERNAME, signedInUsername, {
        ...COOKIE_OPTIONS,
        maxAge: COOKIE_EXPIRY.USERNAME,
      })

      set({ username: signedInUsername })
    },
    signOut: () => {
      deleteCookie(COOKIE_CONFIG.USERNAME, COOKIE_DOMAIN)
      set({ username: null })
    },
  }
})
