import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, MapPin } from "lucide-react"
import type { Book } from "@/lib/mock-data"

interface BookCardProps {
  book: Book
}

export function BookCard({ book }: BookCardProps) {
  return (
    <Card className="bg-card hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Book Cover */}
          <div className={`w-16 h-24 rounded-lg ${book.coverColor} flex items-center justify-center flex-shrink-0 shadow-md`}>
            <BookOpen className="h-8 w-8 text-white" />
          </div>
          
          {/* Book Details */}
          <div className="flex-1 min-w-0 space-y-2">
            <div>
              <h3 className="font-semibold text-foreground leading-tight line-clamp-2">
                {book.title}
              </h3>
              <p className="text-sm text-muted-foreground">{book.author}</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-2">
              <Badge 
                variant={book.status === "available" ? "default" : "secondary"}
                className={book.status === "available" 
                  ? "bg-accent text-accent-foreground" 
                  : "bg-muted text-muted-foreground"
                }
              >
                {book.status === "available" ? "Available" : "Checked Out"}
              </Badge>
              
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span>{book.shelfLocation}</span>
              </div>
            </div>
            
            <p className="text-xs text-muted-foreground">
              ISBN: {book.isbn}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
