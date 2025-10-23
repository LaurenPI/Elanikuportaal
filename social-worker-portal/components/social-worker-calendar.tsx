"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Clock, User, MapPin } from "lucide-react"

interface Activity {
  id: string
  date: string
  arrivalTime: string
  departureTime: string
  title: string
  client: string
  status: "Planeeritud" | "Lõpetatud" | "Pooleli"
  duration: string
  location: string
  caregiver: string
  notes?: string
}

const mockActivities: Activity[] = [
  // September 2025 - Tuesdays and Thursdays
  {
    id: "sep-tue-1",
    date: "2025-09-02",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - koristamine ja pesu",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Korteri koristamine ja pesu pesemine",
  },
  {
    id: "sep-thu-1",
    date: "2025-09-04",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ostud ja ravimid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Toiduainete ostmine ja ravimite toomine apteegist",
  },
  {
    id: "sep-tue-2",
    date: "2025-09-09",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - pesu ja dokumentide abi",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Pesu pesemine ja arvete tasumise abi",
  },
  {
    id: "sep-thu-2",
    date: "2025-09-11",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - koristamine ja küttepuud",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Vannitoa puhastus ja küttepuude tuppa toomine",
  },
  {
    id: "sep-tue-3",
    date: "2025-09-16",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ostud ja koristamine",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Toidukaupade ostmine ja köögi koristamine",
  },
  {
    id: "sep-thu-3",
    date: "2025-09-18",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - akende pesu ja ravimid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Akende pesemine ja ravimite korrastamine",
  },
  {
    id: "sep-tue-4",
    date: "2025-09-23",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - pesu ja dokumentid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Voodipesu vahetamine ja dokumentide täitmine",
  },
  {
    id: "sep-thu-4",
    date: "2025-09-25",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - koristamine ja küttepuud",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Üldine koristus ja küttepuude varud",
  },
  {
    id: "sep-tue-5",
    date: "2025-09-30",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ostud ja ravimid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Kuu lõpu ostud ja ravimite tellimine",
  },

  // October 2025 - Tuesdays and Thursdays
  {
    id: "oct-thu-1",
    date: "2025-10-02",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - koristamine ja pesu",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Oktoobri alguse koristus ja pesu",
  },
  {
    id: "oct-tue-1",
    date: "2025-10-07",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ostud ja küttepuud",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Toiduainete ostmine ja küttepuude täiendamine",
  },
  {
    id: "oct-thu-2",
    date: "2025-10-09",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ravimid ja dokumentid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Ravimite toomine ja arvete korrastamine",
  },
  {
    id: "oct-tue-2",
    date: "2025-10-14",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - pesu ja koristamine",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Riiete pesemine ja vannitoa koristus",
  },
  {
    id: "oct-thu-3",
    date: "2025-10-16",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ostud ja akende pesu",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Toidukaupade ostmine ja akende pesemine",
  },
  {
    id: "oct-tue-3",
    date: "2025-10-21",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - küttepuud ja ravimid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Küttepuude toomine ja ravimite korrastamine",
  },
  {
    id: "oct-thu-4",
    date: "2025-10-23",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - koristamine ja pesu",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Nädala koristus ja voodipesu vahetamine",
  },
  {
    id: "oct-tue-4",
    date: "2025-10-28",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ostud ja dokumentid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Kuu lõpu ostud ja arvete makse",
  },
  {
    id: "oct-thu-5",
    date: "2025-10-30",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - pesu ja koristamine",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Oktoobri lõpu pesu ja üldine koristus",
  },
]

const monthNames = [
  "Jaanuar",
  "Veebruar",
  "Märts",
  "Aprill",
  "Mai",
  "Juuni",
  "Juuli",
  "August",
  "September",
  "Oktoober",
  "November",
  "Detsember",
]

const dayNames = ["E", "T", "K", "N", "R", "L", "P"]

