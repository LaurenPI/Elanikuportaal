"use client"

import { Badge } from "@/components/ui/badge"

import { TabsContent } from "@/components/ui/tabs"

import { DropdownMenuLabel } from "@/components/ui/dropdown-menu"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu"
import {
  Calendar,
  Users,
  FileText,
  Search,
  Filter,
  Plus,
  MoreVertical,
  ChevronDown,
  Home,
  Clock,
  CheckCircle2,
  AlertCircle,
  User,
  Phone,
  MapPin,
  Edit,
  Eye,
  ClipboardList,
  Info,
  AlertTriangle,
  CheckCircle,
  MessageSquare,
  CheckCheck,
  Mail,
  Car,
  Sparkles,
  Shirt,
  Flower2,
  Flame,
  Settings,
  Send,
  ShoppingCart,
  UtensilsCrossed,
  Pill,
  ShoppingBag,
} from "lucide-react"
import Link from "next/link"
import ClientProfile from "@/components/client-profile"
import CarePlans from "@/components/care-plans"
import { mockClients as initialMockClients, type Client } from "@/data/mock-clients"
import { formatDate } from "@/lib/format-date"
import type { ServiceDetails } from "@/data/mock-services"
import SocialWorkerCalendar from "@/components/social-worker-calendar"
import { mockClientActivities } from "@/data/mock-client-activities"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

// Import calendar activities from the same source as the calendar
interface CalendarActivity {
  id: string
  date: string
  arrivalTime: string
  departureTime: string
  title: string
  client: string
  status: "Planeeritud" | "Lõpetatud" | "Pooleli"
  duration: string
  location: string
  caregiver: string
  notes?: string
}

const mockCalendarActivities: CalendarActivity[] = [
  // September 2025 - Tuesdays and Thursdays
  {
    id: "sep-tue-1",
    date: "2025-09-02",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - koristamine ja pesu",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Korteri koristamine ja pesu pesemine",
  },
  // ... rest of the activities from social-worker-calendar.tsx
  {
    id: "sep-thu-1",
    date: "2025-09-04",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ostud ja ravimid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Toiduainete ostmine ja ravimite toomine apteegist",
  },
  {
    id: "sep-tue-2",
    date: "2025-09-09",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - pesu ja dokumentide abi",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Pesu pesemine ja arvete tasumise abi",
  },
  {
    id: "sep-thu-2",
    date: "2025-09-11",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - koristamine ja küttepuud",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Vannitoa puhastus ja küttepuud tuppa toomine",
  },
  {
    id: "sep-tue-3",
    date: "2025-09-16",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ostud ja koristamine",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Toidukaupade ostmine ja köögi koristamine",
  },
  {
    id: "sep-thu-3",
    date: "2025-09-18",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - akende pesu ja ravimid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Akende pesemine ja ravimite korrastamine",
  },
  {
    id: "sep-tue-4",
    date: "2025-09-23",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - pesu ja dokumentid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Voodipesu vahetamine ja dokumentide täitmine",
  },
  {
    id: "sep-thu-4",
    date: "2025-09-25",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - koristamine ja küttepuud",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Üldine koristus ja küttepuud varud",
  },
  {
    id: "sep-tue-5",
    date: "2025-09-30",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ostud ja ravimid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Kuu lõpu ostud ja ravimite tellimine",
  },
  {
    id: "oct-thu-1",
    date: "2025-10-02",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - koristamine ja pesu",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Oktoobri alguse koristus ja pesu",
  },
  {
    id: "oct-tue-1",
    date: "2025-10-07",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ostud ja küttepuud",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Toiduainete ostmine ja küttepuude täiendamine",
  },
  {
    id: "oct-thu-2",
    date: "2025-10-09",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ravimid ja dokumentid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Ravimite toomine ja arvete korrastamine",
  },
  {
    id: "oct-tue-2",
    date: "2025-10-14",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - pesu ja koristamine",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Riiete pesemine ja vannitoa koristus",
  },
  {
    id: "oct-thu-3",
    date: "2025-10-16",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ostud ja akende pesu",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Toidukaupade ostmine ja akende pesemine",
  },
  {
    id: "oct-tue-3",
    date: "2025-10-21",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - küttepuud ja ravimid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Küttepuude toomine ja ravimite korrastamine",
  },
  {
    id: "oct-thu-4",
    date: "2025-10-23",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - koristamine ja pesu",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Nädala koristus ja voodipesu vahetamine",
  },
  {
    id: "oct-tue-4",
    date: "2025-10-28",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - ostud ja dokumentid",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Kuu lõpu ostud ja arvete makse",
  },
  {
    id: "oct-thu-5",
    date: "2025-10-30",
    arrivalTime: "10:00",
    departureTime: "11:30",
    title: "Koduteenus - pesu ja koristamine",
    client: "Anna Kask",
    status: "Planeeritud",
    duration: "1.5h",
    location: "Narva mnt 5, Tallinn",
    caregiver: "Kaire Mets",
    notes: "Oktoobri lõpu pesu ja üldine koristus",
  },
]

interface Service {
  id: string
  name: string
  description: string
  category: "included" | "additional"
  price?: string
  shortDescription?: string
  fullDescription?: string
  frequency?: string
  conditions?: string[]
  requirements?: string[]
  benefits?: string[]
}

