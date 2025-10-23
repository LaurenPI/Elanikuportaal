export interface ServiceDetails {
  id: string
  name: string
  shortDescription: string
  fullDescription: string
  category: "included" | "additional"
  price?: string
  frequency?: string
  conditions: string[]
  requirements: string[]
  benefits: string[]
}

export const mockServices: ServiceDetails[] = [
  {
    id: "1",
    name: "Koduteenus",
    shortDescription: "Igapäevane abi kodus: isiklik hügieen, toitlustamine, majapidamistööd",
    fullDescription:
      "Koduteenus hõlmab igapäevast abi koduses keskkonnas, et toetada kliendi iseseisvust ja heaolu. Teenus on kohandatud vastavalt kliendi individuaalsetele vajadustele ja võib hõlmata mitmesuguseid tegevusi alates isikliku hügieeni abistamisest kuni majapidamistööde tegemiseni.",
    category: "included",
    frequency: "Iga päev hommikul ja õhtul",
    conditions: [
      "Teenus on saadaval E-P 7:00-22:00",
      "Minimaalne külastuse kestus on 30 minutit",
      "Teenust osutab kvalifitseeritud hooldaja",
      "Teenusplaani koostatakse koos kliendiga",
    ],
    requirements: [
      "Kehtiv sotsiaaltöötaja hinnang",
      "Hooldusplaani olemasolu",
      "Ligipääs kliendi koju",
      "Kontaktisiku andmed",
    ],
    benefits: [
      "Parandab kliendi elukvaliteeti",
      "Võimaldab jääda kodusse",
      "Professionaalne hooldus",
      "Paindlik graafik",
      "Regulaarne kontroll ja hindamine",
    ],
  },
  {
    id: "2",
    name: "Isikuhooldus",
    shortDescription: "Pesemine, riietumine ja isikliku hügieeni abi",
    fullDescription:
      "Isikuhoolduse teenus hõlmab abi igapäevaste hügieeni toimingutega, sealhulgas pesemine, riietumine, juuste hooldus ja muud isikliku hügieeniga seotud tegevused. Teenus on osutatud taktitundeliselt ja professionaalselt, austades kliendi privaatsust.",
    category: "included",
    frequency: "Iga päev hommikul",
    conditions: [
      "Teenust osutatakse kliendi kodus",
      "Keskmine külastuse kestus on 1-2 tundi",
      "Hooldaja on läbinud vastava koolituse",
      "Kasutatakse kvaliteetseid hügieenitooteid",
    ],
    requirements: ["Kehtiv hooldusplaan", "Vajaduse hindamine", "Nõusolek teenuse osutamiseks"],
    benefits: [
      "Tagab hügieeni standardid",
      "Säilitab isiku väärikus",
      "Ennetab tervisprobleeme",
      "Professionaalne lähenemisviis",
      "Individuaalne tähelepanu",
    ],
  },
  {
    id: "3",
    name: "Toitlustamine",
    shortDescription: "Soe toit koju toimetamine iga päev",
    fullDescription:
      "Toitlustusteenus tagab kliendile regulaarse ja tasakaalustatud toitlustuse. Toit valmistatakse professionaalses köögis, võttes arvesse kliendi erivajadustest ja eelistustest. Toit toimetatakse soojalt ja õigeaegselt.",
    category: "included",
    frequency: "Iga päev lõunaks",
    price: "Sisaldub põhiteenuses",
    conditions: [
      "Toit toimetatakse soojalt kl 11:30-13:00",
      "Võimalik valida dieedimenüü",
      "Arvestatakse allergiaid ja eelistusi",
      "Kaasas on ühekordsed söögiriistad",
    ],
    requirements: ["Toitlustusplaani koostamine", "Aadressi kättesaadavus", "Kontaktandmete olemasolu"],
    benefits: [
      "Tasakaalustatud toitumine",
      "Professionaalselt valmistatud toit",
      "Kohandatud menüü",
      "Õigeaegne kohaletoimetamine",
      "Ei pea ise toitu valmistama",
    ],
  },
  {
    id: "4",
    name: "Ravimite meeldetuletus",
    shortDescription: "Abi ravimite võtmisel ja meeldetuletused",
    fullDescription:
      "Ravimite meeldetuletuse teenus aitab tagada, et klient võtab oma ravimeid õigel ajal ja õiges koguses. Teenus hõlmab regulaarseid kontrolle, ravimite organiseerimist ja vajaduse korral abistamist ravimite võtmisel.",
    category: "included",
    frequency: "Vastavalt ravimiskeemile",
    conditions: [
      "Hooldaja kontrollib ravimikava",
      "Meeldetuletused vastavalt graafikule",
      "Dokumenteeritakse iga võtmine",
      "Teavitatakse kõrvalekalletest",
    ],
    requirements: ["Kehtiv ravimiskeem", "Ravimite loetelu", "Arsti kontaktandmed"],
    benefits: [
      "Vältib ravimite valesti võtmist",
      "Regulaarne jälgimine",
      "Dokumenteeritud võtmised",
      "Ohutum ravimikasutus",
      "Rahu lähedastele",
    ],
  },
  {
    id: "5",
    name: "Transport",
    shortDescription: "Transport arsti juurde, poodi või muudesse vajalikesse kohtadesse",
    fullDescription:
      "Transporditeenus võimaldab kliendil jõuda vajalikesse kohtadesse nagu arsti vastuvõtud, haigla, apteek või pood. Teenust osutavad koolitatud juhid, kes aitavad klienti ka sihtkohas liikumisel.",
    category: "additional",
    price: "15€/sõit",
    frequency: "Vastavalt vajadusele",
    conditions: [
      "Broneerimine vähemalt 24h ette",
      "Maksimaalne kestus 3 tundi",
      "Juht abistab sihtkohas liikumisel",
      "Autod on kohandatud liikumispuudega inimestele",
    ],
    requirements: ["Eelbroneerimine", "Sihtkoha aadress", "Ligipääsuvajaduste kirjeldus"],
    benefits: [
      "Jõuab vajalikesse kohtadesse",
      "Turvaline transport",
      "Abi liikumisel",
      "Kohandatud sõidukid",
      "Professionaalsed juhid",
    ],
  },
  {
    id: "6",
    name: "Koristusteenus",
    shortDescription: "Põhjalik koristus kodus kord nädalas",
    fullDescription:
      "Koristusteenuse raames tehakse põhjalik koristus kliendi kodus, hõlmates kõiki ruume ja pindu. Teenus aitab hoida kodu puhas ja korras, mis on oluline nii tervise kui ka heaolu seisukohast.",
    category: "additional",
    price: "25€/kord",
    frequency: "Kord nädalas",
    conditions: [
      "Koristus kestab 2-3 tundi",
      "Kasutatakse ökoloogilisi puhastusvahendeid",
      "Hõlmab kõiki ruume",
      "Koristusvahendid kaasas",
    ],
    requirements: ["Ligipääs koju", "Koristusplaani koostamine", "Erivajaduste täpsustamine"],
    benefits: [
      "Puhas ja korras kodu",
      "Tervislikum keskkond",
      "Professionaalne koristus",
      "Ökoloogilised vahendid",
      "Regulaarne graafik",
    ],
  },
  {
    id: "7",
    name: "Pesu pesemine",
    shortDescription: "Riiete ja voodipesu pesemine ning triikimine",
    fullDescription:
      "Pesuteenuse raames pestakse ja triigitakse kliendi riided ja voodipesu. Teenus hõlmab ka pesu sorteerimist, kuivatamist ja korralikku kokkupanekut. Arvestatakse kangaste erivajadustega.",
    category: "additional",
    price: "20€/kord",
    frequency: "Kord nädalas",
    conditions: [
      "Pesu võetakse kaasa ja tuuakse tagasi",
      "Keskmiselt 5-7 päeva tsükkel",
      "Eraldi käsitsi pestav pesu",
      "Triikimine sisaldub hinnas",
    ],
    requirements: ["Pesukorvi olemasolu", "Erivajaduste täpsustamine", "Kontaktandmed"],
    benefits: [
      "Alati puhas pesu",
      "Professionaalne pesu",
      "Triikimine kaasas",
      "Kangaste säästlik käsitlemine",
      "Ei pea ise pesema",
    ],
  },
  {
    id: "8",
    name: "Aiatööd",
    shortDescription: "Muruniitmine, lillede kastmine ja aiatööd",
    fullDescription:
      "Aiateenuse raames hoolitsetakse kliendi aia eest, hõlmates muruniitmist, lillede kastmist, umbrohu kitkumist ja muid vajalikke aiatöid. Teenus aitab hoida aeda korras läbi aastaaja.",
    category: "additional",
    price: "30€/kord",
    frequency: "Kord nädalas kevad-sügis",
    conditions: [
      "Teenus aiaperioodil (aprill-oktoober)",
      "Tööriistaid ei pea omama",
      "Töö kestab 2-4 tundi",
      "Arvestatakse ilmastikuga",
    ],
    requirements: ["Ligipääs aiaalale", "Tegevuste plaan", "Erivajaduste kirjeldus"],
    benefits: [
      "Hooldatud aed",
      "Professionaalsed aiatööd",
      "Tööriistad kaasas",
      "Regulaarne hooldus",
      "Kohandatud tegevused",
    ],
  },
  {
    id: "9",
    name: "Ööhooldus",
    shortDescription: "Öine järelevalve ja abi vajadusel",
    fullDescription:
      "Ööhoolduse teenus tagab, et klient saab öösel vajadusel abi. Hooldaja on kohal öötundidel ja reageerib kliendi vajadustele. Teenus sobib klientidele, kes vajavad regulaarset öist järelevalvet või abi.",
    category: "additional",
    price: "50€/öö",
    frequency: "Vastavalt vajadusele",
    conditions: [
      "Hooldaja on kohal 22:00-07:00",
      "Võimalik kasutada magamisruumi",
      "Reageerimine kõikidele vajadustele",
      "Dokumenteeritakse öised sündmused",
    ],
    requirements: ["Võimalus hooldajal puhata", "Hooldusplaani olemasolu", "Erivajaduste kirjeldus"],
    benefits: ["Öine turvalisus", "Kiire reageerimine", "Professionaalne hooldus", "Rahu lähedastele", "24/7 tugi"],
  },
]