export default function SocialWorkerCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [currentView, setCurrentView] = useState<"day" | "week" | "month">("week")

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  const getActivitiesForDate = (date: Date) => {
    const dateString = date.toISOString().split("T")[0]
    return mockActivities.filter((activity) => activity.date === dateString)
  }

  const getWeekDates = (date: Date) => {
    const day = date.getDay()
    const diff = date.getDate() - day + (day === 0 ? -6 : 1)
    const monday = new Date(date.setDate(diff))
    const weekDates = []
    for (let i = 0; i < 7; i++) {
      const newDate = new Date(monday)
      newDate.setDate(monday.getDate() + i)
      weekDates.push(newDate)
    }
    return weekDates
  }

  const weekDates = getWeekDates(new Date(currentDate))

  const renderWeekView = () => {
    return (
      <div className="space-y-4">
        {weekDates.map((date, index) => {
          const activities = getActivitiesForDate(date)
          const isToday = date.toISOString().split("T")[0] === new Date().toISOString().split("T")[0]
          const hasVisit = activities.length > 0

          return (
            <Card key={index} className={`${isToday ? "border-[#227685] border-2" : ""}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    {dayNames[index]} - {date.getDate()}. {monthNames[date.getMonth()]}
                    {isToday && <Badge className="bg-[#227685] text-white">Täna</Badge>}
                  </CardTitle>
                  {hasVisit && <Badge className="bg-[#227685] text-white">Planeeritud</Badge>}
                </div>
              </CardHeader>
              <CardContent>
                {activities.length > 0 ? (
                  <div className="space-y-3">
                    {activities.map((activity) => (
                      <div
                        key={activity.id}
                        className="p-4 rounded-lg border border-gray-200 hover:border-[#227685] transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-base">{activity.title}</h4>
                            <p className="text-sm text-muted-foreground">{activity.client}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>
                              {activity.arrivalTime} - {activity.departureTime}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <User className="h-4 w-4" />
                            <span>{activity.caregiver}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground col-span-2">
                            <MapPin className="h-4 w-4" />
                            <span>{activity.location}</span>
                          </div>
                        </div>
                        {activity.notes && (
                          <div className="mt-3 p-3 rounded-lg bg-[rgba(223,237,239,1)]">
                            <p className="text-sm text-black">{activity.notes}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-4">Sel päeval pole külastusi planeeritud</p>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    )
  }

  const renderDayView = () => {
    const activities = getActivitiesForDate(currentDate)
    const isToday = currentDate.toISOString().split("T")[0] === new Date().toISOString().split("T")[0]

    return (
      <Card className={isToday ? "border-[#227685] border-2" : ""}>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            {dayNames[currentDate.getDay() === 0 ? 6 : currentDate.getDay() - 1]} - {currentDate.getDate()}.{" "}
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            {isToday && <Badge className="bg-[#227685] text-white">Täna</Badge>}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {activities.length > 0 ? (
            <div className="space-y-3">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="p-4 rounded-lg border border-gray-200 hover:border-[#227685] transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-base">{activity.title}</h4>
                      <p className="text-sm text-muted-foreground">{activity.client}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>
                        {activity.arrivalTime} - {activity.departureTime}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span>{activity.caregiver}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground col-span-2">
                      <MapPin className="h-4 w-4" />
                      <span>{activity.location}</span>
                    </div>
                  </div>
                  {activity.notes && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-900">{activity.notes}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">Sel päeval pole külastusi planeeritud</p>
          )}
        </CardContent>
      </Card>
    )
  }

  const renderMonthView = () => {
    const firstDayOfMonth = new Date(year, month, 1)
    const lastDayOfMonth = new Date(year, month + 1, 0)
    const daysInMonth = lastDayOfMonth.getDate()
    const startingDayOfWeek = firstDayOfMonth.getDay() === 0 ? 6 : firstDayOfMonth.getDay() - 1

    const days = []
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i)
    }

    const today = new Date()
    const isCurrentMonth = today.getMonth() === month && today.getFullYear() === year

    return (
      <div className="space-y-4">
        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-7 gap-2">
              {dayNames.map((day) => (
                <div key={day} className="text-center font-semibold text-sm py-2">
                  {day}
                </div>
              ))}
              {days.map((day, index) => {
                if (day === null) {
                  return <div key={`empty-${index}`} className="aspect-square" />
                }

                const date = new Date(year, month, day)
                const activities = getActivitiesForDate(date)
                const isToday = isCurrentMonth && today.getDate() === day
                const hasActivities = activities.length > 0

                return (
                  <button
                    key={day}
                    onClick={() => {
                      setCurrentDate(date)
                      setCurrentView("day")
                    }}
                    className={`aspect-square p-2 rounded-lg border transition-colors ${
                      isToday
                        ? "border-secondary bg-secondary/10 hover:bg-secondary/20 font-bold"
                        : hasActivities
                          ? "border-[#227685] bg-[#227685] hover:bg-[#227685]/90 text-white font-semibold"
                          : "border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <div className="text-sm">{day}</div>
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-secondary/10 border-secondary">
          <CardContent className="p-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Kokku külastusi:</span>
              <span className="text-xl font-bold text-[#227685]">
                {
                  mockActivities.filter((a) => {
                    const activityDate = new Date(a.date)
                    return activityDate.getMonth() === month && activityDate.getFullYear() === year
                  }).length
                }
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={previousMonth} className="rounded-xl bg-transparent">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h2 className="text-xl font-semibold min-w-[200px] text-center">
            {monthNames[month]} {year}
          </h2>
          <Button variant="outline" size="icon" onClick={nextMonth} className="rounded-xl bg-transparent">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 ml-4">
            <Button
              variant={currentView === "day" ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrentView("day")}
              className={currentView === "day" ? "bg-[#227685]" : ""}
            >
              Päev
            </Button>
            <Button
              variant={currentView === "week" ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrentView("week")}
              className={currentView === "week" ? "bg-[#227685]" : ""}
            >
              Nädal
            </Button>
            <Button
              variant={currentView === "month" ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrentView("month")}
              className={currentView === "month" ? "bg-[#227685]" : ""}
            >
              Kuu
            </Button>
          </div>
        </div>
      </div>

      {currentView === "day" && renderDayView()}
      {currentView === "week" && renderWeekView()}
      {currentView === "month" && renderMonthView()}
    </div>
  )
}