const availableServices: Service[] = [
  {
    id: "1",
    name: "Koduteenus",
    description: "Igapäevane abi kodus: isiklik hügieen, toitlustamine, majapidamistööd",
    category: "included",
    shortDescription: "Igakülgne abi kodus igapäevaste toimingutega.",
    fullDescription:
      "Koduteenus sisaldab abi isiklikus hügieenis, toitlustamises, koduste tööde tegemises ning ravimite meeldetuletustes.",
    frequency: "Päevane",
    conditions: [
      "Tagada kliendi turvalisus ja heaolu.",
      "Järgida kliendi individuaalset hooldusplaani.",
      "Hoida kliendi privaatsust ja konfidentsiaalsust.",
      "Teavitada hooldusjuhti kõikidest muudatustest kliendi seisundis.",
    ],
    requirements: ["Kehtiv isikut tõendav dokument.", "Eelnev kogemus hooldustöös (soovitav)."],
    benefits: [
      "Parem elukvaliteet ja iseseisvus kodus.",
      "Regulaarne abi igapäevaste toimingutega.",
      "Vähendab stressi ja muret hooldust vajavale isikule ja tema perele.",
    ],
  },
  {
    id: "2",
    name: "Isikuhooldus",
    description: "Pesemine, riietumine ja isikliku hügieeni abi",
    category: "included",
    shortDescription: "Põhjalik abi isikliku hügieeni ja riietumise eest.",
    fullDescription:
      "Isikuhooldus hõlmab abi pesemisel, tualetis käimisel, riietumisel ja muude isikliku hügieeni toimingutega.",
    frequency: "Vastavalt vajadusele",
    conditions: [
      "Kõik isikuhooldustoimingud tuleb läbi viia vastavalt kliendi erivajadustele ja eelistustele.",
      "Kasutada ainult hügieenilisi vahendeid ja järgida kätehügieeni reegleid.",
      "Tagada kliendi inimväärikuse austamine.",
    ],
    requirements: ["Erihooldusvahendid (vajadusel)."],
    benefits: [
      "Tagab puhtuse ja värskustunde.",
      "Suurendab kliendi enesetunnet ja enesekindlust.",
      "Aitab vältida terviseprobleeme, mis on seotud hügieeni puudulikkusega.",
    ],
  },
  {
    id: "3",
    name: "Toitlustamine",
    description: "Soe toit koju toimetamine iga päev",
    category: "included",
    shortDescription: "Maitsev ja tervislik toit otse koju iga päev.",
    fullDescription:
      "Pakume iga päev sooja ja tasakaalustatud toidu koju toimetamise teenust, arvestades kliendi toitumisvajadusi ja eelistusi.",
    frequency: "Päevane",
    conditions: [
      "Tellimused esitada vähemalt 24 tundi ette.",
      "Arvestada kliendi allergiate ja eridieetidega.",
      "Tagada toidu ohutu ja õigeaegne kohaletoimetamine.",
    ],
    requirements: ["Toitumisalased erisoovid (märgi tellimuses)."],
    benefits: [
      "Mugav ja tervislik toitumine ilma vaeva nägemata.",
      "Tagab vajalike toitainete saamise.",
      "Säästab aega ja vaeva söögitegemisel.",
    ],
  },
  {
    id: "4",
    name: "Ravimite meeldetuletus",
    description: "Abi ravimite võtmisel ja meeldetuletused",
    category: "included",
    shortDescription: "Abistame ravimite õigeaegse võtmisega.",
    fullDescription: "Osutame abi ravimite õigeaegsel võtmisel, andes meeldetuletusi ja jälgides ravigraafikuid.",
    frequency: "Pidev",
    conditions: [
      "Ravimid peavad olema kliendi poolt varutud.",
      "Hoolduse töötaja ei paku meditsiinilist nõustamist ravimite kohta.",
      "Järgida täpselt ravimite manustamise juhiseid.",
    ],
    benefits: [
      "Tagab ravimite õigeaegse ja korrapärase tarbimise.",
      "Aitab vältida annustamisvigu ja unustamist.",
      "Toetab ravi edukust ja kliendi tervist.",
    ],
  },
  {
    id: "5",
    name: "Transport",
    description: "Transport arsti juurde, poodi või muudesse vajalikutesse kohtadesse",
    category: "additional",
    price: "15€/sõit",
    shortDescription: "Turvaline transport arsti vastuvõtule või muudesse asutusse.",
    fullDescription:
      "Pakume transporti arsti juurde, apteeki, poodi või muudesse vajalikutesse kohtadesse. Sõit sisaldab autojuhti ja vajadusel abistamist autosse sisenemisel/väljumisel.",
    frequency: "Vastavalt vajadusele",
    conditions: [
      "Transpordisoovist tuleb teatada vähemalt 24 tundi ette.",
      "Sõidu kestus ja sihtkoht lepitakse eelnevalt kokku.",
      "Transporditeenus ei sisalda kliendi saatmist teenuse osutamise ajal (nt arsti kabinetti).",
    ],
    requirements: ["Vajadusel abi liikumisel."],
    benefits: [
      "Kindlustab kliendi liikumisvajaduse täitmise.",
      "Mugav ja turvaline viis liikumiseks.",
      "Võimaldab jätkata aktiivset elu.",
    ],
  },
  {
    id: "6",
    name: "Koristusteenus",
    description: "Põhjalik koristus kodus kord nädalas",
    category: "additional",
    price: "25€/kord",
    shortDescription: "Põhjalik kodukoristus, et tagada puhtus ja mugavus.",
    fullDescription:
      "T pakume põhjalikku koristusteenust, mis sisaldab tolmu pühkimist, põrandate pesemist, akende puhastamist ja sanitaarruumide desinfitseerimist.",
    frequency: "Kord nädalas",
    conditions: [
      "Põhjalik koristus hõlmab kõiki koduseid ruume.",
      "Koristustööde kestus sõltub kodu suurusest ja seisukorrast.",
      "Kliendi poolt on vajalikud koristusvahendid (kokkuleppel kliendiga).",
    ],
    requirements: ["Puhastusvahendid ja -tarvikud."],
    benefits: [
      "Hoia oma kodu alati laitmatult puhtana.",
      "Säästa aega ja energiat koristamiselt.",
      "Loo endale meeldivam ja tervislikum elukeskkond.",
    ],
  },
  // REMOVED SERVICE: Pesu pesemine (id: "7")
  {
    id: "8",
    name: "Aiatööd",
    description: "Muruniitmine, lillede kastmine ja aiatööd",
    category: "additional",
    price: "30€/kord",
    shortDescription: "Aitab hoida teie aia korras.",
    fullDescription:
      "Pakume aiatööde teenust, sealhulhulugemismuruniitmist, lillede kastmist, umbrohutõrjet ja muud väiksemat aiatööd.",
    frequency: "Vastavalt vajadusele",
    conditions: [
      "Aiatööde kestus sõltub tööde mahust.",
      "Kliendi poolt on vajalikud aiatööriistad (kokkuleppel kliendiga).",
      "Teenus ei sisalda professionaalset haljastust või puude langetamist.",
    ],
    requirements: ["Aiatööriistad."],
    benefits: [
      "Hoia oma aed alati kaunis ja hooldatud.",
      "Naudi oma koduümbruse rohelust.",
      "Säästa aega ja vaeva aiatöödel.",
    ],
  },
  // REMOVED SERVICE: Ööhooldus (id: "9")
  // New services
  {
    id: "10",
    name: "Pesu pesema panemine",
    description: "Pesu pesemine ja kuivatamine",
    category: "additional",
    price: "15€/kord",
    shortDescription: "Regulaarne pesu pesemine ja kuivatamine.",
    fullDescription: "Teenus hõlmab riiete ja voodipesu pesemist ning kuivatamist vastavalt kliendi vajadustele.",
    frequency: "Vastavalt vajadusele",
    conditions: [
      "Pesu kogus ei tohi ületada pesumasina mahutavust.",
      "Erihooldust vajav pesu tuleb eraldi märkida.",
      "Kliendi poolt on vajalikud pesuvahendid.",
    ],
    requirements: ["Pesuvahendid ja pesumasin."],
    benefits: ["Regulaarne ja puhas pesu.", "Säästab aega ja vaeva.", "Professionaalne käsitlus."],
  },
  {
    id: "11",
    name: "Küttematerjaliga varustamise korraldamine",
    description: "Küttepuude ja muude küttematerjalide hankimine",
    category: "additional",
    price: "20€/kord",
    shortDescription: "Küttematerjalide hankimine ja ladustamine.",
    fullDescription: "Pakume abi küttepuude, brikettide või muude küttematerjalide hankimisel ja koju toimetamisel.",
    frequency: "Vastavalt vajadusele",
    conditions: [
      "Tellimus tuleb esitada vähemalt 48 tundi ette.",
      "Ladustamiskoht peab olema eelnevalt kokku lepitud.",
      "Teenus ei sisalda küttematerjalide hinda.",
    ],
    requirements: ["Sobiv ladustamiskoht kodus."],
    benefits: ["Tagab piisavad küttevaru.", "Mugav ja turvaline tarnimine.", "Säästab füüsilist vaeva."],
  },
  {
    id: "12",
    name: "Abistamine tervishoiu-, finants-, sotsiaal- ja muul asjaajamisel ameti- ja teenindusasutustes",
    description: "Abi dokumentide täitmisel ja asjaajamisel ametiasutustes",
    category: "additional",
    price: "25€/kord",
    shortDescription: "Professionaalne abi dokumentide ja asjaajamisega ametiasutustes.",
    fullDescription:
      "Pakume abi tervishoiu-, finants-, sotsiaal- ja muude dokumentide täitmisel ning asjaajamisel ametiasutustes. Teenus hõlmab saatmist asutustesse, dokumentide ettevalmistamist ja täitmist ning nõustamist.",
    frequency: "Vastavalt vajadusele",
    conditions: [
      "Teenuse tellimisest tuleb teatada vähemalt 48 tundi ette.",
      "Kõik vajalikud dokumendid ja volitused peavad olema ette valmistatud.",
      "Teenus ei sisalda juriidilist nõustamist.",
    ],
    requirements: ["Isikut tõendavad dokumendid.", "Vajalikud volitused (vajadusel)."],
    benefits: [
      "Professionaalne abi keeruliste dokumentidega.",
      "Säästab aega ja vähendab stressi.",
      "Tagab dokumentide õige täitmise.",
    ],
  },
  {
    id: "13",
    name: "Toiduainete toomine",
    description: "Toiduainete ostmine ja koju toimetamine",
    category: "additional",
    price: "20€/kord",
    shortDescription: "Mugav toiduainete ostmine ja koju toimetamine.",
    fullDescription:
      "Pakume teenust, kus ostame teie eest toiduained ja toimetame need koju. Teenus hõlmab ostunimekirja järgi<bos>ostlemist ja kaupade koju toimetamist.",
    requirements: ["Ostunimekiri.", "Raha või maksekaart toiduainete ostmiseks."],
    benefits: [
      "Säästab aega ja vaeva poes käimisel.",
      "Tagab vajalike toiduainete kättesaadavuse.",
      "Mugav ja turvaline teenus.",
    ],
  },
]

interface Notification {
  id: string
  type: "urgent" | "warning" | "success" | "info" | "message"
  title: string
  message: string
  time: string
  read: boolean
  sender?: string
  senderRole?: "caregiver" | "nurse" | "system"
  replies?: { sender: string; message: string; time: string; isClient?: boolean }[]
  priority?: "high" | "normal" | "low"
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "message",
    title: "Sõnum hooldajalt",
    message: "Tere Anna! Homme tulen kell 10:00 toidupoodi aitama. Kas on midagi konkreetset vaja osta?",
    time: "2 tundi tagasi",
    read: false,
    sender: "Kaire Mets",
    senderRole: "caregiver",
    replies: [],
    priority: "normal",
  },
  {
    id: "2",
    type: "warning",
    title: "Hooldusplaani uuendamine",
    message: "Hooldusplaan aegub 5 päeva pärast",
    time: "Täna 10:00",
    read: false,
    senderRole: "system",
    priority: "high",
  },
  {
    id: "3",
    type: "message",
    title: "Sõnum õelt",
    message: "Palun meeldetuletuseks - reedel on arsti aeg kell 14:30. Tulen Teid viima.",
    time: "Eile 16:30",
    read: false,
    sender: "Mari Kask",
    senderRole: "nurse",
    replies: [],
    priority: "high",
  },
  {
    id: "4",
    type: "success",
    title: "Külastus lõpetatud",
    message: "Hommikune külastus edukalt lõpetatud",
    time: "Täna 08:45",
    read: true,
    senderRole: "system",
    priority: "low",
  },
  {
    id: "5",
    type: "info",
    title: "Ravimite meeldetuletus",
    message: "Meeldetuletus ravimite võtmiseks täna õhtul kell 20:00",
    time: "Täna 12:00",
    read: true,
    senderRole: "system",
    priority: "normal",
  },
  {
    id: "6",
    type: "message",
    title: "Sõnum hooldajalt",
    message: "Tänan! Homme saame siis koos käia. Näeme homme hommikul!",
    time: "3 päeva tagasi",
    read: true,
    sender: "Kaire Mets",
    senderRole: "caregiver",
    replies: [
      { sender: "Anna Kask", message: "Aitäh info eest! Näeme homme.", time: "3 päeva tagasi", isClient: true },
    ],
    priority: "normal",
  },
]

// Quick reply templates
const quickReplies = ["Aitäh!", "Oleme ühenduses", "Jah, sobib", "Ei, ei sobi", "Küsin hiljem"]

