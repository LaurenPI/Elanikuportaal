"use client"

import { Bell, Calendar, Home, Menu, Phone, Settings, User, FileText, MessageSquare, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

import ActivityCalendar from "@/components/client-portal/activity-calendar"
import MyServices from "@/components/client-portal/my-services"
import MyFeedback from "@/components/client-portal/my-feedback"
import { mockClientActivities } from "@/data/mock-client-activities"

export default function ClientPortal() {
  const [activeMenuItem, setActiveMenuItem] = useState("overview")

  // Get today's activities
  const today = new Date().toISOString().split("T")[0]
  const todaysActivities = mockClientActivities.filter((activity) => activity.date === today)
  const upcomingActivities = todaysActivities.filter((activity) => activity.status === "Planeeritud")

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr] bg-custom-light-grey">
      <div className="hidden border-r bg-white md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <img src="/images/new-logo.jpg" alt="Hoolduskompass logo" className="h-10 w-10 object-contain" />
              <span className="text-base">Hoolduskompass</span>
            </Link>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <button
                onClick={() => setActiveMenuItem("overview")}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-gray-900 text-left ${
                  activeMenuItem === "overview" ? "bg-custom-active-nav-bg text-custom-primary-teal" : "text-gray-700"
                }`}
              >
                <Home className="h-4 w-4" />
                Ülevaade
              </button>
              <button
                onClick={() => setActiveMenuItem("activities")}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-gray-900 text-left ${
                  activeMenuItem === "activities" ? "bg-custom-active-nav-bg text-custom-primary-teal" : "text-gray-700"
                }`}
              >
                <Calendar className="h-4 w-4" />
                Minu tegevused
                {upcomingActivities.length > 0 && (
                  <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-custom-primary-teal text-white">
                    {upcomingActivities.length}
                  </Badge>
                )}
              </button>
              <button
                onClick={() => setActiveMenuItem("data")}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-gray-900 text-left ${
                  activeMenuItem === "data" ? "bg-custom-active-nav-bg text-custom-primary-teal" : "text-gray-700"
                }`}
              >
                <User className="h-4 w-4" />
                Andmed
              </button>
              <button
                onClick={() => setActiveMenuItem("services")}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-gray-900 text-left ${
                  activeMenuItem === "services" ? "bg-custom-active-nav-bg text-custom-primary-teal" : "text-gray-700"
                }`}
              >
                <FileText className="h-4 w-4" />
                Minu teenused
              </button>
              <button
                onClick={() => setActiveMenuItem("feedback")}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-gray-900 text-left ${
                  activeMenuItem === "feedback" ? "bg-custom-active-nav-bg text-custom-primary-teal" : "text-gray-700"
                }`}
              >
                <MessageSquare className="h-4 w-4" />
                Tagasiside
              </button>
              <button
                onClick={() => setActiveMenuItem("contact")}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-gray-900 text-left ${
                  activeMenuItem === "contact" ? "bg-custom-active-nav-bg text-custom-primary-teal" : "text-gray-700"
                }`}
              >
                <Phone className="h-4 w-4" />
                Kontakt
              </button>
              <button
                onClick={() => setActiveMenuItem("settings")}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-gray-900 text-left ${
                  activeMenuItem === "settings" ? "bg-custom-active-nav-bg text-custom-primary-teal" : "text-gray-700"
                }`}
              >
                <Settings className="h-4 w-4" />
                Seaded
              </button>
            </nav>
          </div>
          <div className="p-4 border-t">
            <Button className="w-full bg-custom-primary-teal text-white hover:bg-custom-primary-teal/90">
              <Phone className="mr-2 h-4 w-4" />
              Helista abi
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-white px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="shrink-0 md:hidden bg-transparent">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Ava navigatsiooni menüü</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <nav className="grid gap-2 text-lg font-medium flex-1">
                <Link href="#" className="flex items-center gap-2 text-lg font-semibold px-4 py-2">
                  <img src="/images/new-logo.jpg" alt="Hoolduskompass logo" className="h-10 w-10 object-contain" />
                  <span>Hoolduskompass</span>
                </Link>
                <button
                  onClick={() => setActiveMenuItem("overview")}
                  className={`mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 hover:text-foreground text-left ${
                    activeMenuItem === "overview" ? "bg-muted text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <Home className="h-5 w-5" />
                  Ülevaade
                </button>
                <button
                  onClick={() => setActiveMenuItem("activities")}
                  className={`mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 hover:text-foreground text-left ${
                    activeMenuItem === "activities" ? "bg-muted text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <Calendar className="h-5 w-5" />
                  Minu tegevused
                </button>
                <button
                  onClick={() => setActiveMenuItem("data")}
                  className={`mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 hover:text-foreground text-left ${
                    activeMenuItem === "data" ? "bg-muted text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <User className="h-5 w-5" />
                  Andmed
                </button>
                <button
                  onClick={() => setActiveMenuItem("services")}
                  className={`mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 hover:text-foreground text-left ${
                    activeMenuItem === "services" ? "bg-muted text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <FileText className="h-5 w-5" />
                  Minu teenused
                </button>
                <button
                  onClick={() => setActiveMenuItem("feedback")}
                  className={`mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 hover:text-foreground text-left ${
                    activeMenuItem === "feedback" ? "bg-muted text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <MessageSquare className="h-5 w-5" />
                  Tagasiside
                </button>
                <button
                  onClick={() => setActiveMenuItem("contact")}
                  className={`mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 hover:text-foreground text-left ${
                    activeMenuItem === "contact" ? "bg-muted text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <Phone className="h-5 w-5" />
                  Kontakt
                </button>
              </nav>
              <div className="p-4 border-t">
                <Button className="w-full bg-custom-primary-teal text-white hover:bg-custom-primary-teal/90">
                  <Phone className="mr-2 h-4 w-4" />
                  Helista abi
                </Button>
              </div>
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1">
            <h2 className="text-lg font-semibold">Tere, Anna!</h2>
          </div>
          <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
            <Bell className="h-4 w-4" />
            <span className="sr-only">Teavitused</span>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Avatar" />
                  <AvatarFallback>AK</AvatarFallback>
                </Avatar>
                <span className="sr-only">Ava kasutaja menüü</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Anna Kask</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Logi välja</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          {activeMenuItem === "overview" && (
            <>
              <div className="flex items-center justify-between">
                <h1 className="text-lg font-semibold md:text-2xl">Ülevaade</h1>
              </div>

              <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Tänaseid tegevusi</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{todaysActivities.length}</div>
                    <p className="text-xs text-muted-foreground">{upcomingActivities.length} veel ees</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Aktiivseid teenuseid</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">3</div>
                    <p className="text-xs text-muted-foreground">Kõik teenused aktiivsed</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Järgmine visiit</CardTitle>
                    <User className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {upcomingActivities.length > 0 ? upcomingActivities[0].time : "-"}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {upcomingActivities.length > 0 ? upcomingActivities[0].title : "Tegevusi pole"}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Tänased tegevused</CardTitle>
                  <CardDescription>Teie tänased planeeritud tegevused</CardDescription>
                </CardHeader>
                <CardContent>
                  {todaysActivities.length > 0 ? (
                    <div className="space-y-4">
                      {todaysActivities.map((activity) => (
                        <div key={activity.id} className="flex items-center space-x-4 rounded-md border p-4">
                          <div className="flex-shrink-0">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-custom-primary-teal/10">
                              <Calendar className="h-5 w-5 text-custom-primary-teal" />
                            </div>
                          </div>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium leading-none">{activity.title}</p>
                              <Badge
                                variant={activity.status === "Lõpetatud" ? "default" : "secondary"}
                                className={activity.status === "Lõpetatud" ? "bg-custom-primary-teal text-white" : ""}
                              >
                                {activity.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{activity.description}</p>
                            {activity.worker && (
                              <p className="text-sm text-muted-foreground">Töötaja: {activity.worker}</p>
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {activity.time}
                            <br />
                            <span className="text-xs">{activity.duration}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center py-8 text-muted-foreground">Täna pole tegevusi planeeritud</p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Kiire abi</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button className="w-full justify-start bg-custom-primary-teal text-white hover:bg-custom-primary-teal/90">
                    <Phone className="mr-2 h-4 w-4" />
                    Helista sotsiaaltöötajale
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Calendar className="mr-2 h-4 w-4" />
                    Vaata kõiki tegevusi
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <FileText className="mr-2 h-4 w-4" />
                    Minu teenused
                  </Button>
                </CardContent>
              </Card>
            </>
          )}
          {activeMenuItem === "activities" && <ActivityCalendar />}
          {activeMenuItem === "data" && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Minu andmed</CardTitle>
                  <CardDescription>Teie isiklikud andmed ja kontaktinfo</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Isikuandmed */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Isikuandmed</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">Nimi</label>
                        <p className="text-base">Anna Kask</p>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">Sünniaeg</label>
                        <p className="text-base">10.03.1957 (67 aastat)</p>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">Telefoninumber</label>
                        <a href="tel:+37251234567" className="text-base text-custom-primary-teal hover:underline">
                          +372 5123 4567
                        </a>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">E-post</label>
                        <a
                          href="mailto:anna.kask@example.com"
                          className="text-base text-custom-primary-teal hover:underline"
                        >
                          anna.kask@example.com
                        </a>
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium text-muted-foreground">Aadress</label>
                        <p className="text-base">Pärnu mnt 15, Tallinn</p>
                      </div>
                    </div>
                  </div>

                  {/* Lähedased */}
                  <div className="pt-6 border-t">
                    <h3 className="text-lg font-semibold mb-4">Lähedased</h3>
                    <div className="space-y-4">
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <p className="font-medium">Mari Kask</p>
                              <p className="text-sm text-muted-foreground">Tütar</p>
                            </div>
                            <div className="text-right space-y-2">
                              <a
                                href="tel:+37253456789"
                                className="text-sm text-custom-primary-teal hover:underline block"
                              >
                                +372 5345 6789
                              </a>
                              <a
                                href="mailto:mari.kask@example.com"
                                className="text-sm text-custom-primary-teal hover:underline block"
                              >
                                mari.kask@example.com
                              </a>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <p className="font-medium">Peeter Kask</p>
                              <p className="text-sm text-muted-foreground">Poeg</p>
                            </div>
                            <div className="text-right space-y-2">
                              <a
                                href="tel:+37254567890"
                                className="text-sm text-custom-primary-teal hover:underline block"
                              >
                                +372 5456 7890
                              </a>
                              <a
                                href="mailto:peeter.kask@example.com"
                                className="text-sm text-custom-primary-teal hover:underline block"
                              >
                                peeter.kask@example.com
                              </a>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Minu teenused ja hooldusplaanid */}
              <Card>
                <CardHeader>
                  <CardTitle>Minu hooldusplaanid</CardTitle>
                  <CardDescription>Ülevaade teie aktiivsest hooldusplaanidest</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Card>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-lg font-semibold">Igapäevane hooldusplaan</h3>
                              <Badge className="bg-custom-primary-teal text-white">Aktiivne</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-4">
                              Põhiline igapäevane abi kodutöödes ja isiklikus hügieenis.
                            </p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">Alates:</span>
                            <span className="font-medium">15.01.2023</span>
                          </div>
                        </div>

                        <div className="pt-4 border-t">
                          <h4 className="font-medium mb-3">Ülesanded:</h4>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-custom-primary-teal" />
                              <span>Hommikune hügieen - Iga päev</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-custom-primary-teal" />
                              <span>Lõunasöögi valmistamine - Iga päev</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-custom-primary-teal" />
                              <span>Ravimite meeldetuletus - Iga päev</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-lg font-semibold">Transpordi tugi</h3>
                              <Badge className="bg-custom-primary-teal text-white">Aktiivne</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-4">
                              Abi arsti visiitidele ja poodi transportimisel.
                            </p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">Alates:</span>
                            <span className="font-medium">01.03.2023</span>
                          </div>
                        </div>

                        <div className="pt-4 border-t">
                          <h4 className="font-medium mb-3">Ülesanded:</h4>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-custom-primary-teal" />
                              <span>Transport arsti juurde - Vastavalt vajadusele</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-custom-primary-teal" />
                              <span>Abi poes käimisel - Kord nädalas</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>

              {/* Abi ja kontakt */}
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <h3 className="text-lg font-semibold mb-2">Vajate muudatusi oma andmetesse?</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Võtke ühendust oma sotsiaaltöötajaga andmete uuendamiseks
                    </p>
                    <Button className="bg-custom-primary-teal text-white hover:bg-custom-primary-teal/90">
                      <Phone className="mr-2 h-4 w-4" />
                      Helista sotsiaaltöötajale
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
          {activeMenuItem === "services" && <MyServices />}
          {activeMenuItem === "feedback" && <MyFeedback />}
          {activeMenuItem === "contact" && (
            <Card>
              <CardHeader>
                <CardTitle>Kontaktid</CardTitle>
                <CardDescription>Teie hoolduse kontaktisikud</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Sotsiaaltöötaja</h3>
                    <p className="text-sm mb-1">Mari Kask</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Phone className="h-4 w-4" />
                      <a href="tel:+37256789012" className="text-custom-primary-teal hover:underline">
                        +372 5678 9012
                      </a>
                    </div>
                    <Button className="w-full bg-custom-primary-teal text-white hover:bg-custom-primary-teal/90">
                      <Phone className="mr-2 h-4 w-4" />
                      Helista
                    </Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Koduteenus</h3>
                    <p className="text-sm mb-1">Tallinna Hoolekandeteenused</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Phone className="h-4 w-4" />
                      <a href="tel:+37260001111" className="text-custom-primary-teal hover:underline">
                        +372 6000 111
                      </a>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Phone className="mr-2 h-4 w-4" />
                      Helista
                    </Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Hädaabi</h3>
                    <p className="text-sm mb-2 text-muted-foreground">Kiire meditsiiniline abi</p>
                    <Button variant="destructive" className="w-full">
                      <Phone className="mr-2 h-4 w-4" />
                      Helista 112
                    </Button>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          )}
          {activeMenuItem === "settings" && (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <Settings className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h2 className="text-2xl font-semibold mb-2">Seaded</h2>
                <p className="text-muted-foreground">Teie kontoseaded ja eelistused</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
