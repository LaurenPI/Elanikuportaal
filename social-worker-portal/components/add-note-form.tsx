"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface AddNoteFormProps {
  onAddNote: (content: string, socialWorker: string) => void
  onCancel: () => void
}

export default function AddNoteForm({ onAddNote, onCancel }: AddNoteFormProps) {
  const [content, setContent] = useState("")
  const [socialWorker, setSocialWorker] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (content.trim() && socialWorker.trim()) {
      onAddNote(content, socialWorker)
      setContent("")
      setSocialWorker("")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 py-4">
      <div className="grid gap-2">
        <Label htmlFor="note-content">Märkuse sisu</Label>
        <Textarea
          id="note-content"
          placeholder="Sisesta märkus..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="social-worker">Sotsiaaltöötaja nimi</Label>
        <Input
          id="social-worker"
          placeholder="Mari Kask"
          value={socialWorker}
          onChange={(e) => setSocialWorker(e.target.value)}
          required
        />
      </div>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Tühista
        </Button>
        <Button type="submit">Lisa märkus</Button>
      </div>
    </form>
  )
}
