"use client"

import { use, useState } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getCourseById, getBooksByCourseId, recentActivities } from "@/lib/mock-data"
import { BookCard } from "@/components/book-card"
import { ActivityTimeline } from "@/components/activity-timeline"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  ArrowLeft, 
  BookOpen, 
  GraduationCap, 
  User, 
  Calendar,
  Search,
  Filter,
  Library
} from "lucide-react"

export default function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "available" | "checked-out">("all")

  const course = getCourseById(id)
  
  if (!course) {
    notFound()
  }

  const allBooks = getBooksByCourseId(id)
  
  // Filter books based on search and status
  const filteredBooks = allBooks.filter((book) => {
    const matchesSearch = 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = 
      statusFilter === "all" || book.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const availableCount = allBooks.filter((b) => b.status === "available").length
  const checkedOutCount = allBooks.filter((b) => b.status === "checked-out").length

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link href="/dashboard">
        <Button variant="ghost" size="sm" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </Link>

      {/* Course Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-primary/10">
            <GraduationCap className="h-8 w-8 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className="text-xs">{course.code}</Badge>
              <Badge variant="secondary" className="text-xs">{course.semester}</Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">{course.name}</h1>
            <p className="text-muted-foreground mt-1">{course.description}</p>
          </div>
        </div>

        {/* Course Meta */}
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <GraduationCap className="h-4 w-4" />
            <span>{course.faculty}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <User className="h-4 w-4" />
            <span>{course.instructor}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{course.semester}</span>
          </div>
          <div className="flex items-center gap-2 text-primary font-medium">
            <BookOpen className="h-4 w-4" />
            <span>{allBooks.length} library books</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="books" className="space-y-6">
        <TabsList className="bg-muted">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="books">Library Books</TabsTrigger>
          <TabsTrigger value="activity">Activity Log</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Books
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-foreground">{allBooks.length}</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Available Now
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-accent">{availableCount}</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Checked Out
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-muted-foreground">{checkedOutCount}</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="text-lg">Course Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Description</p>
                <p className="text-foreground">{course.description}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Instructor</p>
                  <p className="text-foreground">{course.instructor}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Faculty</p>
                  <p className="text-foreground">{course.faculty}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Library Books Tab */}
        <TabsContent value="books" className="space-y-4">
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search books by title or author..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={statusFilter === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter("all")}
                className={statusFilter === "all" ? "bg-primary text-primary-foreground" : ""}
              >
                All ({allBooks.length})
              </Button>
              <Button
                variant={statusFilter === "available" ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter("available")}
                className={statusFilter === "available" ? "bg-accent text-accent-foreground" : ""}
              >
                Available ({availableCount})
              </Button>
              <Button
                variant={statusFilter === "checked-out" ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter("checked-out")}
                className={statusFilter === "checked-out" ? "bg-secondary text-secondary-foreground" : ""}
              >
                Checked Out ({checkedOutCount})
              </Button>
            </div>
          </div>

          {/* Books Grid */}
          {filteredBooks.length === 0 ? (
            <Card className="bg-card">
              <CardContent className="py-12 text-center">
                <Library className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">
                  {searchQuery || statusFilter !== "all" 
                    ? "No books match your search criteria." 
                    : "No books available for this course yet."}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Activity Log Tab */}
        <TabsContent value="activity">
          <ActivityTimeline 
            activities={recentActivities.slice(0, 5)} 
            title="Course Activity"
            emptyMessage="No activity recorded for this course"
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
