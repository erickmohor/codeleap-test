import { Skeleton } from './ui/skeleton'

export default function SkeletonPosts() {
  return (
    <main className="flex flex-col gap-6 px-6 pb-10">
      {[...Array(4)].map((_, index) => (
        <div
          key={index}
          className="animate-fade-in flex animate-pulse flex-col gap-4 rounded-lg border bg-white p-6 shadow transition-opacity duration-500"
          style={{ opacity: 1 }}
        >
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-20" />
          </div>
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-30" />
            <Skeleton className="h-4 w-40" />
          </div>

          <div className="mt-2 flex flex-col gap-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
          </div>
        </div>
      ))}
    </main>
  )
}
