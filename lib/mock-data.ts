export interface Course {
  id: string
  name: string
  code: string
  faculty: string
  semester: string
  description: string
  instructor: string
  bookCount: number
}

export interface Book {
  id: string
  title: string
  author: string
  isbn: string
  shelfLocation: string
  status: "available" | "checked-out"
  courseIds: string[]
  coverColor: string
}

export interface Activity {
  id: string
  type: "book_checkout" | "book_return" | "course_update" | "user_joined"
  message: string
  timestamp: Date
  userId?: string
}

export const courses: Course[] = [
  {
    id: "1",
    name: "Introduction to Marine Engineering",
    code: "ME101",
    faculty: "Marine Engineering",
    semester: "Fall 2025",
    description: "Fundamentals of marine propulsion systems and ship machinery.",
    instructor: "Prof. Andrew Blake",
    bookCount: 8,
  },
  {
    id: "2",
    name: "Ship Stability and Trim",
    code: "ME201",
    faculty: "Marine Engineering",
    semester: "Fall 2025",
    description: "Understanding ship stability, buoyancy, and trim calculations.",
    instructor: "Dr. Sarah Mitchell",
    bookCount: 6,
  },
  {
    id: "3",
    name: "Navigation and Seamanship",
    code: "NS101",
    faculty: "Nautical Science",
    semester: "Fall 2025",
    description: "Basic navigation techniques and seamanship practices.",
    instructor: "Capt. James Rodriguez",
    bookCount: 10,
  },
  {
    id: "4",
    name: "Maritime Law and Regulations",
    code: "NS201",
    faculty: "Nautical Science",
    semester: "Fall 2025",
    description: "International maritime law, regulations, and conventions.",
    instructor: "Prof. Linda Chen",
    bookCount: 5,
  },
  {
    id: "5",
    name: "Cargo Operations Management",
    code: "NS301",
    faculty: "Nautical Science",
    semester: "Spring 2026",
    description: "Safe handling and stowage of different cargo types.",
    instructor: "Capt. Michael Davis",
    bookCount: 7,
  },
  {
    id: "6",
    name: "Marine Diesel Engines",
    code: "ME301",
    faculty: "Marine Engineering",
    semester: "Spring 2026",
    description: "Operation and maintenance of marine diesel engines.",
    instructor: "Prof. Richard Lee",
    bookCount: 9,
  },
  {
    id: "7",
    name: "Port and Terminal Management",
    code: "PT101",
    faculty: "Port Management",
    semester: "Fall 2025",
    description: "Fundamentals of port operations and terminal management.",
    instructor: "Dr. Karen White",
    bookCount: 4,
  },
  {
    id: "8",
    name: "Shipping Economics",
    code: "SE101",
    faculty: "Shipping Economics",
    semester: "Fall 2025",
    description: "Economic principles in maritime shipping and trade.",
    instructor: "Prof. Mark Johnson",
    bookCount: 6,
  },
]

export const books: Book[] = [
  {
    id: "1",
    title: "Marine Engineering Principles",
    author: "John Carlton",
    isbn: "978-0-7506-8943-2",
    shelfLocation: "A-101",
    status: "available",
    courseIds: ["1", "6"],
    coverColor: "bg-blue-600",
  },
  {
    id: "2",
    title: "Ship Stability for Masters and Mates",
    author: "D.R. Derrett",
    isbn: "978-0-08-097093-6",
    shelfLocation: "A-102",
    status: "available",
    courseIds: ["2"],
    coverColor: "bg-teal-600",
  },
  {
    id: "3",
    title: "Pounder's Marine Diesel Engines",
    author: "Doug Woodyard",
    isbn: "978-0-7506-5846-8",
    shelfLocation: "A-103",
    status: "checked-out",
    courseIds: ["1", "6"],
    coverColor: "bg-orange-600",
  },
  {
    id: "4",
    title: "Seamanship Techniques",
    author: "David House",
    isbn: "978-0-7506-6315-8",
    shelfLocation: "B-201",
    status: "available",
    courseIds: ["3"],
    coverColor: "bg-emerald-600",
  },
  {
    id: "5",
    title: "The American Practical Navigator",
    author: "Nathaniel Bowditch",
    isbn: "978-0-939837-54-0",
    shelfLocation: "B-202",
    status: "available",
    courseIds: ["3"],
    coverColor: "bg-indigo-600",
  },
  {
    id: "6",
    title: "Maritime Law Handbook",
    author: "I.H.Ph. Diederiks-Verschoor",
    isbn: "978-90-411-2508-4",
    shelfLocation: "B-203",
    status: "checked-out",
    courseIds: ["4"],
    coverColor: "bg-red-600",
  },
  {
    id: "7",
    title: "Cargo Work for Maritime Operations",
    author: "David House",
    isbn: "978-0-7506-8512-0",
    shelfLocation: "C-301",
    status: "available",
    courseIds: ["5"],
    coverColor: "bg-amber-600",
  },
  {
    id: "8",
    title: "Port Management and Operations",
    author: "Patrick Alderton",
    isbn: "978-1-84311-876-5",
    shelfLocation: "C-302",
    status: "available",
    courseIds: ["7"],
    coverColor: "bg-cyan-600",
  },
  {
    id: "9",
    title: "Maritime Economics",
    author: "Martin Stopford",
    isbn: "978-0-415-27558-3",
    shelfLocation: "C-303",
    status: "checked-out",
    courseIds: ["8"],
    coverColor: "bg-pink-600",
  },
  {
    id: "10",
    title: "Introduction to Naval Architecture",
    author: "E.C. Tupper",
    isbn: "978-0-08-098237-3",
    shelfLocation: "A-104",
    status: "available",
    courseIds: ["1", "2"],
    coverColor: "bg-violet-600",
  },
]

export const recentActivities: Activity[] = [
  {
    id: "1",
    type: "book_checkout",
    message: "Maritime Economics was checked out",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: "2",
    type: "book_return",
    message: "Seamanship Techniques was returned",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: "3",
    type: "course_update",
    message: "New books added to Marine Diesel Engines course",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
  {
    id: "4",
    type: "user_joined",
    message: "15 new students enrolled this semester",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: "5",
    type: "book_checkout",
    message: "Maritime Law Handbook was checked out",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
  },
]

export function getCoursesByFaculty(faculty: string): Course[] {
  return courses.filter((course) => course.faculty === faculty)
}

export function getBooksByCourseId(courseId: string): Book[] {
  return books.filter((book) => book.courseIds.includes(courseId))
}

export function getCourseById(courseId: string): Course | undefined {
  return courses.find((course) => course.id === courseId)
}

export function getBookById(bookId: string): Book | undefined {
  return books.find((book) => book.id === bookId)
}

export function getStats() {
  return {
    totalBooks: books.length,
    checkedOut: books.filter((b) => b.status === "checked-out").length,
    available: books.filter((b) => b.status === "available").length,
    totalCourses: courses.length,
    activeUsers: 247,
  }
}
