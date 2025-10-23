"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

interface CalendarViewProps {
  onBack: () => void
}

export default function CalendarView({ onBack }: CalendarViewProps) {
  return (
    <div className="flex flex-col gap-4 lg:gap-6">
      <div className="flex items-center justify-between">
        <Button onClick={onBack} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Tagasi ülevaate juurde
        </Button>
        <div></div> {/* Placeholder for alignment */}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Kalender</CardTitle>
          <CardDescription>Planeeritud külastused ja tegevused</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Kalender vaade on tulekul!</p>
        </CardContent>
      </Card>
    </div>
  )
}
