import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, BookCheck, RefreshCw, Users, Clock } from "lucide-react"
import type { Activity } from "@/lib/mock-data"

interface ActivityTimelineProps {
  activities: Activity[]
  title?: string
  emptyMessage?: string
}

function getActivityIcon(type: Activity["type"]) {
  switch (type) {
    case "book_checkout":
      return <BookOpen className="h-4 w-4 text-accent" />
    case "book_return":
      return <BookCheck className="h-4 w-4 text-primary" />
    case "course_update":
      return <RefreshCw className="h-4 w-4 text-chart-3" />
    case "user_joined":
      return <Users className="h-4 w-4 text-chart-4" />
    default:
      return <Clock className="h-4 w-4 text-muted-foreground" />
  }
}

function formatTimeAgo(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMins < 60) {
    return `${diffMins}m ago`
  } else if (diffHours < 24) {
    return `${diffHours}h ago`
  } else {
    return `${diffDays}d ago`
  }
}

export function ActivityTimeline({ activities, title = "Recent Activity", emptyMessage = "No recent activity" }: ActivityTimelineProps) {
  return (
    <Card className="bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Clock className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>{emptyMessage}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-muted">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{activity.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatTimeAgo(activity.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
