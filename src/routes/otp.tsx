import VerifyLoginPage from '@/features/Auth/pages/VerifyLoginPage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/otp')({
  component: RouteComponent,
})

function RouteComponent() {
    return <VerifyLoginPage />
}
