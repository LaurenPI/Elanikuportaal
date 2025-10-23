"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Star, MessageSquare } from "lucide-react"
import { mockFeedback, type Feedback } from "@/data/mock-feedback"
import { formatDate } from "@/lib/format-date"
import FeedbackForm from "./feedback-form"

export default function MyFeedback() {
  const [feedbackList, setFeedbackList] = useState<Feedback[]>(mockFeedback)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleAddFeedback = (feedback: {
    serviceId: string
    serviceName: string
    rating: number
    comment: string
    category: string
  }) => {
    const newFeedback: Feedback = {
      id: String(feedbackList.length + 1),
      serviceId: feedback.serviceId,
      serviceName: feedback.serviceName,
      date: new Date().toISOString().split("T")[0],
      rating: feedback.rating,
      comment: feedback.comment,
      category: feedback.category as "quality" | "timing" | "communication" | "other",
      status: "submitted",
    }
    setFeedbackList([newFeedback, ...feedbackList])
    setIsDialogOpen(false)
  }

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "quality":
        return "Teenuse kvaliteet"
      case "timing":
        return "Ajastus"
      case "communication":
        return "Suhtlus"
      case "other":
        return "Muu"
      default:
        return category
    }
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Minu tagasiside</CardTitle>
              <CardDescription>Teie antud tagasiside teenuste kohta</CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#feb900] hover:bg-[#e5a800] text-white">
                  <Plus className="mr-2 h-4 w-4" />
                  Anna tagasisidet
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Anna tagasisidet</DialogTitle>
                  <DialogDescription>
                    Jagage oma kogemust teenuse kohta. Teie tagasiside aitab meil teenust parandada.
                  </DialogDescription>
                </DialogHeader>
                <FeedbackForm onSubmit={handleAddFeedback} onCancel={() => setIsDialogOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {feedbackList.length > 0 ? (
            feedbackList.map((feedback) => (
              <Card key={feedback.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold">{feedback.serviceName}</h4>
                        <Badge
                          variant={feedback.status === "reviewed" ? "default" : "secondary"}
                          className={feedback.status === "reviewed" ? "bg-custom-primary-teal text-white" : ""}
                        >
                          {feedback.status === "reviewed" ? "Vaadatud" : "Esitatud"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 mb-2">
                        {renderStars(feedback.rating)}
                        <span className="text-sm text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground">{getCategoryLabel(feedback.category)}</span>
                        <span className="text-sm text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground">{formatDate(feedback.date)}</span>
                      </div>
                    </div>
                  </div>
                  {feedback.comment && (
                    <div className="flex gap-2 mt-3 p-3 bg-muted/50 rounded-lg">
                      <MessageSquare className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-muted-foreground">{feedback.comment}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-8">
              <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground mb-4">Te pole veel tagasisidet andnud</p>
              <Button onClick={() => setIsDialogOpen(true)} className="bg-[#feb900] hover:bg-[#e5a800] text-white">
                <Plus className="mr-2 h-4 w-4" />
                Anna esimene tagasiside
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 flex-shrink-0">
              <MessageSquare className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">Miks on tagasiside oluline?</h4>
              <p className="text-sm text-muted-foreground">
                Teie tagasiside aitab meil teenust pidevalt parandada ja tagada, et saate parimat võimalikku hooldust.
                Kõik tagasisided vaadatakse läbi ja võetakse arvesse teenuste arendamisel.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
