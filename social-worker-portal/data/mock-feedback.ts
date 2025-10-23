export interface Feedback {
  id: string
  serviceId: string
  serviceName: string
  date: string
  rating: number
  comment: string
  category: "quality" | "timing" | "communication" | "other"
  status: "submitted" | "reviewed"
}

export const mockFeedback: Feedback[] = [
  {
    id: "1",
    serviceId: "1",
    serviceName: "Koduteenus",
    date: "2024-10-05",
    rating: 5,
    comment: "Väga hea teenindus, Kaire on alati sõbralik ja abivalmis.",
    category: "quality",
    status: "reviewed",
  },
  {
    id: "2",
    serviceId: "2",
    serviceName: "Toitlustamine",
    date: "2024-10-03",
    rating: 4,
    comment: "Toit on hea, aga mõnikord tuleb natuke hilja.",
    category: "timing",
    status: "reviewed",
  },
]