export default function Component() {
  const [activeMenuItem, setActiveMenuItem] = useState("overview")
  const [clients, setClients] = useState<Client[]>(initialMockClients)
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null)
  const [dataViewClientId, setDataViewClientId] = useState<string>(clients[0]?.id || "")
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [selectedService, setSelectedService] = useState<ServiceDetails | null>(null)
  const [viewMode, setViewMode] = useState("month")

  // Enhanced notification state
  const [replyDialogOpen, setReplyDialogOpen] = useState(false)
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null)
  const [replyText, setReplyText] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [notificationFilter, setNotificationFilter] = useState<"all" | "messages" | "alerts">("all")
  const [activeTab, setActiveTab] = useState<"unread" | "all">("unread")
  const [quickReplyMode, setQuickReplyMode] = useState<string | null>(null)
  const [quickReplyText, setQuickReplyText] = useState("")
  const [showConditions, setShowConditions] = useState(false) // Added state for showConditions

  const handleViewClientProfile = (clientId: string) => {
    setSelectedClientId(clientId)
    setActiveMenuItem("client-profile")
  }

  const handleBackToClients = () => {
    setSelectedClientId(null)
    setActiveMenuItem("overview")
  }

  const handleUpdateClient = (updatedClient: Client) => {
    setClients((prevClients) => prevClients.map((client) => (client.id === updatedClient.id ? updatedClient : client)))
  }

  const handleMarkAsRead = (notificationId: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n)))
  }

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const handleReply = (notificationId: string, replyMessage: string) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === notificationId
          ? {
              ...n,
              read: true,
              replies: [
                ...(n.replies || []),
                {
                  sender: "Anna Kask",
                  message: replyMessage,
                  time: "Äsja",
                  isClient: true,
                },
              ],
            }
          : n,
      ),
    )
    setReplyText("")
    setReplyDialogOpen(false)
    setQuickReplyMode(null)
    setQuickReplyText("")
  }

  const openReplyDialog = (notification: Notification) => {
    setSelectedNotification(notification)
    setReplyDialogOpen(true)
  }

  const handleQuickReply = (notificationId: string, template: string) => {
    handleReply(notificationId, template)
  }

  const toggleQuickReply = (notificationId: string) => {
    setQuickReplyMode(quickReplyMode === notificationId ? null : notificationId)
    setQuickReplyText("")
  }

  const currentClient = selectedClientId ? clients.find((c) => c.id === selectedClientId) : null
  const dataViewClient = clients.find((c) => c.id === dataViewClientId)
  const currentOverviewClient = clients[0]

  const includedServices = availableServices.filter((s) => s.category === "included")
  const additionalServices = availableServices.filter((s) => s.category === "additional")

  // Enhanced filtering
  const filteredNotifications = notifications.filter((n) => {
    // Search filter
    const matchesSearch =
      searchQuery === "" ||
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.sender?.toLowerCase().includes(searchQuery.toLowerCase())

    // Category filter
    const matchesCategory =
      notificationFilter === "all" ||
      (notificationFilter === "messages" && n.type === "message") ||
      (notificationFilter === "alerts" && n.type !== "message")

    // Tab filter
    const matchesTab = activeTab === "all" || (activeTab === "unread" && !n.read)

    return matchesSearch && matchesCategory && matchesTab
  })

  const unreadNotifications = notifications.filter((n) => !n.read).length
  const unreadMessages = notifications.filter((n) => !n.read && n.type === "message").length

  const getNotificationIcon = (type: Notification["type"]) => {
    switch (type) {
      case "urgent":
        return <AlertTriangle className="h-5 w-5 text-accent" />
      case "warning":
        return <AlertCircle className="h-5 w-5 text-accent" />
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "message":
        return <MessageSquare className="h-5 w-5 text-[#227685]" />
      case "info":
        return <Info className="h-5 w-5 text-primary" />
    }
  }

  const getSenderInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
  }

  const groupNotificationsByDate = (notifs: Notification[]) => {
    const today: Notification[] = []
    const yesterday: Notification[] = []
    const earlier: Notification[] = []

    notifs.forEach((n) => {
      if (n.time.includes("tundi tagasi") || n.time.includes("Täna")) {
        today.push(n)
      } else if (n.time.includes("Eile")) {
        yesterday.push(n)
      } else {
        earlier.push(n)
      }
    })

    return { today, yesterday, earlier }
  }

  const groupedNotifications = groupNotificationsByDate(filteredNotifications)

  // Dummy data for service conditions and activities (to be replaced with actual data)
  const serviceConditions = {
    Koduteenus: [
      "Põhiline kodukoristus sisaldab tolmu pühkimist, põrandate pesemist, sanitaartehnika puhastamist.",
      "Pesemine toimub vastavalt kokkulepitud ajakavale.",
      "Toitlustamine hõlmab söögi valmistamist või koju toimetamist.",
      "Ravimite meeldetuletus on juhis, mitte otsene manustamine.",
    ],
  }

  // Updated activities array
  const activities = [
    {
      id: "1",
      name: "Toidupoe külastus koos kliendiga",
      description: "Abistamine toidupoes ostlemisel ja kaupade valimisel",
      checked: false, // Added for DropdownMenuCheckboxItem
    },
    {
      id: "2",
      name: "Sooja lõunasöögi toomine",
      description: "Igapäevane sooja toidu kojutoimetamine",
      checked: false,
    },
    { id: "3", name: "Kerge koristus", description: "Põhiline kodukoristus ja korrashoiu abi", checked: false },
    { id: "6", name: "Ravimite toomine", description: "Ravimite toomine apteegist ja korrastamine", checked: false },
    // Added Toiduainete toomine to activities array
    { id: "7", name: "Toiduainete toomine", description: "Toiduainete ostmine ja koju toimetamine", checked: false },
  ]

  return (
    <div className="min-h-screen w-full bg-gray-50">
      {/* Mobile Menu */}
      <div className="md:hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-md grid grid-cols-4 p-2 rounded-t-3xl">
            <TabsTrigger value="overview" className="gap-2 rounded-xl">
              <Home className="h-5 w-5" />
              <span className="text-xs">Ülevaade</span>
            </TabsTrigger>
            <TabsTrigger value="clients" className="gap-2 rounded-xl">
              <Users className="h-5 w-5" />
              <span className="text-xs">Kliendid</span>
            </TabsTrigger>
            <TabsTrigger value="calendar" className="gap-2 rounded-xl">
              <Calendar className="h-5 w-5" />
              <span className="text-xs">Kalender</span>
            </TabsTrigger>
            <TabsTrigger value="care-plans" className="gap-2 rounded-xl">
              <FileText className="h-5 w-5" />
              <span className="text-xs">Plaanid</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="pb-20">
            {" "}
            {/* Add padding to prevent content from being hidden */}
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold mb-1">Ülevaade</h1>
                <p className="text-muted-foreground">Tere tulemast tagasi, Anna!&nbsp;</p>
              </div>

              {/* Enhanced Teavitused with tabs and filters */}
              <Card className="shadow-sm border-gray-200 rounded-2xl">
                <CardHeader className="pb-3">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          Teavitused ja sõnumid
                          {unreadNotifications > 0 && (
                            <Badge className="bg-[#227685] text-white">{unreadNotifications} uut</Badge>
                          )}
                        </CardTitle>
                        <CardDescription className="mt-1">Viimased teated ja vestlused</CardDescription>
                      </div>
                      {unreadNotifications > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleMarkAllAsRead}
                          className="text-[#227685] hover:bg-[#227685]/10"
                        >
                          <CheckCheck className="h-4 w-4 mr-2" />
                          Märgi kõik loetuks
                        </Button>
                      )}
                    </div>

                    {/* Search and Tabs in same row */}
                    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                      {/* Search */}
                      <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Otsi teavitusi..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-9"
                        />
                      </div>

                      {/* Tabs aligned to the right */}
                      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "unread" | "all")}>
                        <TabsList className="grid w-full grid-cols-2 max-w-[300px]">
                          <TabsTrigger value="unread" className="data-[state=active]:bg-[#227685] text-white">
                            Lugemata ({notifications.filter((n) => !n.read).length})
                          </TabsTrigger>
                          <TabsTrigger value="all" className="data-[state=active]:bg-[#227685]">
                            Kõik ({notifications.length})
                          </TabsTrigger>
                        </TabsList>
                      </Tabs>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {filteredNotifications.length === 0 ? (
                    <div className="text-center py-12">
                      <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-3 opacity-50" />
                      <p className="text-muted-foreground">
                        {searchQuery
                          ? "Otsingu tulemusi ei leitud"
                          : activeTab === "unread"
                            ? "Pole uusi teavitusi"
                            : "Teavitusi ei ole"}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Today */}
                      {groupedNotifications.today.length > 0 && (
                        <div>
                          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Täna</h3>
                          <div className="space-y-3">
                            {groupedNotifications.today.map((notification) => (
                              <div
                                key={notification.id}
                                className={`group p-4 rounded-xl border transition-all hover:shadow-md ${
                                  !notification.read ? "bg-[#227685]/5 border-[#227685]/20" : "bg-white border-gray-200"
                                }`}
                              >
                                <div className="flex gap-3">
                                  {/* Avatar or Icon */}
                                  {notification.sender ? (
                                    <Avatar className="h-10 w-10 flex-shrink-0">
                                      <AvatarFallback
                                        className={`${
                                          notification.senderRole === "caregiver"
                                            ? "bg-[#227685] text-white"
                                            : "bg-[#7fb2b7] text-white"
                                        }`}
                                      >
                                        {getSenderInitials(notification.sender)}
                                      </AvatarFallback>
                                    </Avatar>
                                  ) : (
                                    <div className="flex-shrink-0 mt-0.5">{getNotificationIcon(notification.type)}</div>
                                  )}

                                  {/* Content */}
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                          <p className="font-semibold text-sm">{notification.title}</p>
                                          {notification.priority === "high" && (
                                            <Badge
                                              variant="destructive"
                                              className="h-5 text-xs bg-accent text-accent-foreground"
                                            >
                                              Oluline
                                            </Badge>
                                          )}
                                          {!notification.read && (
                                            <span className="flex h-2 w-2 rounded-full bg-[#227685]" />
                                          )}
                                        </div>
                                        {notification.sender && (
                                          <p className="text-xs text-muted-foreground">
                                            {notification.senderRole === "caregiver" ? "Hooldaja" : "Õde"}:{" "}
                                            {notification.sender}
                                          </p>
                                        )}
                                      </div>
                                      <div className="flex items-center gap-2 text-xs text-muted-foreground flex-shrink-0">
                                        <Clock className="h-3 w-3" />
                                        {notification.time}
                                      </div>
                                    </div>

                                    <p className="text-sm text-muted-foreground mt-2">{notification.message}</p>

                                    {/* Replies */}
                                    {notification.replies && notification.replies.length > 0 && (
                                      <div className="mt-3 space-y-2">
                                        {notification.replies.map((reply, idx) => (
                                          <div
                                            key={idx}
                                            className={`p-3 rounded-lg text-sm ${
                                              reply.isClient
                                                ? "bg-[#227685]/10 border border-[#227685]/20 ml-4"
                                                : "bg-gray-50 border border-gray-200"
                                            }`}
                                          >
                                            <div className="flex items-center gap-2 mb-1">
                                              <p
                                                className={`text-xs font-semibold ${
                                                  reply.isClient ? "text-[#227685]" : "text-muted-foreground"
                                                }`}
                                              >
                                                {reply.sender}
                                              </p>
                                              <span className="text-xs text-muted-foreground">{reply.time}</span>
                                            </div>
                                            <p className="text-sm">{reply.message}</p>
                                          </div>
                                        ))}
                                      </div>
                                    )}

                                    {/* Actions */}
                                    <div className="flex items-center gap-2 mt-3">
                                      {notification.type === "message" && (
                                        <>
                                          <Button
                                            size="sm"
                                            variant="ghost"
                                            onClick={() => openReplyDialog(notification)}
                                            className="h-8 text-xs text-[#227685] hover:bg-[#227685]/10"
                                          >
                                            <MessageSquare className="h-3 w-3 mr-1" />
                                            Vasta
                                          </Button>
                                        </>
                                      )}
                                      {!notification.read && (
                                        <Button
                                          size="sm"
                                          variant="ghost"
                                          onClick={() => handleMarkAsRead(notification.id)}
                                          className="h-8 text-xs hover:bg-gray-100"
                                        >
                                          <CheckCircle className="h-3 w-3 mr-1" />
                                          Märgi loetuks
                                        </Button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Yesterday */}
                      {groupedNotifications.yesterday.length > 0 && (
                        <div>
                          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Eile</h3>
                          <div className="space-y-3">
                            {groupedNotifications.yesterday.map((notification) => (
                              <div
                                key={notification.id}
                                className={`group p-4 rounded-xl border transition-all hover:shadow-md ${
                                  !notification.read ? "bg-[#227685]/5 border-[#227685]/20" : "bg-white border-gray-200"
                                }`}
                              >
                                <div className="flex gap-3">
                                  {notification.sender ? (
                                    <Avatar className="h-10 w-10 flex-shrink-0">
                                      <AvatarFallback
                                        className={`${
                                          notification.senderRole === "caregiver"
                                            ? "bg-[#227685] text-white"
                                            : "bg-[#7fb2b7] text-white"
                                        }`}
                                      >
                                        {getSenderInitials(notification.sender)}
                                      </AvatarFallback>
                                    </Avatar>
                                  ) : (
                                    <div className="flex-shrink-0 mt-0.5">{getNotificationIcon(notification.type)}</div>
                                  )}

                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                          <p className="font-semibold text-sm">{notification.title}</p>
                                          {notification.priority === "high" && (
                                            <Badge
                                              variant="destructive"
                                              className="h-5 text-xs bg-accent text-accent-foreground"
                                            >
                                              Oluline
                                            </Badge>
                                          )}
                                          {!notification.read && (
                                            <span className="flex h-2 w-2 rounded-full bg-[#227685]" />
                                          )}
                                        </div>
                                        {notification.sender && (
                                          <p className="text-xs text-muted-foreground">
                                            {notification.senderRole === "caregiver" ? "Hooldaja" : "Õde"}:{" "}
                                            {notification.sender}
                                          </p>
                                        )}
                                      </div>
                                      <div className="flex items-center gap-2 text-xs text-muted-foreground flex-shrink-0">
                                        <Clock className="h-3 w-3" />
                                        {notification.time}
                                      </div>
                                    </div>

                                    <p className="text-sm text-muted-foreground mt-2">{notification.message}</p>

                                    {notification.replies && notification.replies.length > 0 && (
                                      <div className="mt-3 space-y-2">
                                        {notification.replies.map((reply, idx) => (
                                          <div
                                            key={idx}
                                            className={`p-3 rounded-lg text-sm ${
                                              reply.isClient
                                                ? "bg-[#227685]/10 border border-[#227685]/20 ml-4"
                                                : "bg-gray-50 border border-gray-200"
                                            }`}
                                          >
                                            <div className="flex items-center gap-2 mb-1">
                                              <p
                                                className={`text-xs font-semibold ${
                                                  reply.isClient ? "text-[#227685]" : "text-muted-foreground"
                                                }`}
                                              >
                                                {reply.sender}
                                              </p>
                                              <span className="text-xs text-muted-foreground">{reply.time}</span>
                                            </div>
                                            <p className="text-sm">{reply.message}</p>
                                          </div>
                                        ))}
                                      </div>
                                    )}

                                    <div className="flex items-center gap-2 mt-3">
                                      {notification.type === "message" && (
                                        <>
                                          <Button
                                            size="sm"
                                            variant="ghost"
                                            onClick={() => openReplyDialog(notification)}
                                            className="h-8 text-xs text-[#227685] hover:bg-[#227685]/10"
                                          >
                                            <MessageSquare className="h-3 w-3 mr-1" />
                                            Vasta
                                          </Button>
                                        </>
                                      )}
                                      {!notification.read && (
                                        <Button
                                          size="sm"
                                          variant="ghost"
                                          onClick={() => handleMarkAsRead(notification.id)}
                                          className="h-8 text-xs hover:bg-gray-100"
                                        >
                                          <CheckCircle className="h-3 w-3 mr-1" />
                                          Märgi loetuks
                                        </Button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Earlier */}
                      {groupedNotifications.earlier.length > 0 && (
                        <div>
                          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Varasemad</h3>
                          <div className="space-y-3">
                            {groupedNotifications.earlier.map((notification) => (
                              <div
                                key={notification.id}
                                className="group p-4 rounded-xl border bg-white border-gray-200 transition-all hover:shadow-md"
                              >
                                <div className="flex gap-3">
                                  {notification.sender ? (
                                    <Avatar className="h-10 w-10 flex-shrink-0">
                                      <AvatarFallback
                                        className={`${
                                          notification.senderRole === "caregiver"
                                            ? "bg-[#227685] text-white"
                                            : "bg-[#7fb2b7] text-white"
                                        }`}
                                      >
                                        {getSenderInitials(notification.sender)}
                                      </AvatarFallback>
                                    </Avatar>
                                  ) : (
                                    <div className="flex-shrink-0 mt-0.5">{getNotificationIcon(notification.type)}</div>
                                  )}

                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                          <p className="font-semibold text-sm">{notification.title}</p>
                                        </div>
                                        {notification.sender && (
                                          <p className="text-xs text-muted-foreground">
                                            {notification.senderRole === "caregiver" ? "Hooldaja" : "Õde"}:{" "}
                                            {notification.sender}
                                          </p>
                                        )}
                                      </div>
                                      <div className="flex items-center gap-2 text-xs text-muted-foreground flex-shrink-0">
                                        <Clock className="h-3 w-3" />
                                        {notification.time}
                                      </div>
                                    </div>

                                    <p className="text-sm text-muted-foreground mt-2">{notification.message}</p>

                                    {notification.replies && notification.replies.length > 0 && (
                                      <div className="mt-3 space-y-2">
                                        {notification.replies.map((reply, idx) => (
                                          <div
                                            key={idx}
                                            className={`p-3 rounded-lg text-sm ${
                                              reply.isClient
                                                ? "bg-[#227685]/10 border border-[#227685]/20 ml-4"
                                                : "bg-gray-50 border border-gray-200"
                                            }`}
                                          >
                                            <div className="flex items-center gap-2 mb-1">
                                              <p
                                                className={`text-xs font-semibold ${
                                                  reply.isClient ? "text-[#227685]" : "text-muted-foreground"
                                                }`}
                                              >
                                                {reply.sender}
                                              </p>
                                              <span className="text-xs text-muted-foreground">{reply.time}</span>
                                            </div>
                                            <p className="text-sm">{reply.message}</p>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Large Metric Cards */}
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="shadow-sm border-gray-200 rounded-2xl">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-lg">Tänased tegevused</CardTitle>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="p-2 bg-[#7fb2b7] rounded-lg hover:bg-[#688ba5]"
                        onClick={() => setActiveMenuItem("calendar")}
                      >
                        <Calendar className="h-5 w-5 text-white" />
                      </Button>
                    </div>
                    <CardDescription>
                      {mockCalendarActivities.filter((a) => a.date === new Date().toISOString().split("T")[0]).length}{" "}
                      tegevust planeeritud tänaseks
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockCalendarActivities
                        .filter((a) => a.date === new Date().toISOString().split("T")[0])
                        .slice(0, 3)
                        .map((activity) => (
                          <button
                            key={activity.id}
                            onClick={() => setActiveMenuItem("calendar")}
                            className="w-full flex items-center gap-3 p-3 rounded-lg bg-blue-50/50 border border-blue-100 hover:bg-blue-50 hover:border-[#227685] transition-colors cursor-pointer"
                          >
                            <div className="flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0 bg-secondary">
                              <Clock className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1 min-w-0 text-left">
                              <p className="font-medium text-sm">
                                {activity.arrivalTime} - {activity.departureTime}
                              </p>
                              <p className="text-sm text-muted-foreground truncate">{activity.title}</p>
                              <p className="text-xs text-muted-foreground">{activity.client}</p>
                            </div>
                            <Badge
                              variant={activity.status === "Lõpetatud" ? "default" : "secondary"}
                              className={
                                activity.status === "Lõpetatud" ? "bg-[#7fb2b7] text-white" : "bg-[#227685] text-white"
                              }
                            >
                              {activity.status}
                            </Badge>
                          </button>
                        ))}
                      {mockCalendarActivities.filter((a) => a.date === new Date().toISOString().split("T")[0])
                        .length === 0 && (
                        <div className="text-center py-8">
                          <p className="text-sm text-muted-foreground">Täna pole tegevusi planeeritud</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm border-gray-200 rounded-2xl">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-lg">Vajab tähelepanu</CardTitle>
                      {/* Using accent color for attention icon */}
                      <div className="p-2 bg-accent/10 rounded-lg">
                        <AlertCircle className="h-5 w-5 text-accent" />
                      </div>
                    </div>
                    <CardDescription>
                      {notifications.filter((n) => n.type === "urgent" || n.type === "warning").length} kiireloomulist
                      teadet
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {notifications
                        .filter((n) => n.type === "urgent" || n.type === "warning")
                        .slice(0, 3)
                        .map((notification) => (
                          <div
                            key={notification.id}
                            className="flex items-start gap-3 p-3 rounded-lg bg-accent/5 border border-accent/20"
                          >
                            <div className="flex-shrink-0 mt-0.5">{getNotificationIcon(notification.type)}</div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm">{notification.title}</p>
                              <p className="text-sm text-muted-foreground truncate">{notification.message}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Clock className="h-3 w-3 text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">{notification.time}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      {notifications.filter((n) => n.type === "urgent" || n.type === "warning").length === 0 && (
                        <div className="text-center py-8">
                          <CheckCircle className="h-8 w-8 mx-auto text-green-500 mb-2" />
                          <p className="text-sm text-muted-foreground">Hetkel pole kiireloomulisi teateid</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="clients" className="pb-20">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle>Kliendid</CardTitle>
                      <CardDescription>Hallake oma kliente ja nende andmeid</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <div className="relative flex-1 sm:w-64">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Otsi kliente..."
                          className="pl-8"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                      <Button variant="outline" size="icon">
                        <Filter className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {initialMockClients.map((client) => (
                      <Card key={client.id} className="overflow-hidden">
                        <CardContent className="p-0">
                          <div className="flex items-center justify-between p-4">
                            <div className="flex items-center gap-4 flex-1">
                              <div
                                className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold ${
                                  client.status === "Aktiivne"
                                    ? "bg-accent" // Changed from bg-green-500 to bg-accent
                                    : client.status === "Ootel"
                                      ? "bg-yellow-500"
                                      : "bg-gray-400"
                                }`}
                              >
                                {client.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-semibold">{client.name}</h3>
                                  <Badge
                                    variant={client.status === "Aktiivne" ? "default" : "secondary"}
                                    className={client.status === "Aktiivne" ? "bg-accent/10 text-accent" : ""} // Changed from bg-[#d1f2eb] text-[#2d7a5f] to bg-accent/10 text-accent
                                  >
                                    {client.status}
                                  </Badge>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <User className="h-3 w-3" />
                                    {client.personalCode}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    {client.address}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Phone className="h-3 w-3" />
                                    {client.phone}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setSelectedClientId(client.id)}
                                    className="hidden sm:flex"
                                  >
                                    <Eye className="h-4 w-4 mr-2" />
                                    Vaata
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                                  <DialogHeader>
                                    <DialogTitle>Kliendi Profiil</DialogTitle>
                                    <DialogDescription>Detailne informatsioon kliendi kohta</DialogDescription>
                                  </DialogHeader>
                                  <ClientProfile
                                    client={clients.find((c) => c.id === client.id)!}
                                    onBack={() => {}}
                                    onUpdateClient={() => {}}
                                  />
                                </DialogContent>
                              </Dialog>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>
                                    <Eye className="h-4 w-4 mr-2" />
                                    Vaata profiili
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Edit className="h-4 w-4 mr-2" />
                                    Muuda
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <FileText className="h-4 w-4 mr-2" />
                                    Hooldusplaan
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>
                                    <Calendar className="h-4 w-4 mr-2" />
                                    Planeeri külastus
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </div>
                          <div className="px-4 pb-4 border-t pt-3 bg-gray-50/50">
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-4">
                                <span className="text-muted-foreground">Teenus:</span>
                                <span className="font-medium">{client.service}</span>
                              </div>
                              <div className="flex items-center gap-4">
                                <span className="text-muted-foreground">Viimane külastus:</span>
                                <span className="font-medium">{formatDate(client.lastVisit)}</span>
                              </div>
                              <div className="flex items-center gap-4">
                                <span className="text-muted-foreground">Järgmine:</span>
                                <span className="font-medium">{formatDate(client.nextVisit)}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value="calendar" className="pb-20">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle>Kalender</CardTitle>
                      <CardDescription>Vaadake ja hallake külastusi</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline">
                            <ClipboardList className="h-4 w-4 mr-2" />
                            Teenus: Koduteenus
                            <ChevronDown className="h-4 w-4 ml-2" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-80">
                          <DropdownMenuLabel className="flex items-center justify-between">
                            <span>Valitud teenus</span>
                            <Dialog open={showConditions} onOpenChange={setShowConditions}>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-auto py-1 px-2">
                                  <Info className="h-4 w-4 mr-1" />
                                  Tingimused
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Koduteenus - Tingimused</DialogTitle>
                                  <DialogDescription>Teenuse osutamise tingimused ja nõuded</DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4 py-4">
                                  <div>
                                    <h4 className="font-semibold mb-2">Teenuse tingimused:</h4>
                                    <ul className="space-y-2">
                                      {serviceConditions.Koduteenus.map((condition, index) => (
                                        <li key={index} className="flex items-start gap-2 text-sm">
                                          <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                                          <span>{condition}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <div className="p-2">
                            <div className="flex items-center justify-between mb-2 px-2">
                              <span className="text-sm font-medium">Koduteenus</span>
                              <CheckCircle2 className="h-4 w-4 text-[#227685]" />
                            </div>
                            <DropdownMenuSeparator className="my-2" />
                            <DropdownMenuLabel className="text-xs text-muted-foreground">
                              Põhitegevused
                            </DropdownMenuLabel>
                            {activities.map((activity) => (
                              <DropdownMenuCheckboxItem key={activity.id} checked={activity.checked}>
                                {activity.name}
                              </DropdownMenuCheckboxItem>
                            ))}
                          </div>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <Button className="bg-[#227685] text-white hover:bg-[#1a5d6a]">
                        <Plus className="h-4 w-4 mr-2" />
                        Lisa külastus
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <SocialWorkerCalendar events={mockClientActivities} />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value="care-plans" className="pb-20">
            <div className="space-y-6">
              <CarePlans />
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Header - Eraldi ümara kaart */}
      <header className="bg-[#7fb2b7] rounded-3xl shadow-lg mx-4 mt-4 mb-4 px-6 py-4 bg-primary hidden md:block">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <img
                src="/images/design-mode/White-logo%20only.png"
                alt="Hoolduskompass logo"
                className="h-10 w-10 object-contain"
              />
              <span className="text-xl font-semibold text-white">Hoolduskompass</span>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 rounded-xl text-white hover:bg-white/10">
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-medium text-white">Anna Kask</p>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-white text-[#227685] flex items-center justify-center font-semibold text-black">
                    AK
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 rounded-xl">
                <DropdownMenuLabel>Anna Kask</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profiil</DropdownMenuItem>
                <DropdownMenuItem>Seaded</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Logi välja</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Sidebar + Main Content wrapper */}
      <div className="flex gap-4 mx-4 mb-4 flex-1 min-h-0 hidden md:flex">
        {/* Sidebar - Eraldi ümara kaart */}
        <aside className="flex md:w-[280px] md:flex-col bg-white rounded-3xl shadow-lg">
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <button
              onClick={() => {
                setActiveMenuItem("overview")
                setSelectedClientId(null)
              }}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 w-full text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                activeMenuItem === "overview" || activeMenuItem === "client-profile"
                  ? "bg-[#227685] text-white"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Home className="h-5 w-5" />
              Ülevaade
            </button>
            <button
              onClick={() => {
                setActiveMenuItem("calendar")
                setSelectedClientId(null)
              }}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 w-full text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                activeMenuItem === "calendar"
                  ? "bg-[#227685] text-white"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Calendar className="h-5 w-5" />
              Kalender
            </button>
            <button
              onClick={() => {
                setActiveMenuItem("services")
                setSelectedClientId(null)
              }}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 w-full text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                activeMenuItem === "services"
                  ? "bg-[#227685] text-white"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <FileText className="h-5 w-5" />
              Tegevused
            </button>
            <button
              onClick={() => {
                setActiveMenuItem("data")
                setSelectedClientId(null)
              }}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 w-full text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                activeMenuItem === "data"
                  ? "bg-[#227685] text-white"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <ClipboardList className="h-5 w-5" />
              Andmed
            </button>
            <button
              onClick={() => {
                setActiveMenuItem("cases")
                setSelectedClientId(null)
              }}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 w-full text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                activeMenuItem === "cases"
                  ? "bg-[#227685] text-white"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <AlertCircle className="h-5 w-5" />
              Juhtumid
              {/* Using accent color for urgent cases badge */}
              <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                {clients.filter((c) => c.status === "Kiire").length}
              </Badge>
            </button>
          </nav>
        </aside>

        {/* Main Content - Eraldi ümara kaart */}
        <main className="flex-1 bg-white rounded-3xl shadow-lg overflow-auto p-6">
          {activeMenuItem === "overview" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold mb-1">Ülevaade</h1>
                <p className="text-muted-foreground">Tere tulemast tagasi, Anna!&nbsp;</p>
              </div>

              {/* Enhanced Teavitused with tabs and filters */}
              <Card className="shadow-sm border-gray-200 rounded-2xl">
                <CardHeader className="pb-3">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          Teavitused ja sõnumid
                          {unreadNotifications > 0 && (
                            <Badge className="bg-[#227685] text-white">{unreadNotifications} uut</Badge>
                          )}
                        </CardTitle>
                        <CardDescription className="mt-1">Viimased teated ja vestlused</CardDescription>
                      </div>
                      {unreadNotifications > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleMarkAllAsRead}
                          className="text-[#227685] hover:bg-[#227685]/10"
                        >
                          <CheckCheck className="h-4 w-4 mr-2" />
                          Märgi kõik loetuks
                        </Button>
                      )}
                    </div>

                    {/* Search and Tabs in same row */}
                    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                      {/* Search */}
                      <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Otsi teavitusi..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-9"
                        />
                      </div>

                      {/* Tabs aligned to the right */}
                      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "unread" | "all")}>
                        <TabsList className="grid w-full grid-cols-2 max-w-[300px]">
                          <TabsTrigger value="unread" className="data-[state=active]:bg-[#227685] text-white">
                            Lugemata ({notifications.filter((n) => !n.read).length})
                          </TabsTrigger>
                          <TabsTrigger value="all" className="data-[state=active]:bg-[#227685]">
                            Kõik ({notifications.length})
                          </TabsTrigger>
                        </TabsList>
                      </Tabs>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {filteredNotifications.length === 0 ? (
                    <div className="text-center py-12">
                      <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-3 opacity-50" />
                      <p className="text-muted-foreground">
                        {searchQuery
                          ? "Otsingu tulemusi ei leitud"
                          : activeTab === "unread"
                            ? "Pole uusi teavitusi"
                            : "Teavitusi ei ole"}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Today */}
                      {groupedNotifications.today.length > 0 && (
                        <div>
                          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Täna</h3>
                          <div className="space-y-3">
                            {groupedNotifications.today.map((notification) => (
                              <div
                                key={notification.id}
                                className={`group p-4 rounded-xl border transition-all hover:shadow-md ${
                                  !notification.read ? "bg-[#227685]/5 border-[#227685]/20" : "bg-white border-gray-200"
                                }`}
                              >
                                <div className="flex gap-3">
                                  {/* Avatar or Icon */}
                                  {notification.sender ? (
                                    <Avatar className="h-10 w-10 flex-shrink-0">
                                      <AvatarFallback
                                        className={`${
                                          notification.senderRole === "caregiver"
                                            ? "bg-[#227685] text-white"
                                            : "bg-[#7fb2b7] text-white"
                                        }`}
                                      >
                                        {getSenderInitials(notification.sender)}
                                      </AvatarFallback>
                                    </Avatar>
                                  ) : (
                                    <div className="flex-shrink-0 mt-0.5">{getNotificationIcon(notification.type)}</div>
                                  )}

                                  {/* Content */}
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                          <p className="font-semibold text-sm">{notification.title}</p>
                                          {notification.priority === "high" && (
                                            <Badge
                                              variant="destructive"
                                              className="h-5 text-xs bg-accent text-accent-foreground"
                                            >
                                              Oluline
                                            </Badge>
                                          )}
                                          {!notification.read && (
                                            <span className="flex h-2 w-2 rounded-full bg-[#227685]" />
                                          )}
                                        </div>
                                        {notification.sender && (
                                          <p className="text-xs text-muted-foreground">
                                            {notification.senderRole === "caregiver" ? "Hooldaja" : "Õde"}:{" "}
                                            {notification.sender}
                                          </p>
                                        )}
                                      </div>
                                      <div className="flex items-center gap-2 text-xs text-muted-foreground flex-shrink-0">
                                        <Clock className="h-3 w-3" />
                                        {notification.time}
                                      </div>
                                    </div>

                                    <p className="text-sm text-muted-foreground mt-2">{notification.message}</p>

                                    {/* Replies */}
                                    {notification.replies && notification.replies.length > 0 && (
                                      <div className="mt-3 space-y-2">
                                        {notification.replies.map((reply, idx) => (
                                          <div
                                            key={idx}
                                            className={`p-3 rounded-lg text-sm ${
                                              reply.isClient
                                                ? "bg-[#227685]/10 border border-[#227685]/20 ml-4"
                                                : "bg-gray-50 border border-gray-200"
                                            }`}
                                          >
                                            <div className="flex items-center gap-2 mb-1">
                                              <p
                                                className={`text-xs font-semibold ${
                                                  reply.isClient ? "text-[#227685]" : "text-muted-foreground"
                                                }`}
                                              >
                                                {reply.sender}
                                              </p>
                                              <span className="text-xs text-muted-foreground">{reply.time}</span>
                                            </div>
                                            <p className="text-sm">{reply.message}</p>
                                          </div>
                                        ))}
                                      </div>
                                    )}

                                    {/* Actions */}
                                    <div className="flex items-center gap-2 mt-3">
                                      {notification.type === "message" && (
                                        <>
                                          <Button
                                            size="sm"
                                            variant="ghost"
                                            onClick={() => openReplyDialog(notification)}
                                            className="h-8 text-xs text-[#227685] hover:bg-[#227685]/10"
                                          >
                                            <MessageSquare className="h-3 w-3 mr-1" />
                                            Vasta
                                          </Button>
                                        </>
                                      )}
                                      {!notification.read && (
                                        <Button
                                          size="sm"
                                          variant="ghost"
                                          onClick={() => handleMarkAsRead(notification.id)}
                                          className="h-8 text-xs hover:bg-gray-100"
                                        >
                                          <CheckCircle className="h-3 w-3 mr-1" />
                                          Märgi loetuks
                                        </Button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Yesterday */}
                      {groupedNotifications.yesterday.length > 0 && (
                        <div>
                          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Eile</h3>
                          <div className="space-y-3">
                            {groupedNotifications.yesterday.map((notification) => (
                              <div
                                key={notification.id}
                                className={`group p-4 rounded-xl border transition-all hover:shadow-md ${
                                  !notification.read ? "bg-[#227685]/5 border-[#227685]/20" : "bg-white border-gray-200"
                                }`}
                              >
                                <div className="flex gap-3">
                                  {notification.sender ? (
                                    <Avatar className="h-10 w-10 flex-shrink-0">
                                      <AvatarFallback
                                        className={`${
                                          notification.senderRole === "caregiver"
                                            ? "bg-[#227685] text-white"
                                            : "bg-[#7fb2b7] text-white"
                                        }`}
                                      >
                                        {getSenderInitials(notification.sender)}
                                      </AvatarFallback>
                                    </Avatar>
                                  ) : (
                                    <div className="flex-shrink-0 mt-0.5">{getNotificationIcon(notification.type)}</div>
                                  )}

                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                          <p className="font-semibold text-sm">{notification.title}</p>
                                          {notification.priority === "high" && (
                                            <Badge
                                              variant="destructive"
                                              className="h-5 text-xs bg-accent text-accent-foreground"
                                            >
                                              Oluline
                                            </Badge>
                                          )}
                                          {!notification.read && (
                                            <span className="flex h-2 w-2 rounded-full bg-[#227685]" />
                                          )}
                                        </div>
                                        {notification.sender && (
                                          <p className="text-xs text-muted-foreground">
                                            {notification.senderRole === "caregiver" ? "Hooldaja" : "Õde"}:{" "}
                                            {notification.sender}
                                          </p>
                                        )}
                                      </div>
                                      <div className="flex items-center gap-2 text-xs text-muted-foreground flex-shrink-0">
                                        <Clock className="h-3 w-3" />
                                        {notification.time}
                                      </div>
                                    </div>

                                    <p className="text-sm text-muted-foreground mt-2">{notification.message}</p>

                                    {notification.replies && notification.replies.length > 0 && (
                                      <div className="mt-3 space-y-2">
                                        {notification.replies.map((reply, idx) => (
                                          <div
                                            key={idx}
                                            className={`p-3 rounded-lg text-sm ${
                                              reply.isClient
                                                ? "bg-[#227685]/10 border border-[#227685]/20 ml-4"
                                                : "bg-gray-50 border border-gray-200"
                                            }`}
                                          >
                                            <div className="flex items-center gap-2 mb-1">
                                              <p
                                                className={`text-xs font-semibold ${
                                                  reply.isClient ? "text-[#227685]" : "text-muted-foreground"
                                                }`}
                                              >
                                                {reply.sender}
                                              </p>
                                              <span className="text-xs text-muted-foreground">{reply.time}</span>
                                            </div>
                                            <p className="text-sm">{reply.message}</p>
                                          </div>
                                        ))}
                                      </div>
                                    )}

                                    <div className="flex items-center gap-2 mt-3">
                                      {notification.type === "message" && (
                                        <>
                                          <Button
                                            size="sm"
                                            variant="ghost"
                                            onClick={() => openReplyDialog(notification)}
                                            className="h-8 text-xs text-[#227685] hover:bg-[#227685]/10"
                                          >
                                            <MessageSquare className="h-3 w-3 mr-1" />
                                            Vasta
                                          </Button>
                                        </>
                                      )}
                                      {!notification.read && (
                                        <Button
                                          size="sm"
                                          variant="ghost"
                                          onClick={() => handleMarkAsRead(notification.id)}
                                          className="h-8 text-xs hover:bg-gray-100"
                                        >
                                          <CheckCircle className="h-3 w-3 mr-1" />
                                          Märgi loetuks
                                        </Button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Earlier */}
                      {groupedNotifications.earlier.length > 0 && (
                        <div>
                          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Varasemad</h3>
                          <div className="space-y-3">
                            {groupedNotifications.earlier.map((notification) => (
                              <div
                                key={notification.id}
                                className="group p-4 rounded-xl border bg-white border-gray-200 transition-all hover:shadow-md"
                              >
                                <div className="flex gap-3">
                                  {notification.sender ? (
                                    <Avatar className="h-10 w-10 flex-shrink-0">
                                      <AvatarFallback
                                        className={`${
                                          notification.senderRole === "caregiver"
                                            ? "bg-[#227685] text-white"
                                            : "bg-[#7fb2b7] text-white"
                                        }`}
                                      >
                                        {getSenderInitials(notification.sender)}
                                      </AvatarFallback>
                                    </Avatar>
                                  ) : (
                                    <div className="flex-shrink-0 mt-0.5">{getNotificationIcon(notification.type)}</div>
                                  )}

                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                          <p className="font-semibold text-sm">{notification.title}</p>
                                        </div>
                                        {notification.sender && (
                                          <p className="text-xs text-muted-foreground">
                                            {notification.senderRole === "caregiver" ? "Hooldaja" : "Õde"}:{" "}
                                            {notification.sender}
                                          </p>
                                        )}
                                      </div>
                                      <div className="flex items-center gap-2 text-xs text-muted-foreground flex-shrink-0">
                                        <Clock className="h-3 w-3" />
                                        {notification.time}
                                      </div>
                                    </div>

                                    <p className="text-sm text-muted-foreground mt-2">{notification.message}</p>

                                    {notification.replies && notification.replies.length > 0 && (
                                      <div className="mt-3 space-y-2">
                                        {notification.replies.map((reply, idx) => (
                                          <div
                                            key={idx}
                                            className={`p-3 rounded-lg text-sm ${
                                              reply.isClient
                                                ? "bg-[#227685]/10 border border-[#227685]/20 ml-4"
                                                : "bg-gray-50 border border-gray-200"
                                            }`}
                                          >
                                            <div className="flex items-center gap-2 mb-1">
                                              <p
                                                className={`text-xs font-semibold ${
                                                  reply.isClient ? "text-[#227685]" : "text-muted-foreground"
                                                }`}
                                              >
                                                {reply.sender}
                                              </p>
                                              <span className="text-xs text-muted-foreground">{reply.time}</span>
                                            </div>
                                            <p className="text-sm">{reply.message}</p>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Large Metric Cards */}
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="shadow-sm border-gray-200 rounded-2xl">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-lg">Tänased tegevused</CardTitle>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="p-2 bg-[#7fb2b7] rounded-lg hover:bg-[#688ba5]"
                        onClick={() => setActiveMenuItem("calendar")}
                      >
                        <Calendar className="h-5 w-5 text-white" />
                      </Button>
                    </div>
                    <CardDescription>
                      {mockCalendarActivities.filter((a) => a.date === new Date().toISOString().split("T")[0]).length}{" "}
                      tegevust planeeritud tänaseks
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockCalendarActivities
                        .filter((a) => a.date === new Date().toISOString().split("T")[0])
                        .slice(0, 3)
                        .map((activity) => (
                          <button
                            key={activity.id}
                            onClick={() => setActiveMenuItem("calendar")}
                            className="w-full flex items-center gap-3 p-3 rounded-lg bg-blue-50/50 border border-blue-100 hover:bg-blue-50 hover:border-[#227685] transition-colors cursor-pointer"
                          >
                            <div className="flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0 bg-secondary">
                              <Clock className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1 min-w-0 text-left">
                              <p className="font-medium text-sm">
                                {activity.arrivalTime} - {activity.departureTime}
                              </p>
                              <p className="text-sm text-muted-foreground truncate">{activity.title}</p>
                              <p className="text-xs text-muted-foreground">{activity.client}</p>
                            </div>
                            <Badge
                              variant={activity.status === "Lõpetatud" ? "default" : "secondary"}
                              className={
                                activity.status === "Lõpetatud" ? "bg-[#7fb2b7] text-white" : "bg-[#227685] text-white"
                              }
                            >
                              {activity.status}
                            </Badge>
                          </button>
                        ))}
                      {mockCalendarActivities.filter((a) => a.date === new Date().toISOString().split("T")[0])
                        .length === 0 && (
                        <div className="text-center py-8">
                          <p className="text-sm text-muted-foreground">Täna pole tegevusi planeeritud</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm border-gray-200 rounded-2xl">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-lg">Vajab tähelepanu</CardTitle>
                      {/* Using accent color for attention icon */}
                      <div className="p-2 bg-accent/10 rounded-lg">
                        <AlertCircle className="h-5 w-5 text-accent" />
                      </div>
                    </div>
                    <CardDescription>
                      {notifications.filter((n) => n.type === "urgent" || n.type === "warning").length} kiireloomulist
                      teadet
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {notifications
                        .filter((n) => n.type === "urgent" || n.type === "warning")
                        .slice(0, 3)
                        .map((notification) => (
                          <div
                            key={notification.id}
                            className="flex items-start gap-3 p-3 rounded-lg bg-accent/5 border border-accent/20"
                          >
                            <div className="flex-shrink-0 mt-0.5">{getNotificationIcon(notification.type)}</div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm">{notification.title}</p>
                              <p className="text-sm text-muted-foreground truncate">{notification.message}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Clock className="h-3 w-3 text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">{notification.time}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      {notifications.filter((n) => n.type === "urgent" || n.type === "warning").length === 0 && (
                        <div className="text-center py-8">
                          <CheckCircle className="h-8 w-8 mx-auto text-green-500 mb-2" />
                          <p className="text-sm text-muted-foreground">Hetkel pole kiireloomulisi teateid</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
          {activeMenuItem === "calendar" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-semibold mb-1">Kalender</h1>
                </div>
                <div className="flex rounded-lg border"></div>
              </div>
              <SocialWorkerCalendar />
            </div>
          )}
          {activeMenuItem === "data" && dataViewClient && (
            <div className="space-y-6">
              <h1 className="text-2xl font-semibold">Kliendi andmed</h1>

              <Card className="shadow-sm border-gray-200 rounded-2xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarFallback className="text-xl">
                          {dataViewClient.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-2xl">{dataViewClient.name}</CardTitle>
                        <CardDescription>
                          {formatDate(dataViewClient.birthDate)} ({dataViewClient.age} aastat)
                        </CardDescription>
                      </div>
                    </div>
                    <Badge
                      className={
                        dataViewClient.status === "Aktiivne"
                          ? "bg-accent/10 text-accent" // Changed from bg-green-100 text-green-700 to bg-accent/10 text-accent
                          : dataViewClient.status === "Kiire"
                            ? "bg-accent text-accent-foreground hover:bg-accent"
                            : ""
                      }
                    >
                      {dataViewClient.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone className="h-4 w-4" />
                          <label className="text-sm font-medium">Telefon</label>
                        </div>
                        <p className="text-base pl-6">{dataViewClient.phone}</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Mail className="h-4 w-4" />
                          <label className="text-sm font-medium">E-post</label>
                        </div>
                        <p className="text-base pl-6">{dataViewClient.email}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <label className="text-sm font-medium">Kodu aadress</label>
                      </div>
                      <p className="text-base pl-6">{dataViewClient.address}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {dataViewClient.contract && (
                <Card className="shadow-sm border-gray-200 rounded-2xl">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Leping</CardTitle>
                        <CardDescription>Kliendi teenuste leping ja tingimused</CardDescription>
                      </div>
                      <Button variant="outline" className="gap-2 bg-transparent">
                        <FileText className="h-4 w-4" />
                        Vaata lepingut
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <label className="text-sm font-medium">Allkirjastatud</label>
                          </div>
                          <p className="text-base pl-6">{formatDate(dataViewClient.contract.signedDate)}</p>
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <label className="text-sm font-medium">Kehtib alates</label>
                          </div>
                          <p className="text-base pl-6">{formatDate(dataViewClient.contract.startDate)}</p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <label className="text-sm font-medium">Kehtib kuni</label>
                          </div>
                          <p className="text-base pl-6">
                            {dataViewClient.contract.endDate
                              ? formatDate(dataViewClient.contract.endDate)
                              : "Tähtajatu"}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <label className="text-sm font-medium">Staatus</label>
                        </div>
                        <div className="pl-6">
                          <Badge
                            className={
                              dataViewClient.contract.status === "Aktiivne"
                                ? "bg-accent/10 text-accent" // Changed from bg-green-100 text-green-700 to bg-accent/10 text-accent
                                : dataViewClient.contract.status === "Peatatud"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-gray-100 text-gray-700"
                            }
                          >
                            {dataViewClient.contract.status}
                          </Badge>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <label className="text-sm font-medium">Teenused lepingus</label>
                        </div>
                        <div className="pl-6 flex flex-wrap gap-2">
                          {dataViewClient.contract.services.map((service, index) => (
                            <Badge key={index} variant="outline">
                              {service}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <label className="text-sm font-medium">Kuueelarve</label>
                        </div>
                        <p className="text-base pl-6 font-semibold">{dataViewClient.contract.monthlyBudget}€/kuu</p>
                      </div>

                      {dataViewClient.contract.notes && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <label className="text-sm font-medium">Märkused</label>
                          </div>
                          <p className="text-sm pl-6 p-3 bg-blue-50 rounded-lg">{dataViewClient.contract.notes}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Hooldusplaan before Ravimid */}
              <Card className="shadow-sm border-gray-200 rounded-2xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Hooldusplaan</CardTitle>
                      <CardDescription>Kliendi aktiivsed hooldusplaanid ja ülesanded</CardDescription>
                    </div>
                    <Button className="bg-[#227685] hover:bg-[#227685]/90 text-white">
                      <Plus className="mr-2 h-4 w-4" />
                      Lisa
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {dataViewClient.carePlans.length > 0 ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Hooldusplaanide detailvaade on tulekul</p>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">Sellel kliendil pole veel hooldusplaane</p>
                      <Button className="bg-[#227685] hover:bg-[#227685]/90 text-white">
                        <Plus className="mr-2 h-4 w-4" />
                        Lisa esimene hooldusplaan
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Ravimid moodul */}
              <Card className="shadow-sm border-gray-200 rounded-2xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Ravimid</CardTitle>
                      <CardDescription>Kliendi praegused ravimid ja võtmise graafik</CardDescription>
                    </div>
                    <Button className="bg-[#227685] hover:bg-[#227685]/90 text-white">
                      <Plus className="mr-2 h-4 w-4" />
                      Lisa ravim
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {dataViewClient.medications && dataViewClient.medications.length > 0 ? (
                    <div className="grid gap-4 md:grid-cols-2">
                      {dataViewClient.medications
                        .filter((med) => med.active)
                        .map((medication) => (
                          <Card key={medication.id} className="border-gray-200">
                            <CardContent className="p-6">
                              <div className="space-y-4">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <h3 className="text-lg font-semibold">{medication.name}</h3>
                                    <p className="text-sm text-muted-foreground">{medication.dosage}</p>
                                  </div>
                                  <Badge className="bg-accent/10 text-accent hover:bg-accent/10">Aktiivne</Badge>{" "}
                                  {/* Changed from bg-green-100 text-green-700 to bg-accent/10 text-accent */}
                                </div>

                                <div className="space-y-3">
                                  <div className="flex items-center gap-2 text-sm">
                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                    <span className="font-medium">Sagedus:</span>
                                    <span className="text-muted-foreground">{medication.frequency}</span>
                                  </div>

                                  <div className="flex items-center gap-2 text-sm">
                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                    <span className="font-medium">Võtmise aeg:</span>
                                    <span className="text-muted-foreground">{medication.timeOfDay.join(", ")}</span>
                                  </div>

                                  <div className="pt-3 border-t">
                                    <p className="text-xs text-muted-foreground">
                                      <span className="font-medium">Välja kirjutatud:</span> {medication.prescribedBy}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                      <span className="font-medium">Alates:</span> {formatDate(medication.startDate)}
                                    </p>
                                    {medication.notes && (
                                      <p className="text-xs text-muted-foreground mt-2 p-2 bg-blue-50 rounded">
                                        <span className="font-medium">Märkus:</span> {medication.notes}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">Sellel kliendil pole veel ravimeid lisatud</p>
                      <Button className="bg-[#227685] hover:bg-[#227685]/90 text-white">
                        <Plus className="mr-2 h-4 w-4" />
                        Lisa esimene ravim
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
          {activeMenuItem === "calendar" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-semibold mb-1">Kalender</h1>
                </div>
                <div className="flex rounded-lg border"></div>
              </div>
              <SocialWorkerCalendar />
            </div>
          )}
          {activeMenuItem === "client-profile" && currentClient && (
            <ClientProfile client={currentClient} onBack={handleBackToClients} onUpdateClient={handleUpdateClient} />
          )}
          {activeMenuItem === "services" && !selectedService && (
            <div className="space-y-6">
              {/* START: Update for services header */}
              <div className="space-y-4">
                <div>
                  <h1 className="text-2xl font-semibold mb-1">Tegevused</h1>
                  <p className="text-muted-foreground">
                    Ülevaade kõigist saadaolevatest teenustest ja nende tingimustest
                  </p>
                </div>

                {/* Selected Service Card */}
                <Card className="shadow-sm border-gray-200 rounded-2xl bg-[#7fb2b7]/5">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#7fb2b7]">
                          <Home className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-semibold">Koduteenus</h3>
                            <CheckCircle2 className="h-5 w-5 text-[#7fb2b7] text-accent" />
                          </div>
                          <p className="text-sm text-muted-foreground">Valitud teenus</p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowConditions(true)}
                        className="border-[#7fb2b7] text-[#7fb2b7] hover:bg-[#7fb2b7] hover:text-white"
                      >
                        <Info className="h-4 w-4 mr-2" />
                        Vaata tingimusi
                      </Button>
                    </div>

                    {/* Removed Activities section from here */}
                  </CardContent>
                </Card>
              </div>
              {/* END: Update for services header */}

              {/* Valitud teenused */}
              <div>
                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-2">Põhitegevused</h2>
                  <p className="text-sm text-muted-foreground">Kõik järgnevad teenused on hinnas sees</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {activities.map((activity) => (
                    <Card key={activity.id} className="shadow-sm border-gray-200 rounded-2xl">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#7fb2b7]">
                            {activity.name === "Toidupoe külastus koos kliendiga" && (
                              <ShoppingCart className="h-6 w-6 text-white" />
                            )}
                            {activity.name === "Sooja lõunasöögi toomine" && (
                              <UtensilsCrossed className="h-6 w-6 text-white" />
                            )}
                            {activity.name === "Kerge koristus" && <Sparkles className="h-6 w-6 text-white" />}
                            {activity.name === "Ravimite toomine" && <Pill className="h-6 w-6 text-white" />}
                            {activity.name === "Toiduainete toomine" && <ShoppingBag className="h-6 w-6 text-white" />}
                          </div>
                          <Badge className="bg-[#7fb2b7] text-white hover:bg-[#7fb2b7] bg-primary">Sisaldub</Badge>
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{activity.name}</h3>
                        <p className="text-sm text-muted-foreground">{activity.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Lisategevused */}
              <div className="pt-8">
                <div className="rounded-2xl">
                  <div className="pb-6">
                    <div>
                      <h2 className="text-xl font-bold mb-2">Lisategevused</h2>
                      <p className="text-sm text-muted-foreground">
                        Need on teenused, mida saab juurde tellida lisatasu eest
                      </p>
                    </div>
                  </div>
                  <div>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {availableServices
                        .filter((s) => s.category === "additional")
                        .map((service) => (
                          <Card key={service.id} className="shadow-sm border-gray-200 rounded-2xl">
                            <CardContent className="p-6">
                              <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gray-100">
                                  {service.name === "Transport" && (
                                    <Car className="h-6 w-6 text-secondary-foreground" />
                                  )}
                                  {service.name === "Koristusteenus" && (
                                    <Sparkles className="h-6 w-6 text-secondary-foreground" />
                                  )}
                                  {service.name === "Aiatööd" && (
                                    <Flower2 className="h-6 w-6 text-secondary-foreground" />
                                  )}
                                  {/* CHANGE: Changed from Wind to Shirt icon for laundry service */}
                                  {service.name === "Pesu pesema panemine" && (
                                    <Shirt className="h-6 w-6 text-secondary-foreground" />
                                  )}
                                  {service.name === "Küttematerjaliga varustamise korraldamine" && (
                                    <Flame className="h-6 w-6 text-secondary-foreground" />
                                  )}
                                  {service.name ===
                                    "Abistamine tervishoiu-, finants-, sotsiaal- ja muul asjaajamisel ameti- ja teenindusasutustes" && (
                                    <ClipboardList className="h-6 w-6 text-secondary-foreground" />
                                  )}
                                  {/* CHANGE: Added icon for Toiduainete toomine */}
                                  {service.name === "Toiduainete toomine" && (
                                    <ShoppingBag className="h-6 w-6 text-secondary-foreground" />
                                  )}
                                </div>
                                <Badge variant="outline" className="text-[#7fb2b7] border-[#7fb2b7]">
                                  {service.price}
                                </Badge>
                              </div>
                              <h3 className="text-lg font-semibold mb-2">{service.name}</h3>
                              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                {service.shortDescription}
                              </p>
                              <Button
                                variant="outline"
                                size="sm"
                                className="w-full border-[#7fb2b7] text-[#7fb2b7] hover:bg-[#7fb2b7] hover:text-white bg-transparent rounded-xl"
                                onClick={() => setSelectedService(service)}
                              >
                                Vaata tingimusi
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeMenuItem === "services" && selectedService && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-xl bg-transparent"
                  onClick={() => setSelectedService(null)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </Button>
                <div>
                  <h1 className="text-2xl font-semibold mb-1">{selectedService.name}</h1>
                  <p className="text-muted-foreground">{selectedService.shortDescription}</p>
                </div>
              </div>

              {/* Põhiinfo */}
              <Card className="shadow-sm border-gray-200 rounded-2xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Teenuse üldinfo</CardTitle>
                    {selectedService.category === "included" ? (
                      <Badge className="bg-[#7fb2b7] text-white hover:bg-[#7fb2b7]">Sisaldub põhiteenuses</Badge>
                    ) : (
                      <Badge variant="outline" className="text-[#7fb2b7] border-[#7fb2b7]">
                        {selectedService.price}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Kirjeldus</h3>
                    <p className="text-muted-foreground">{selectedService.fullDescription}</p>
                  </div>
                  {selectedService.frequency && (
                    <div>
                      <h3 className="font-semibold mb-2">Sagedus</h3>
                      <p className="text-muted-foreground">{selectedService.frequency}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Tingimused */}
              <Card className="shadow-sm border-gray-200 rounded-2xl">
                <CardHeader>
                  <CardTitle>Teenuse tingimused</CardTitle>
                  <CardDescription>Teenuse osutamise põhitingimused</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {selectedService.conditions.map((condition, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5">
                          <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                            <CheckCircle className="h-4 w-4 text-blue-600" />
                          </div>
                        </div>
                        <p className="text-sm">{condition}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Nõuded */}
              <Card className="shadow-sm border-gray-200 rounded-2xl">
                <CardHeader>
                  <CardTitle>Teenuse kasutamise nõuded</CardTitle>
                  <CardDescription>Vajalikud dokumendid ja tingimused teenuse alustamiseks</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {selectedService.requirements.map((requirement, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5">
                          <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center">
                            <AlertCircle className="h-4 w-4 text-orange-600" />
                          </div>
                        </div>
                        <p className="text-sm">{requirement}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Eelised */}
              <Card className="shadow-sm border-gray-200 rounded-2xl">
                <CardHeader>
                  <CardTitle>Teenuse eelised</CardTitle>
                  <CardDescription>Põhilised eelised teenuse kasutamisel</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {selectedService.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5">
                          <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                        <p className="text-sm">{benefit}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Tegevusnupud */}
              {selectedService.category === "additional" ? (
                <Card className="shadow-sm border-gray-200 rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button className="flex-1 bg-[#227685] hover:bg-[#227685]/90 text-white rounded-xl">
                        <Plus className="mr-2 h-4 w-4" />
                        Lisa teenus kliendile
                      </Button>
                      <Button variant="outline" className="flex-1 rounded-xl bg-transparent">
                        Võta ühendust
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="shadow-sm border-gray-200 rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-center gap-2 text-muted-foreground">
                      <CheckCircle className="h-5 w-5" />
                      <p className="text-sm">See teenus on kliendil juba kaasas põhiteenuse paketis</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
          {activeMenuItem === "cases" && (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 rounded-2xl bg-gray-100">
                  <AlertCircle className="h-10 w-10 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-semibold mb-2">Juhtumid</h2>
                <p className="text-muted-foreground">Vaata ja halda kiireloomulisi juhtumeid</p>
              </div>
            </div>
          )}
          {activeMenuItem === "settings" && (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 rounded-2xl bg-gray-100">
                  <Settings className="h-10 w-10 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-semibold mb-2">Seaded</h2>
                <p className="text-muted-foreground">Muuda rakenduse seadeid</p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Reply Dialog - Enhanced */}
      <Dialog open={replyDialogOpen} onOpenChange={setReplyDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-[#227685]" />
              Vestlus
            </DialogTitle>
            {selectedNotification?.sender && (
              <div className="flex items-center gap-2 mt-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback
                    className={`${
                      selectedNotification.senderRole === "caregiver"
                        ? "bg-[#227685] text-white"
                        : "bg-[#7fb2b7] text-white"
                    }`}
                  >
                    {getSenderInitials(selectedNotification.sender)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-sm font-medium text-foreground">{selectedNotification.sender}</div>
                  <div className="text-xs text-muted-foreground">
                    {selectedNotification.senderRole === "caregiver" ? "Hooldaja" : "Õde"}
                  </div>
                </div>
              </div>
            )}
          </DialogHeader>
          {selectedNotification && (
            <div className="flex flex-col flex-1 overflow-hidden">
              {/* Conversation history */}
              <div className="flex-1 overflow-y-auto pr-2 space-y-3 mb-4">
                {/* Original message */}
                <div className="p-4 bg-gray-50 rounded-xl border">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-8 w-8 flex-shrink-0">
                      <AvatarFallback
                        className={`${
                          selectedNotification.senderRole === "caregiver"
                            ? "bg-[#227685] text-white"
                            : "bg-[#7fb2b7] text-white"
                        }`}
                      >
                        {selectedNotification.sender && getSenderInitials(selectedNotification.sender)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-semibold">{selectedNotification.sender}</p>
                        <span className="text-xs text-muted-foreground">{selectedNotification.time}</span>
                      </div>
                      <p className="text-sm">{selectedNotification.message}</p>
                    </div>
                  </div>
                </div>

                {/* Replies */}
                {selectedNotification.replies && selectedNotification.replies.length > 0 && (
                  <>
                    {selectedNotification.replies.map((reply, idx) => (
                      <div
                        key={idx}
                        className={`p-4 rounded-lg border ${
                          reply.isClient
                            ? "bg-[#227685]/10 border-[#227685]/20 ml-8"
                            : "bg-gray-50 border-gray-200 mr-8"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <Avatar className="h-8 w-8 flex-shrink-0">
                            <AvatarFallback className={reply.isClient ? "bg-[#227685] text-white" : "bg-gray-300"}>
                              {getSenderInitials(reply.sender)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <p className={`text-sm font-semibold ${reply.isClient ? "text-[#227685]" : ""}`}>
                                {reply.sender}
                              </p>
                              <span className="text-xs text-muted-foreground">{reply.time}</span>
                            </div>
                            <p className="text-sm">{reply.message}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>

              {/* Reply input */}
              <div className="border-t pt-4 space-y-3">
                <div className="flex gap-2">
                  <Textarea
                    placeholder="Kirjutage oma vastus..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    rows={3}
                    className="resize-none flex-1"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey && replyText.trim()) {
                        e.preventDefault()
                        handleReply(selectedNotification.id, replyText)
                      }
                    }}
                  />
                </div>

                {/* Quick replies */}
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Kiired vastused:</p>
                  <div className="flex flex-wrap gap-2">
                    {quickReplies.map((template) => (
                      <Button
                        key={template}
                        variant="outline"
                        size="sm"
                        onClick={() => setReplyText(replyText ? `${replyText} ${template}` : template)}
                        className="h-8 text-xs"
                      >
                        {template}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <p className="text-xs text-muted-foreground">
                    Vajutage <kbd className="px-1.5 py-0.5 bg-gray-100 rounded border text-xs">Enter</kbd> saatmiseks
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setReplyDialogOpen(false)
                        setReplyText("")
                      }}
                      className="bg-transparent"
                    >
                      Tühista
                    </Button>
                    <Button
                      onClick={() => handleReply(selectedNotification.id, replyText)}
                      disabled={!replyText.trim()}
                      className="bg-[#227685] text-white hover:bg-[#227685]/90"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Saada
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
