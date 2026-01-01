'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'

import { useUserStore } from '../_stores/user-store'

export default function Header() {
  const { username, loadFromCookies, signOut } = useUserStore()
  const router = useRouter()

  useEffect(() => {
    loadFromCookies()
  }, [loadFromCookies])

  function handleLogOut() {
    signOut()
    router.replace('/login')
  }

  return (
    <header className="bg-blue-450 flex h-20 items-center justify-between gap-4 px-9">
      <h1 className="text-xl font-bold text-white">CodeLeap Network</h1>

      <div className="flex items-center gap-1 sm:gap-2">
        {username && (
          <span className="w-25 truncate text-right whitespace-nowrap text-white sm:w-50">
            {username}
          </span>
        )}
        <button
          className="cursor-pointer"
          onClick={handleLogOut}
          title="Log out"
        >
          <LogOut size={20} className="hover:text-gray-350 text-white" />
        </button>
      </div>
    </header>
  )
}
