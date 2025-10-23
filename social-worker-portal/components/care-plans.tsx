"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Plus, Pencil } from "lucide-react" // Import Pencil icon
import type { Client } from "@/data/mock-clients"
import { formatDate } from "@/lib/format-date" // Import formatDate utility

interface CarePlansProps {
  clients: Client[]
  onBack: () => void
}

export default function CarePlans({ clients, onBack }: CarePlansProps) {
  return (
    <div className="flex flex-col gap-4 lg:gap-6">
      <div className="flex items-center justify-between">
        <Button onClick={onBack} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Tagasi ülevaate juurde
        </Button>
        <Button className="bg-[#227685] hover:bg-[#227685]/90 text-white">
          <Plus className="mr-2 h-4 w-4" />
          Lisa hooldusplaan
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Hooldusplaanid</CardTitle>
          <CardDescription>Ülevaade kõigist klientide hooldusplaanidest.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Klient</TableHead>
                <TableHead>Plaani pealkiri</TableHead>
                <TableHead>Staatus</TableHead>
                <TableHead>Alguskuupäev</TableHead>
                <TableHead>Ülesandeid</TableHead>
                <TableHead className="text-right">Tegevused</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) =>
                client.carePlans.length > 0 ? (
                  client.carePlans.map((plan) => (
                    <TableRow key={plan.id}>
                      <TableCell className="font-medium">{client.name}</TableCell>
                      <TableCell>{plan.title}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            plan.status === "Aktiivne"
                              ? "default"
                              : plan.status === "Lõpetatud"
                                ? "secondary"
                                : plan.status === "Kiireloomuline" || plan.status === "Hoiatus"
                                  ? "outline"
                                  : "default"
                          }
                          className={
                            plan.status === "Aktiivne"
                              ? "bg-[#d1f2eb] text-[#2d7a5f]"
                              : plan.status === "Kiireloomuline" || plan.status === "Hoiatus"
                                ? "bg-yellow-500 text-black"
                                : ""
                          }
                        >
                          {plan.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatDate(plan.startDate)}</TableCell>
                      <TableCell>{plan.tasks.length}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Pencil className="h-4 w-4" /> {/* Pencil icon */}
                          <span className="sr-only">Vaata</span> {/* Screen reader text */}
                        </Button>
                        <Button variant="ghost" size="sm">
                          Muuda
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow key={client.id}>
                    <TableCell className="font-medium">{client.name}</TableCell>
                    <TableCell colSpan={5} className="text-muted-foreground">
                      Hooldusplaane ei ole.
                    </TableCell>
                  </TableRow>
                ),
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
