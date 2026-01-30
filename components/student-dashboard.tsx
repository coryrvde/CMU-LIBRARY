"use client"

import { useAuth } from "@/lib/auth-context"
import { CourseCard } from "@/components/course-card"
import { ActivityTimeline } from "@/components/activity-timeline"
import { getCoursesByFaculty, recentActivities, courses } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, GraduationCap, Clock } from "lucide-react"

export function StudentDashboard() {
  const { user } = useAuth()

  if (!user) return null

  // Get courses for the student's faculty
  const studentCourses = getCoursesByFaculty(user.faculty)
  
  // Get student-relevant activities (filtered or limited)
  const studentActivities = recentActivities.slice(0, 3)

  // Calculate some stats
  const totalBooks = studentCourses.reduce((acc, course) => acc + course.bookCount, 0)

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-foreground">
          Hi, {user.name.split(" ")[0]}
        </h1>
        <p className="text-muted-foreground">
          Welcome to CMU Book Room. Access your course materials and library resources below.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              My Courses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">{studentCourses.length}</p>
            <p className="text-xs text-muted-foreground">{user.faculty}</p>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Available Books
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">{totalBooks}</p>
            <p className="text-xs text-muted-foreground">Across all courses</p>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Current Semester
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">Fall 2025</p>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Courses Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">My Courses</h2>
            <span className="text-sm text-muted-foreground">{studentCourses.length} courses</span>
          </div>
          
          {studentCourses.length === 0 ? (
            <Card className="bg-card">
              <CardContent className="py-12 text-center">
                <GraduationCap className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">No courses found for your faculty.</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Contact your department for course enrollment.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {studentCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>

        {/* Activity Sidebar */}
        <div className="space-y-4">
          <ActivityTimeline 
            activities={studentActivities} 
            title="Notifications"
            emptyMessage="No notifications yet"
          />
        </div>
      </div>
    </div>
  )
}
