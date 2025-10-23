"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Phone, Mail, MapPin, Calendar, Clock, Plus } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog" // Import Dialog components
import AddNoteForm from "./add-note-form" // Import the new form component
import type { Client } from "@/data/mock-clients"
import { formatDate } from "@/lib/format-date" // Import formatDate utility

interface ClientProfileProps {
  client: Client
  onBack: () => void
  onUpdateClient: (updatedClient: Client) => void // New prop for updating client data
}

export default function ClientProfile({ client, onBack, onUpdateClient }: ClientProfileProps) {
  const [isAddNoteDialogOpen, setIsAddNoteDialogOpen] = useState(false)

  if (!client) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <p className="text-muted-foreground">Klienti ei leitud.</p>
          <Button onClick={onBack} className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Tagasi klientide juurde
          </Button>
        </div>
      </div>
    )
  }

  const handleAddNote = (content: string, socialWorker: string) => {
    const newNote = {
      date: new Date().toISOString().split("T")[0], // Current date
      content,
      socialWorker,
    }
    const updatedClient = {
      ...client,
      notes: [newNote, ...client.notes], // Add new note to the beginning
      history: [{ date: newNote.date, event: `Märkus lisatud: ${content.substring(0, 30)}...` }, ...client.history],
    }
    onUpdateClient(updatedClient)
    setIsAddNoteDialogOpen(false) // Close dialog after adding
  }

  return (
    <div className="flex flex-col gap-4 lg:gap-6">
      <div className="flex items-center justify-between">
        <Button onClick={onBack} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Tagasi klientide juurde
        </Button>
        <div></div> {/* Placeholder for alignment */}
      </div>

      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Avatar className="h-10 w-10">
              <AvatarFallback>
                {client.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            {client.name}
            <Badge
              variant={client.status === "Kiire" ? "default" : client.status === "Aktiivne" ? "default" : "secondary"}
              className={
                client.status === "Aktiivne"
                  ? "bg-[#d1f2eb] text-[#2d7a5f]"
                  : client.status === "Kiire"
                    ? "bg-[#feb900] text-white hover:bg-[#feb900]"
                    : ""
              }
            >
              {client.status}
            </Badge>
          </CardTitle>
          <CardDescription>
            {formatDate(client.birthDate)} (<span className="font-bold">{client.age} aastat vana</span>)
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="whitespace-nowrap">{client.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span>{client.email}</span>
          </div>
          <div className="flex items-center gap-2 col-span-full">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{client.address}</span>
          </div>
        </CardContent>
      </Card>

      {/* Services */}
      <Card>
        <CardHeader>
          <CardTitle>Aktiivsed teenused</CardTitle>
          <CardDescription>Ülevaade kliendi praegustest ja planeeritud teenustest.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Teenus</TableHead>
                <TableHead>Staatus</TableHead>
                <TableHead>Alguskuupäev</TableHead>
                <TableHead>Lõppkuupäev</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {client.services.map((service, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{service.name}</TableCell>
                  <TableCell>
                    <Badge
                      variant={service.status === "Aktiivne" ? "default" : "secondary"}
                      className={service.status === "Aktiivne" ? "bg-[#d1f2eb] text-[#2d7a5f]" : ""}
                    >
                      {service.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{formatDate(service.startDate)}</TableCell>
                  <TableCell>{formatDate(service.endDate)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Care Plans */}
      <Card>
        <CardHeader>
          <CardTitle>Hooldusplaanid</CardTitle>
          <CardDescription>Ülevaade kliendi hooldusplaanidest.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {client.carePlans.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Plaani pealkiri</TableHead>
                  <TableHead>Staatus</TableHead>
                  <TableHead>Alguskuupäev</TableHead>
                  <TableHead>Ülesandeid</TableHead>
                  <TableHead className="text-right">Tegevused</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {client.carePlans.map((plan) => (
                  <TableRow key={plan.id}>
                    <TableCell className="font-medium">{plan.title}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          plan.status === "Aktiivne" ? "default" : plan.status === "Lõpetatud" ? "secondary" : "outline"
                        }
                        className={plan.status === "Aktiivne" ? "bg-[#d1f2eb] text-[#2d7a5f]" : ""}
                      >
                        {plan.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{formatDate(plan.startDate)}</TableCell>
                    <TableCell>{plan.tasks.length}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        Vaata
                      </Button>
                      <Button variant="ghost" size="sm">
                        Muuda
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-muted-foreground text-sm">Hooldusplaane ei ole.</p>
          )}
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="bg-[#feb900] hover:bg-[#e5a800] text-white">
                <Plus className="mr-2 h-4 w-4" />
                Lisa hooldusplaan
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Lisa uus hooldusplaan</DialogTitle>
                <DialogDescription>Sisesta uue hooldusplaani andmed.</DialogDescription>
              </DialogHeader>
              {/* Placeholder for AddCarePlanForm */}
              <p className="text-muted-foreground">Hooldusplaani lisamise vorm on tulekul!</p>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Märkused</CardTitle>
          <CardDescription>Sotsiaaltöötajate lisatud märkused kliendi kohta.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {client.notes.length > 0 ? (
            client.notes.map((note, index) => (
              <div key={index} className="border-b pb-2 last:border-b-0">
                <p className="text-sm font-medium">{note.content}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <Calendar className="inline-block h-3 w-3 mr-1" />
                  {formatDate(note.date)} - {note.socialWorker}
                </p>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground text-sm">Märkusi ei ole.</p>
          )}
          <Dialog open={isAddNoteDialogOpen} onOpenChange={setIsAddNoteDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="bg-[#feb900] hover:bg-[#e5a800] text-white">
                <Plus className="mr-2 h-4 w-4" />
                Lisa märkus
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Lisa uus märkus</DialogTitle>
                <DialogDescription>
                  Sisesta kliendi kohta uus märkus. See lisatakse kliendi märkuste ja ajaloo sektsiooni.
                </DialogDescription>
              </DialogHeader>
              <AddNoteForm onAddNote={handleAddNote} onCancel={() => setIsAddNoteDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      {/* History */}
      <Card>
        <CardHeader>
          <CardTitle>Ajalugu</CardTitle>
          <CardDescription>Kliendiga seotud oluliste sündmuste ajajoon.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Kuupäev</TableHead>
                <TableHead>Sündmus</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {client.history.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">
                    <Clock className="inline-block h-3 w-3 mr-1" />
                    {formatDate(item.date)}
                  </TableCell>
                  <TableCell>{item.event}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
