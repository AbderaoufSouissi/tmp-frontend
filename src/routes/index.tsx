
import Page from '@/features/Dashboard/page'
import TasksPage from '@/features/Tasks/TasksPage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    // <Page/>
    <TasksPage/>
  )
}