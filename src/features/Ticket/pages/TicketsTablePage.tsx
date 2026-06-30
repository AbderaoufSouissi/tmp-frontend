import { TicketDataTable } from '../components/table/TicketDataTable'
import tickets from '../data/tickets.json'
import { ticketTableColumns } from '../components/table/TicketColumns'
import CreateTicketDialog from '../components/CreateTicketDialog'

const TicketsPage = () => {
  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-4 px-4 py-10">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Tickets</h2>
        <CreateTicketDialog />
      </div>
      <TicketDataTable columns={ticketTableColumns} data={tickets} />
    </div>
  )
}

export default TicketsPage