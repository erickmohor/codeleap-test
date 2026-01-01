'use client'
import { QueryClientProvider } from '@tanstack/react-query'

import {
  QueryClientInstanceProvider,
  useQueryClientInstance,
} from '@/app/_contexts/QueryClientContext'

const AppQueryClientInstanceWrapper = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const { queryClient } = useQueryClientInstance()

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientInstanceProvider>
      <AppQueryClientInstanceWrapper>{children}</AppQueryClientInstanceWrapper>
    </QueryClientInstanceProvider>
  )
}
