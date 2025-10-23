"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ChevronLeft, ChevronRight, Clock, User, CalendarIcon } from "lucide-react"
import { mockClientActivities, type Activity } from "@/data/mock-client-activities"
import { formatDate } from "@/lib/format-date"

type ViewMode = "day" | "month"

export default function ActivityCalendar() {
  const [viewMode, setViewMode] = useState<ViewMode>("day")
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const getActivitiesForDate = (date: Date): Activity[] => {
    const dateStr = date.toISOString().split("T")[0]
    return mockClientActivities.filter((activity) => activity.date === dateStr)
  }

  const getActivitiesForMonth = (): Activity[] => {
    const month = currentDate.getMonth()
    const year = currentDate.getFullYear()
    return mockClientActivities.filter((activity) => {
      const activityDate = new Date(activity.date)
      return activityDate.getMonth() === month && activityDate.getFullYear() === year
    })
  }

  const navigateDate = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate)
    if (viewMode === "day") {
      newDate.setDate(currentDate.getDate() + (direction === "next" ? 1 : -1))
    } else if (viewMode === "month") {
      newDate.setMonth(currentDate.getMonth() + (direction === "next" ? 1 : -1))
    }
    setCurrentDate(newDate)
  }

  const getDayName = (date: Date) => {
    const days = ["Pühapäev", "Esmaspäev", "Teisipäev", "Kolmapäev", "Neljapäev", "Reede", "Laupäev"]
    return days[date.getDay()]
  }

  const getShortDayName = (dayIndex: number) => {
    const days = ["P", "E", "T", "K", "N", "R", "L"]
    return days[dayIndex]
  }

  const getMonthName = (date: Date) => {
    const months = [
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
    return months[date.getMonth()]
  }

  const getCalendarDays = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()

    // First day of the month
    const firstDay = new Date(year, month, 1)
    // Last day of the month
    const lastDay = new Date(year, month + 1, 0)

    // Start from Monday (1) instead of Sunday (0)
    const startDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1

    const days: (Date | null)[] = []

    // Add empty cells for days before month starts
    for (let i = 0; i < startDay; i++) {
      days.push(null)
    }

    // Add all days of the month
    for (let day = 1; day <= lastDay.getDate(); day++) {
      days.push(new Date(year, month, day))
    }

    return days
  }

  const isToday = (date: Date | null) => {
    if (!date) return false
    const today = new Date()
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }

  const isSameMonth = (date: Date | null) => {
    if (!date) return false
    return date.getMonth() === currentDate.getMonth() && date.getFullYear() === currentDate.getFullYear()
  }

  const handleDateClick = (date: Date) => {
    const activities = getActivitiesForDate(date)
    if (activities.length > 0) {
      setSelectedDate(date)
      setIsDialogOpen(true)
    } else {
      setCurrentDate(date)
      setViewMode("day")
    }
  }

  const renderDayView = () => {
    const activities = getActivitiesForDate(currentDate)
    return (
      <div className="space-y-4">
        {activities.length > 0 ? (
          activities.map((activity) => (
            <Card key={activity.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="h-5 w-5 text-muted-foreground" />
                      <span className="font-semibold text-lg">{activity.time}</span>
                      <Badge variant="outline" className="text-sm">
                        {activity.duration}
                      </Badge>
                      <Badge
                        variant={activity.status === "Lõpetatud" ? "default" : "secondary"}
                        className={activity.status === "Lõpetatud" ? "bg-custom-primary-teal text-white" : ""}
                      >
                        {activity.status}
                      </Badge>
                    </div>
                    <h4 className="font-semibold text-xl mb-2">{activity.title}</h4>
                    <p className="text-base text-muted-foreground mb-3">{activity.description}</p>
                    {activity.worker && (
                      <p className="text-base">
                        <span className="text-muted-foreground">Töötaja:</span>{" "}
                        <span className="font-medium">{activity.worker}</span>
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">Sellel päeval pole tegevusi planeeritud</p>
          </div>
        )}
      </div>
    )
  }

  const renderMonthView = () => {
    const calendarDays = getCalendarDays()

    return (
      <div>
        {/* Calendar Grid Header */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {[1, 2, 3, 4, 5, 6, 0].map((dayIndex) => (
            <div key={dayIndex} className="text-center font-semibold text-sm text-muted-foreground py-2">
              {getShortDayName(dayIndex)}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((date, index) => {
            const activities = date ? getActivitiesForDate(date) : []
            const dayActivities = activities.length

            return (
              <button
                key={index}
                onClick={() => {
                  if (date) {
                    handleDateClick(date)
                  }
                }}
                disabled={!date}
                className={`
                  min-h-[100px] p-2 rounded-lg border transition-all
                  ${!date ? "bg-transparent border-transparent cursor-default" : "hover:border-custom-primary-teal hover:shadow-md"}
                  ${isToday(date) ? "border-2 border-custom-primary-teal bg-custom-primary-teal/5" : "border-gray-200"}
                  ${!isSameMonth(date) ? "opacity-40" : ""}
                  ${date && dayActivities > 0 ? "bg-blue-50/50" : "bg-white"}
                `}
              >
                {date && (
                  <div className="flex flex-col h-full">
                    <div className="flex justify-between items-start mb-1">
                      <span
                        className={`
                        text-sm font-semibold
                        ${isToday(date) ? "text-custom-primary-teal" : "text-foreground"}
                      `}
                      >
                        {date.getDate()}
                      </span>
                      {dayActivities > 0 && (
                        <Badge variant="default" className="h-5 px-1.5 text-xs bg-custom-primary-teal text-white">
                          {dayActivities}
                        </Badge>
                      )}
                    </div>

                    {/* Activity indicators */}
                    <div className="flex-1 space-y-1 overflow-hidden">
                      {activities.slice(0, 2).map((activity, actIndex) => (
                        <div
                          key={actIndex}
                          className="text-xs p-1 rounded bg-custom-primary-teal/10 text-custom-primary-teal truncate"
                        >
                          {activity.time}
                        </div>
                      ))}
                      {activities.length > 2 && (
                        <div className="text-xs text-muted-foreground text-center">+{activities.length - 2}</div>
                      )}
                    </div>
                  </div>
                )}
              </button>
            )
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 flex flex-wrap gap-4 justify-center text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded border-2 border-custom-primary-teal bg-custom-primary-teal/5" />
            <span>Täna</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-blue-50/50 border border-gray-200" />
            <span>Tegevustega päev</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="h-5 px-2 text-xs bg-custom-primary-teal text-white">3</Badge>
            <span>Tegevuste arv</span>
          </div>
        </div>
      </div>
    )
  }

  const renderDayActivitiesDialog = () => {
    if (!selectedDate) return null

    const activities = getActivitiesForDate(selectedDate)

    return (
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-custom-primary-teal" />
              {getDayName(selectedDate)}, {formatDate(selectedDate.toISOString().split("T")[0])}
            </DialogTitle>
            <DialogDescription>
              {activities.length} {activities.length === 1 ? "tegevus" : "tegevust"} sellel päeval
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            {activities.map((activity) => (
              <Card key={activity.id}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="font-semibold">{activity.time}</span>
                        <Badge variant="outline" className="text-xs">
                          {activity.duration}
                        </Badge>
                      </div>
                      <Badge
                        variant={activity.status === "Lõpetatud" ? "default" : "secondary"}
                        className={activity.status === "Lõpetatud" ? "bg-custom-primary-teal text-white" : ""}
                      >
                        {activity.status}
                      </Badge>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{activity.title}</h4>
                      <p className="text-sm text-muted-foreground">{activity.description}</p>
                    </div>
                    {activity.worker && (
                      <div className="flex items-center gap-2 text-sm pt-2 border-t">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Töötaja:</span>
                        <span className="font-medium">{activity.worker}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm">
                      <Badge variant="outline" className="text-xs">
                        {activity.serviceType}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="flex justify-end gap-2 mt-6 pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => {
                setIsDialogOpen(false)
                setCurrentDate(selectedDate)
                setViewMode("day")
              }}
              className="bg-transparent"
            >
              Ava päevavaade
            </Button>
            <Button
              onClick={() => setIsDialogOpen(false)}
              className="bg-custom-primary-teal text-white hover:bg-custom-primary-teal/90"
            >
              Sulge
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-2xl">Minu tegevused</CardTitle>
              <CardDescription className="text-base mt-1">
                {viewMode === "day" &&
                  `${getDayName(currentDate)}, ${formatDate(currentDate.toISOString().split("T")[0])}`}
                {viewMode === "month" && `${getMonthName(currentDate)} ${currentDate.getFullYear()}`}
              </CardDescription>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="flex rounded-lg border">
                <Button
                  variant={viewMode === "day" ? "default" : "ghost"}
                  size="lg"
                  onClick={() => setViewMode("day")}
                  className={
                    viewMode === "day"
                      ? "bg-custom-primary-teal text-white hover:bg-custom-primary-teal/90 focus-visible:ring-custom-primary-teal"
                      : "hover:bg-gray-100 focus-visible:ring-custom-primary-teal"
                  }
                >
                  Päev
                </Button>
                <Button
                  variant={viewMode === "month" ? "default" : "ghost"}
                  size="lg"
                  onClick={() => setViewMode("month")}
                  className={
                    viewMode === "month"
                      ? "bg-custom-primary-teal text-white hover:bg-custom-primary-teal/90 focus-visible:ring-custom-primary-teal"
                      : "hover:bg-gray-100 focus-visible:ring-custom-primary-teal"
                  }
                >
                  Kuu
                </Button>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 bg-transparent"
                  onClick={() => navigateDate("prev")}
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" onClick={() => setCurrentDate(new Date())}>
                  Täna
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 bg-transparent"
                  onClick={() => navigateDate("next")}
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {viewMode === "day" && renderDayView()}
          {viewMode === "month" && renderMonthView()}
        </CardContent>
      </Card>
      {renderDayActivitiesDialog()}

      {/* Monthly Statistics for Client View */}
      <Card>
        <CardHeader>
          <CardTitle>
            Minu külastuste statistika - {getMonthName(currentDate)} {currentDate.getFullYear()}
          </CardTitle>
          <CardDescription>Ülevaade selle kuu Teie külastustest</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Kokku külastusi</span>
                <Badge variant="outline" className="text-lg font-bold">
                  {getActivitiesForMonth().length}
                </Badge>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-custom-primary-teal rounded-full transition-all" style={{ width: "100%" }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Lõpetatud</span>
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                  {getActivitiesForMonth().filter((a) => a.status === "Lõpetatud").length}
                </Badge>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full transition-all"
                  style={{
                    width: `${getActivitiesForMonth().length > 0 ? (getActivitiesForMonth().filter((a) => a.status === "Lõpetatud").length / getActivitiesForMonth().length) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Planeeritud</span>
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                  {getActivitiesForMonth().filter((a) => a.status === "Planeeritud").length}
                </Badge>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full transition-all"
                  style={{
                    width: `${getActivitiesForMonth().length > 0 ? (getActivitiesForMonth().filter((a) => a.status === "Planeeritud").length / getActivitiesForMonth().length) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t">
            <h4 className="text-sm font-semibold mb-4">Teenused kõige rohkemate külastustega</h4>
            <div className="space-y-3">
              {(() => {
                const serviceCounts = getActivitiesForMonth().reduce(
                  (acc, activity) => {
                    acc[activity.serviceType] = (acc[activity.serviceType] || 0) + 1
                    return acc
                  },
                  {} as Record<string, number>,
                )

                return Object.entries(serviceCounts)
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 5)
                  .map(([serviceType, count]) => (
                    <div key={serviceType} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-custom-primary-teal" />
                        <span className="text-sm font-medium">{serviceType}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-custom-primary-teal rounded-full"
                            style={{
                              width: `${(count / Math.max(...Object.values(serviceCounts))) * 100}%`,
                            }}
                          />
                        </div>
                        <Badge variant="outline" className="min-w-[3rem] justify-center">
                          {count}
                        </Badge>
                      </div>
                    </div>
                  ))
              })()}
            </div>
          </div>

          {getActivitiesForMonth().filter((a) => a.status === "Tühistatud").length > 0 && (
            <div className="mt-6 pt-6 border-t">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Tühistatud külastusi:</span>
                <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                  {getActivitiesForMonth().filter((a) => a.status === "Tühistatud").length}
                </Badge>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
