"use client"

import { useAuth } from "@/lib/auth-context"
import { CourseCard } from "@/components/course-card"
import { ActivityTimeline } from "@/components/activity-timeline"
import { getStats, recentActivities, courses, books } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  BookOpen, 
  Users, 
  BookCheck, 
  GraduationCap, 
  Plus,
  ArrowUpRight,
  Library,
  TrendingUp
} from "lucide-react"
import Link from "next/link"

export function AdminDashboard() {
  const { user } = useAuth()
  const stats = getStats()

  if (!user) return null

  // Get recently added books (mock - last 5)
  const recentBooks = books.slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Welcome back, {user.name.split(" ")[0]}
          </h1>
          <p className="text-muted-foreground">
            Here{"'"}s an overview of your library system.
          </p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Plus className="h-4 w-4 mr-2" />
            Add Book
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Course
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Library className="h-4 w-4" />
              Total Books
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <p className="text-3xl font-bold text-foreground">{stats.totalBooks}</p>
              <Badge variant="secondary" className="text-xs">
                <TrendingUp className="h-3 w-3 mr-1" />
                +3 this week
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <BookCheck className="h-4 w-4" />
              Checked Out
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <p className="text-3xl font-bold text-foreground">{stats.checkedOut}</p>
              <Badge variant="outline" className="text-xs text-accent border-accent">
                {Math.round((stats.checkedOut / stats.totalBooks) * 100)}% of total
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Active Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <p className="text-3xl font-bold text-foreground">{stats.activeUsers}</p>
              <Badge variant="secondary" className="text-xs">
                <TrendingUp className="h-3 w-3 mr-1" />
                +15 new
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              Total Courses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <p className="text-3xl font-bold text-foreground">{stats.totalCourses}</p>
              <Badge variant="secondary" className="text-xs">
                Active
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-1">
          <ActivityTimeline 
            activities={recentActivities} 
            title="Recent Activity"
          />
        </div>

        {/* Quick Access Sections */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Books Table */}
          <Card className="bg-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Recent Books
              </CardTitle>
              <Link href="/admin/books">
                <Button variant="ghost" size="sm" className="text-primary">
                  View All
                  <ArrowUpRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentBooks.map((book) => (
                  <div 
                    key={book.id} 
                    className="flex items-center gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className={`w-10 h-14 rounded ${book.coverColor} flex items-center justify-center`}>
                      <BookOpen className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{book.title}</p>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                    </div>
                    <Badge 
                      variant={book.status === "available" ? "default" : "secondary"}
                      className={book.status === "available" 
                        ? "bg-accent/10 text-accent border-accent/30" 
                        : "bg-muted text-muted-foreground"
                      }
                    >
                      {book.status === "available" ? "Available" : "Checked Out"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/admin/books">
              <Card className="bg-card hover:shadow-md transition-shadow cursor-pointer group">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Manage Books</p>
                    <p className="text-sm text-muted-foreground">Add, edit, remove</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/admin/courses">
              <Card className="bg-card hover:shadow-md transition-shadow cursor-pointer group">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <GraduationCap className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Manage Courses</p>
                    <p className="text-sm text-muted-foreground">Link books to courses</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/admin/users">
              <Card className="bg-card hover:shadow-md transition-shadow cursor-pointer group">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-chart-3/10 group-hover:bg-chart-3/20 transition-colors">
                    <Users className="h-6 w-6 text-chart-3" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Manage Users</p>
                    <p className="text-sm text-muted-foreground">Students & staff</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
