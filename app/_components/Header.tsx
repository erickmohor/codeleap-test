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
    <div className="bg-blue-450 flex h-20 items-center justify-between px-9">
      <h1 className="text-xl font-bold text-white">CodeLeap Network</h1>

      <div className="flex items-center gap-2">
        {username && <span className="ml-4 text-white">{username}</span>}
        <button
          className="cursor-pointer"
          onClick={handleLogOut}
          title="Log out"
        >
          <LogOut size={20} className="hover:text-gray-350 text-white" />
        </button>
      </div>
    </div>
  )
}
