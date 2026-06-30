import Page from '@/features/Dashboard/page'
import TicketsPage from '@/features/Ticket/pages/TicketsTablePage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tickets')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Page />
}
