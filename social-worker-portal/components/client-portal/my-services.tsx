"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Phone, Calendar, User } from "lucide-react"
import { mockClientServices } from "@/data/mock-client-activities"
import { formatDate } from "@/lib/format-date"

export default function MyServices() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Minu teenused</CardTitle>
          <CardDescription>Ülevaade teie aktiivsest teenustest</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockClientServices.map((service) => (
            <Card key={service.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold">{service.name}</h3>
                      <Badge
                        variant={service.status === "Aktiivne" ? "default" : "secondary"}
                        className={service.status === "Aktiivne" ? "bg-[#d1f2eb] text-[#2d7a5f]" : ""}
                      >
                        {service.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Alates:</span>
                      <span className="font-medium">{formatDate(service.startDate)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Sagedus:</span>
                      <span className="font-medium">{service.frequency}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Teenusepakkuja:</span>
                      <span className="font-medium">{service.provider}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Kontakt:</span>
                      <a
                        href={`tel:${service.contact}`}
                        className="font-medium text-custom-primary-teal hover:underline"
                      >
                        {service.contact}
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">Vajate abi või on küsimusi?</h3>
            <p className="text-sm text-muted-foreground mb-4">Võtke ühendust oma sotsiaaltöötajaga</p>
            <Button className="bg-custom-primary-teal text-white hover:bg-custom-primary-teal/90">
              <Phone className="mr-2 h-4 w-4" />
              Helista sotsiaaltöötajale
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
