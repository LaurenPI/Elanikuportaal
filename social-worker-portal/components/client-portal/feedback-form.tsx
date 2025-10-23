"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star } from "lucide-react"
import { mockClientServices } from "@/data/mock-client-activities"

interface FeedbackFormProps {
  onSubmit: (feedback: {
    serviceId: string
    serviceName: string
    rating: number
    comment: string
    category: string
  }) => void
  onCancel: () => void
}

export default function FeedbackForm({ onSubmit, onCancel }: FeedbackFormProps) {
  const [selectedService, setSelectedService] = useState("")
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState("")
  const [category, setCategory] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedService && rating > 0 && category) {
      const service = mockClientServices.find((s) => s.id === selectedService)
      onSubmit({
        serviceId: selectedService,
        serviceName: service?.name || "",
        rating,
        comment,
        category,
      })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 py-4">
      <div className="grid gap-2">
        <Label htmlFor="service">Teenus</Label>
        <Select value={selectedService} onValueChange={setSelectedService} required>
          <SelectTrigger id="service">
            <SelectValue placeholder="Vali teenus" />
          </SelectTrigger>
          <SelectContent>
            {mockClientServices.map((service) => (
              <SelectItem key={service.id} value={service.id}>
                {service.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label>Hinnang</Label>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="focus:outline-none transition-transform hover:scale-110"
            >
              <Star
                className={`h-8 w-8 ${
                  star <= (hoveredRating || rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                }`}
              />
            </button>
          ))}
        </div>
        {rating > 0 && (
          <p className="text-sm text-muted-foreground">
            {rating === 1 && "Väga halb"}
            {rating === 2 && "Halb"}
            {rating === 3 && "Rahuldav"}
            {rating === 4 && "Hea"}
            {rating === 5 && "Väga hea"}
          </p>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="category">Kategooria</Label>
        <Select value={category} onValueChange={setCategory} required>
          <SelectTrigger id="category">
            <SelectValue placeholder="Vali kategooria" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="quality">Teenuse kvaliteet</SelectItem>
            <SelectItem value="timing">Ajastus</SelectItem>
            <SelectItem value="communication">Suhtlus</SelectItem>
            <SelectItem value="other">Muu</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="comment">Kommentaar (valikuline)</Label>
        <Textarea
          id="comment"
          placeholder="Kirjeldage oma kogemust..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
        />
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Tühista
        </Button>
        <Button
          type="submit"
          disabled={!selectedService || rating === 0 || !category}
          className="bg-custom-primary-teal text-white hover:bg-custom-primary-teal/90"
        >
          Saada tagasiside
        </Button>
      </div>
    </form>
  )
}
