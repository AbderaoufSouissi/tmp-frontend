import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CalendarDays, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface TicketCardProps {
  title?: string
  description?: string
  dueDate?: string
  tag?: string
  tagColor?: string
  avatarSrc?: string
  avatarFallback?: string
  completed?: boolean
}

const TicketCard = ({
  title = 'Redesign onboarding flow',
  description = 'Update the first-run experience based on user research findings.',
  dueDate = 'Jun 24',
  tag = 'Design',
  tagColor = 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  avatarSrc = 'https://github.com/shadcn.png',
  avatarFallback = 'CN',
  completed: initialCompleted = false,
}: TicketCardProps) => {
  const [completed, setCompleted] = useState(initialCompleted)

  return (
    <Card className="mx-auto w-full max-w-sm shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer group">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <Badge
            variant="secondary"
            className={cn('rounded-full text-xs font-medium px-2.5 py-0.5 border-0', tagColor)}
          >
            {tag}
          </Badge>
        </div>
        <CardTitle className="text-sm font-semibold leading-snug mt-2 text-foreground">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
          {description}
        </p>

        {/* Footer row */}
        <div className="flex items-center justify-between">
          {/* Left: checkmark + due date */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCompleted((c) => !c)}
              aria-label={completed ? 'Mark incomplete' : 'Mark complete'}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
            >
              <CheckCircle2
                size={18}
                className={cn(
                  'transition-colors duration-150',
                  completed
                    ? 'text-emerald-500 fill-emerald-500/20'
                    : 'text-muted-foreground/40 hover:text-emerald-400'
                )}
              />
            </button>

            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarDays size={12} />
              <span>{dueDate}</span>
            </div>
          </div>

          {/* Right: avatar */}
          <Avatar className="h-7 w-7 ring-2 ring-background shadow-sm">
            <AvatarImage src={avatarSrc} alt={avatarFallback} />
            <AvatarFallback className="text-[10px] font-medium">
              {avatarFallback}
            </AvatarFallback>
          </Avatar>
        </div>
      </CardContent>
    </Card>
  )
}

export default TicketCard