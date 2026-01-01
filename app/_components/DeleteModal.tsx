import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/app/_components/ui/alert-dialog'
import { Loading } from './ui/loading'

interface DeleteModalProps {
  title?: string
  description?: string
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  onCancel?: () => void
  onDelete?: () => void
  isLoading?: boolean
}

export function DeleteModal({
  title,
  description,
  isOpen,
  onOpenChange,
  onDelete,
  onCancel,
  isLoading = false,
}: DeleteModalProps) {
  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            onClick={onCancel}
            className="border-gray-370 h-8 cursor-pointer px-8 hover:bg-gray-100"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onDelete}
            className="bg-red-450 h-8 cursor-pointer px-8 text-white hover:bg-red-400"
          >
            {isLoading ? <Loading size="xs" color="white" /> : 'Delete'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
