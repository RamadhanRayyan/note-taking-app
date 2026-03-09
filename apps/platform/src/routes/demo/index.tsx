import { createFileRoute } from '@tanstack/react-router'
import {Button} from '@raymn/ui'

export const Route = createFileRoute('/demo/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div><Button>Hello</Button></div>
}
