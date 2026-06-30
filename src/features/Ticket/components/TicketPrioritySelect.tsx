import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TicketPriority } from "../types/ticket";

export function TicketPrioritySelect() {


    const priorities = Object.values(TicketPriority);
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Priority</FieldLabel>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Choose priority" />
        </SelectTrigger>
        <SelectContent>
                  <SelectGroup>{
                  priorities.map((priority) => (
                    <SelectItem key={priority} value={priority}>
                      {priority}
                    </SelectItem>
                  ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldDescription>
        Select the ticket priority.
      </FieldDescription>
    </Field>
  )
}
