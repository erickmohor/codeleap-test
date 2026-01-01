import Header from '@/app/_components/Header'
import NewPost from '@/app/_components/NewPost'
import Posts from '@/app/_components/Posts'

export default function PostsPage() {
  return (
    <div className="flex min-h-screen justify-center bg-gray-200 px-3">
      <div className="flex min-h-screen w-full max-w-200 flex-col gap-6 bg-white">
        <Header />

        <NewPost />

        <Posts />
      </div>
    </div>
  )
}
