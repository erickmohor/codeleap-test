import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { COOKIE_CONFIG } from '../app/_config/cookies'

export default async function Home() {
  const username = (await cookies()).get(COOKIE_CONFIG.USERNAME)?.value

  if (username) {
    redirect('/posts')
  } else {
    redirect('/login')
  }

  return <></>
}
