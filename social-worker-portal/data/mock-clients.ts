export interface Medication {
  id: string
  name: string
  dosage: string
  frequency: string
  timeOfDay: string[]
  startDate: string
  endDate?: string
  prescribedBy: string
  notes?: string
  active: boolean
}

export interface Contract {
  id: string
  contractNumber: string
  startDate: string
  endDate?: string
  status: "Aktiivne" | "Lõppenud" | "Peatatud"
  services: string[]
  monthlyBudget: number
  signedDate: string
  notes?: string
}

export interface Client {
  id: string
  name: string
  age: number
  birthDate: string
  address: string
  phone: string
  email: string
  status: "Aktiivne" | "Ootel" | "Kiire"
  services: { name: string; status: string; startDate: string; endDate?: string }[]
  notes: { date: string; content: string; socialWorker: string }[]
  history: { date: string; event: string }[]
  carePlans: {
    id: string
    title: string
    description: string
    startDate: string
    endDate?: string
    status: "Aktiivne" | "Lõpetatud" | "Ootel"
    tasks: { description: string; frequency: string; assignedTo: string; completed: boolean }[]
  }[]
  medications: Medication[]
  contract?: Contract
}

export const mockClients: Client[] = [
  {
    id: "1",
    name: "Anna Kask",
    age: 67,
    birthDate: "1957-03-10",
    address: "Pärnu mnt 15, Tallinn",
    phone: "+372 5123 4567",
    email: "anna.kask@example.com",
    status: "Aktiivne",
    contract: {
      id: "contract-1",
      contractNumber: "LP-2023-001",
      startDate: "2023-01-10",
      endDate: "2024-12-31",
      status: "Aktiivne",
      services: ["Koduteenus", "Toitlustamine"],
      monthlyBudget: 450,
      signedDate: "2023-01-05",
      notes: "Leping pikendatakse automaatselt, kui ei tühistata 30 päeva ette",
    },
    services: [
      { name: "Koduteenus", status: "Aktiivne", startDate: "2023-01-10" },
      { name: "Toitlustamine", status: "Aktiivne", startDate: "2023-02-01" },
    ],
    notes: [
      { date: "2024-07-20", content: "Klient vajab abi ravimite meelespidamisega.", socialWorker: "Mari Kask" },
      { date: "2024-06-15", content: "Esmane hindamine, hea kontakt.", socialWorker: "Mari Kask" },
    ],
    history: [
      { date: "2024-07-20", event: "Märkus lisatud: Ravimite meelespidamine" },
      { date: "2024-07-18", event: "Kodukülastus tehtud" },
      { date: "2024-02-01", event: "Teenus lisatud: Toitlustamine" },
      { date: "2023-01-10", event: "Teenus lisatud: Koduteenus" },
      { date: "2023-01-05", event: "Klient lisatud süsteemi" },
    ],
    carePlans: [
      {
        id: "cp1-1",
        title: "Igapäevane hooldusplaan",
        description: "Põhiline igapäevane abi kodutöödes ja isiklikus hügieenis.",
        startDate: "2023-01-15",
        status: "Aktiivne",
        tasks: [
          { description: "Hommikune hügieen", frequency: "Iga päev", assignedTo: "Sotsiaaltöötaja", completed: false },
          {
            description: "Lõunasöögi valmistamine",
            frequency: "Iga päev",
            assignedTo: "Sotsiaaltöötaja",
            completed: false,
          },
          {
            description: "Ravimite meeldetuletus",
            frequency: "Iga päev",
            assignedTo: "Sotsiaaltöötaja",
            completed: false,
          },
        ],
      },
      {
        id: "cp1-2",
        title: "Transpordi tugi",
        description: "Abi arsti visiitidele ja poodi transportimisel.",
        startDate: "2023-03-01",
        status: "Aktiivne",
        tasks: [
          {
            description: "Transport arsti juurde",
            frequency: "Vastavalt vajadusele",
            assignedTo: "Sotsiaaltöötaja",
            completed: false,
          },
          {
            description: "Abi poes käimisel",
            frequency: "Kord nädalas",
            assignedTo: "Sotsiaaltöötaja",
            completed: false,
          },
        ],
      },
    ],
    medications: [
      {
        id: "med1-1",
        name: "Enalapril",
        dosage: "10 mg",
        frequency: "1 kord päevas",
        timeOfDay: ["Hommik"],
        startDate: "2023-01-10",
        prescribedBy: "Dr. Peeter Tamm",
        notes: "Võtta tühja kõhuga",
        active: true,
      },
      {
        id: "med1-2",
        name: "Metformin",
        dosage: "500 mg",
        frequency: "2 korda päevas",
        timeOfDay: ["Hommik", "Õhtu"],
        startDate: "2023-02-15",
        prescribedBy: "Dr. Peeter Tamm",
        notes: "Võtta koos söögiga",
        active: true,
      },
      {
        id: "med1-3",
        name: "Atorvastatin",
        dosage: "20 mg",
        frequency: "1 kord päevas",
        timeOfDay: ["Õhtu"],
        startDate: "2023-03-20",
        prescribedBy: "Dr. Peeter Tamm",
        active: true,
      },
      {
        id: "med1-4",
        name: "Aspirin",
        dosage: "75 mg",
        frequency: "1 kord päevas",
        timeOfDay: ["Hommik"],
        startDate: "2023-01-10",
        prescribedBy: "Dr. Peeter Tamm",
        notes: "Võtta pärast sööki",
        active: true,
      },
    ],
  },
  {
    id: "2",
    name: "Jaan Tamm",
    age: 72,
    birthDate: "1952-08-25",
    address: "Vabaduse pst 10, Tartu",
    phone: "+372 5234 5678",
    email: "jaan.tamm@example.com",
    status: "Ootel",
    contract: {
      id: "contract-2",
      contractNumber: "LP-2024-015",
      startDate: "2024-08-01",
      status: "Peatatud",
      services: ["Toitlustamine"],
      monthlyBudget: 200,
      signedDate: "2024-07-15",
      notes: "Ootab teenuse aktiveerimist",
    },
    services: [{ name: "Toitlustamine", status: "Ootel", startDate: "2024-08-01" }],
    notes: [{ date: "2024-07-22", content: "Ootab toitlustusteenuse algust.", socialWorker: "Mari Kask" }],
    history: [
      { date: "2024-07-22", event: "Märkus lisatud: Ootab teenust" },
      { date: "2024-07-20", event: "Taotlus toitlustusteenusele" },
      { date: "2024-07-15", event: "Klient lisatud süsteemi" },
    ],
    carePlans: [
      {
        id: "cp2-1",
        title: "Toitlustusplaan",
        description: "Igapäevane soe toit koju toomisega.",
        startDate: "2024-08-01",
        status: "Ootel",
        tasks: [
          {
            description: "Lõunasöögi kohaletoimetamine",
            frequency: "Iga päev",
            assignedTo: "Teenusepakkuja",
            completed: false,
          },
        ],
      },
    ],
    medications: [
      {
        id: "med2-1",
        name: "Ramipril",
        dosage: "5 mg",
        frequency: "1 kord päevas",
        timeOfDay: ["Hommik"],
        startDate: "2024-01-15",
        prescribedBy: "Dr. Liisa Mägi",
        active: true,
      },
      {
        id: "med2-2",
        name: "Warfarin",
        dosage: "2.5 mg",
        frequency: "1 kord päevas",
        timeOfDay: ["Õhtu"],
        startDate: "2024-02-01",
        prescribedBy: "Dr. Liisa Mägi",
        notes: "INR kontroll iga 4 nädala tagant",
        active: true,
      },
    ],
  },
  {
    id: "3",
    name: "Malle Lepik",
    age: 84,
    birthDate: "1940-01-05",
    address: "Koidu 3, Pärnu",
    phone: "+372 5345 6789",
    email: "malle.lepik@example.com",
    status: "Kiire",
    contract: {
      id: "contract-3",
      contractNumber: "LP-2023-089",
      startDate: "2023-11-01",
      endDate: "2025-10-31",
      status: "Aktiivne",
      services: ["Isikuhooldus", "Transporditeenus"],
      monthlyBudget: 650,
      signedDate: "2023-10-28",
      notes: "Kõrgendatud hoolduse vajadus",
    },
    services: [
      { name: "Isikuhooldus", status: "Aktiivne", startDate: "2023-11-01" },
      { name: "Transporditeenus", status: "Aktiivne", startDate: "2024-03-10" },
    ],
    notes: [
      { date: "2024-07-25", content: "Kukkumisoht, vajab sagedasemat kontrolli.", socialWorker: "Mari Kask" },
      { date: "2024-07-10", content: "Transporditeenuse vajadus suurenenud.", socialWorker: "Mari Kask" },
    ],
    history: [
      { date: "2024-07-25", event: "Märkus lisatud: Kukkumisoht" },
      { date: "2024-07-24", event: "Erakorraline külastus" },
      { date: "2024-03-10", event: "Teenus lisatud: Transporditeenus" },
      { date: "2023-11-01", event: "Teenus lisatud: Isikuhooldus" },
      { date: "2023-10-28", event: "Klient lisatud süsteemi" },
    ],
    carePlans: [
      {
        id: "cp3-1",
        title: "Kukkumiste ennetamise plaan",
        description: "Meetmed kukkumisohu vähendamiseks ja ohutuse tagamiseks.",
        startDate: "2024-07-26",
        status: "Aktiivne",
        tasks: [
          {
            description: "Koduohutuse kontroll",
            frequency: "Kord nädalas",
            assignedTo: "Sotsiaaltöötaja",
            completed: false,
          },
          {
            description: "Liikumisharjutused",
            frequency: "3 korda nädalas",
            assignedTo: "Füsioterapeut",
            completed: false,
          },
        ],
      },
      {
        id: "cp3-2",
        title: "Isikliku hügieeni tugi",
        description: "Abi pesemisel ja riietumisel.",
        startDate: "2023-11-05",
        status: "Aktiivne",
        tasks: [
          { description: "Hommikune pesemine", frequency: "Iga päev", assignedTo: "Hooldaja", completed: false },
          { description: "Riietumise abi", frequency: "Iga päev", assignedTo: "Hooldaja", completed: false },
        ],
      },
    ],
    medications: [
      {
        id: "med3-1",
        name: "Furosemide",
        dosage: "40 mg",
        frequency: "1 kord päevas",
        timeOfDay: ["Hommik"],
        startDate: "2023-11-01",
        prescribedBy: "Dr. Karin Oja",
        notes: "Võtta hommikul vara",
        active: true,
      },
      {
        id: "med3-2",
        name: "Bisoprolol",
        dosage: "5 mg",
        frequency: "1 kord päevas",
        timeOfDay: ["Hommik"],
        startDate: "2023-11-01",
        prescribedBy: "Dr. Karin Oja",
        active: true,
      },
      {
        id: "med3-3",
        name: "Kaltsiumkarbonaат",
        dosage: "500 mg",
        frequency: "2 korda päevas",
        timeOfDay: ["Hommik", "Õhtu"],
        startDate: "2023-12-01",
        prescribedBy: "Dr. Karin Oja",
        notes: "Võtta koos D-vitamiiniga",
        active: true,
      },
      {
        id: "med3-4",
        name: "Paracetamol",
        dosage: "500 mg",
        frequency: "Vajadusel",
        timeOfDay: ["Vajadusel"],
        startDate: "2024-01-01",
        prescribedBy: "Dr. Karin Oja",
        notes: "Mitte üle 4g ööpäevas",
        active: true,
      },
    ],
  },
]
