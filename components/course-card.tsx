import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, GraduationCap, User } from "lucide-react"
import type { Course } from "@/lib/mock-data"

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.id}`}>
      <Card className="h-full hover:shadow-lg transition-all duration-200 hover:border-primary/50 group cursor-pointer bg-card">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">{course.code}</p>
                <h3 className="font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">
                  {course.name}
                </h3>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pb-3">
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {course.description}
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-xs">
              <GraduationCap className="h-3 w-3 mr-1" />
              {course.faculty}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {course.semester}
            </Badge>
          </div>
        </CardContent>
        <CardFooter className="pt-3 border-t border-border">
          <div className="flex items-center justify-between w-full text-sm">
            <div className="flex items-center gap-1 text-muted-foreground">
              <User className="h-4 w-4" />
              <span>{course.instructor}</span>
            </div>
            <div className="flex items-center gap-1 text-primary font-medium">
              <BookOpen className="h-4 w-4" />
              <span>{course.bookCount} books</span>
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  )
}
