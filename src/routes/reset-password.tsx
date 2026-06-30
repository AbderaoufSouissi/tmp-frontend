import ResetPasswordPage from '@/features/Auth/pages/ResetPasswordPage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/reset-password')({
  component: RouteComponent,
})

function RouteComponent() {
  return <ResetPasswordPage />
}
